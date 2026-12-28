#!/usr/bin/env node
// Vérifie chaque exemple de code des fiches, selon son langage :
//   java       → compilé (javac --release 17), avec JUnit 5, Mockito et AssertJ sur le classpath (scripts/java-libs.mjs)
//   sql        → exécuté sur une base SQLite en mémoire
//   bash       → syntaxe (bash -n)
//   yaml       → lu par un analyseur YAML
//   dockerfile → chaque instruction est connue
//   http       → messages HTTP : ligne de requête ou de statut, en-têtes « Nom: valeur », corps JSON lu
//   json       → lu par JSON.parse
//   ini        → inventaire Ansible : sections [groupe], lignes « hôte clé=valeur », commentaires
//   hcl        → Terraform : blocs « type "nom" { … } » équilibrés, attributs « clé = valeur », chaînes fermées
//   javascript → syntaxe (node --check)
//   html       → balises bien fermées, scripts en ligne relus par node --check
//   python     → syntaxe seulement, avec python3 (le bloc est analysé, jamais exécuté : aucune bibliothèque requise)
// Usage : npm run check:examples   (REQUIRE_JAVA_LIBS=1 : échoue si les bibliothèques Java de test manquent)
import { existsSync, mkdtempSync, mkdirSync, readdirSync, readFileSync, writeFileSync, rmSync } from "node:fs";
import { availableParallelism, tmpdir } from "node:os";
import { delimiter, join } from "node:path";
import { execFile, execFileSync } from "node:child_process";
import { promisify } from "node:util";
import YAML from "yaml";
import { codeBlocks, parseFiche } from "./lib/fiches.mjs";
import { LIB_DIR, JARS } from "./java-libs.mjs";

const execFileAsync = promisify(execFile);
const root = new URL("..", import.meta.url).pathname;
const base = join(root, "content", "fiches");
const work = mkdtempSync(join(tmpdir(), "fiches-exemples-"));
const libs = JARS.map((j) => join(root, LIB_DIR, j.file));
const haveLibs = libs.every((f) => existsSync(f));
const needsLibs = (code, theme) => theme === "spring" || /\borg\.(junit|mockito|assertj)\b/.test(code);
// Spring Boot : les exemples de fiche omettent les imports pour rester courts ; on les ajoute à la compilation
const SPRING_IMPORTS = ["java.util.*", "org.springframework.boot.*", "org.springframework.boot.autoconfigure.*", "org.springframework.beans.factory.annotation.*", "org.springframework.stereotype.*", "org.springframework.context.annotation.*", "org.springframework.web.bind.annotation.*", "org.springframework.data.jpa.repository.*", "jakarta.persistence.*"].map((i) => `import ${i};`).concat("import org.springframework.data.jpa.repository.Query;", "import org.springframework.cache.annotation.Cacheable;", "import org.springframework.cache.annotation.CacheEvict;").join("\n");
function springSource(code, asMembers = false) {
  const body = code.replace(/^public (?=(class|interface|record|enum)\b)/gm, "");
  const hasType = /^\s*(@[\w.]+(\([^)]*\))?\s*)*(abstract |final )*(class|interface|record|enum)\b/m.test(body);
  const src = hasType ? body : asMembers ? `class Exemple {\n${body}\n}` : `class Exemple { void exemple() throws Exception {\n${body}\n} }`;
  return /^\s*import /m.test(src) ? src : `${SPRING_IMPORTS}\n${src}`;
}
function springErrors(err) {
  const blocks = err.split(/(?=^Exemple\.java:\d+: error)/m).filter((b) => b.startsWith("Exemple.java"));
  const real = blocks.filter((b) => {
    const [head, line = ""] = b.split("\n");
    return !/cannot find symbol|does not exist|incompatible types|cannot be applied|unreported exception/.test(head);
  });
  return real.join("\n");
}
const DOCKER = /^(FROM|RUN|CMD|ENTRYPOINT|COPY|ADD|WORKDIR|ENV|ARG|EXPOSE|USER|VOLUME|LABEL|HEALTHCHECK|SHELL|STOPSIGNAL|ONBUILD)\b/;

// #186 Messages HTTP : un bloc peut enchaîner plusieurs messages (une requête puis sa réponse), séparés par une ligne vide
const HTTP_REQUEST = /^(GET|HEAD|POST|PUT|PATCH|DELETE|OPTIONS) \S+ HTTP\/(1\.1|2|3)$/;
const HTTP_STATUS = /^HTTP\/(1\.1|2|3) [1-5]\d\d( \S.*)?$/;
const HTTP_HEADER = /^[A-Za-z][A-Za-z0-9-]*: \S.*$/;
function checkHttp(code) {
  const lines = code.split("\n");
  const starts = lines.flatMap((l, i) => ((HTTP_REQUEST.test(l) || HTTP_STATUS.test(l)) && (i === 0 || lines[i - 1] === "") ? [i] : []));
  if (starts[0] !== 0) throw new Error(`première ligne : requête (« GET /chemin HTTP/1.1 ») ou statut (« HTTP/1.1 200 OK ») attendu : ${lines[0]}`);
  for (const [k, start] of starts.entries()) {
    const msg = lines.slice(start, starts[k + 1] ?? lines.length);
    while (msg.length && msg.at(-1) === "") msg.pop();
    const blank = msg.indexOf("");
    const headers = msg.slice(1, blank < 0 ? msg.length : blank);
    for (const h of headers) if (!HTTP_HEADER.test(h)) throw new Error(`en-tête mal formé : ${h}`);
    const body = blank < 0 ? "" : msg.slice(blank + 1).join("\n");
    const type = headers.find((h) => /^content-type:/i.test(h)) ?? "";
    if (body && /json/i.test(type)) {
      try {
        JSON.parse(body);
      } catch (e) {
        throw new Error(`corps JSON illisible après « ${msg[0]} » : ${e.message}`);
      }
    }
  }
}

// #194 Inventaire Ansible (INI) : [groupe], [groupe:children], [groupe:vars], lignes d'hôtes et clé=valeur
function checkIni(code) {
  for (const [i, raw] of code.split("\n").entries()) {
    const l = raw.trim();
    if (!l || /^[#;]/.test(l)) continue;
    if (l.startsWith("[")) {
      if (!/^\[[A-Za-z0-9_.:-]+\]$/.test(l)) throw new Error(`section mal formée (ligne ${i + 1}) : ${l}`);
    } else if (!/^[A-Za-z0-9_.\-\[\]:]+(\s+[A-Za-z_][\w.]*=\S*)*$/.test(l) && !/^[A-Za-z_][\w.]*\s*=\s*\S.*$/.test(l)) throw new Error(`ligne illisible (ligne ${i + 1}) : ${l}`);
  }
}

// Spring Boot : pom.xml (balises équilibrées) et application.properties (clé=valeur ou commentaire)
function checkXml(code) {
  const stack = [];
  for (const m of code.replace(/<!--[\s\S]*?-->/g, "").matchAll(/<(\/?)([A-Za-z][\w.:-]*)[^>]*?(\/?)>/g)) {
    if (m[3]) continue;
    if (!m[1]) stack.push(m[2]);
    else if (stack.pop() !== m[2]) throw new Error(`balise fermante inattendue : </${m[2]}>`);
  }
  if (stack.length) throw new Error(`balise non fermée : <${stack.at(-1)}>`);
}
function checkProperties(code) {
  for (const [i, raw] of code.split("\n").entries()) {
    const l = raw.trim();
    if (l && !/^[#!]/.test(l) && !/^[\w.\-\[\]]+\s*[=:]/.test(l)) throw new Error(`ligne illisible (ligne ${i + 1}) : ${l}`);
  }
}

// #194 Terraform (HCL) : chaînes fermées, accolades/crochets/parenthèses équilibrés, blocs et attributs bien formés
function checkHcl(code) {
  const stack = [];
  for (const [i, raw] of code.split("\n").entries()) {
    const line = raw.replace(/#.*$|\/\/.*$/, "");
    const bare = line.replace(/"(?:[^"\\]|\\.)*"/g, "§");
    if (bare.includes('"')) throw new Error(`chaîne non fermée (ligne ${i + 1}) : ${raw.trim()}`);
    const l = bare.trim();
    for (const ch of l) {
      if ("{[(".includes(ch)) stack.push(ch);
      else if ("}])".includes(ch)) {
        const open = stack.pop();
        if (!open || "{[(".indexOf(open) !== "}])".indexOf(ch)) throw new Error(`« ${ch} » inattendu (ligne ${i + 1})`);
      }
    }
    if (!l || /^[}\])]+,?$/.test(l)) continue;
    const inMap = stack.at(-1) === "[" || stack.at(-1) === "(";
    if (inMap) continue;
    if (!/^[A-Za-z_][\w-]*(\s+§)*\s*\{$/.test(l) && !/^[A-Za-z_][\w.-]*\s*=\s*\S/.test(l)) throw new Error(`ligne ni bloc ni attribut (ligne ${i + 1}) : ${raw.trim()}`);
  }
  if (stack.length) throw new Error(`« ${stack.at(-1)} » jamais fermé`);
}

// #193 JavaScript : syntaxe seulement (module si le code importe ou exporte)
function checkJs(code, dir) {
  mkdirSync(dir, { recursive: true });
  const file = join(dir, /^\s*(import|export)\b/m.test(code) ? "exemple.mjs" : "exemple.js");
  writeFileSync(file, code);
  try {
    execFileSync(process.execPath, ["--check", file], { stdio: "pipe" });
  } catch (e) {
    throw new Error(String(e.stderr).replaceAll(file, "exemple.js"));
  }
}

// #193 HTML : chaque balise ouverte est fermée dans l'ordre (sauf les éléments vides), les <script> en ligne sont du JavaScript valide
const VOID = new Set("area base br col embed hr img input link meta source track wbr".split(" "));
function checkHtml(code, dir) {
  const stack = [];
  for (const m of code.replace(/<!--[\s\S]*?-->/g, "").matchAll(/<(\/?)([a-zA-Z][a-zA-Z0-9-]*)\b[^>]*?(\/?)>/g)) {
    const [, close, name, self] = m;
    const tag = name.toLowerCase();
    if (VOID.has(tag) || self) continue;
    if (!close) stack.push(tag);
    else if (stack.pop() !== tag) throw new Error(`balise </${tag}> sans ouverture correspondante`);
  }
  if (stack.length) throw new Error(`balise <${stack.at(-1)}> jamais fermée`);
  for (const [i, s] of [...code.matchAll(/<script\b(?![^>]*\bsrc=)[^>]*>([\s\S]*?)<\/script>/g)].entries()) checkJs(s[1], join(dir, `script${i}`));
}

// #719 Python : compile() analyse le bloc sans l'exécuter, les imports (pandas, scikit-learn…) ne sont donc pas résolus
const PY_CHECK = `import sys
try:
    compile(sys.stdin.buffer.read(), "exemple.py", "exec")
except (SyntaxError, ValueError) as e:
    import traceback
    sys.exit("".join(traceback.format_exception_only(e)))`;
function checkPython(code) {
  try {
    execFileSync("python3", ["-I", "-c", PY_CHECK], { input: code, stdio: ["pipe", "pipe", "pipe"] });
  } catch (e) {
    if (e.code === "ENOENT") throw new Error("python3 introuvable : installez Python 3 pour vérifier les exemples Python");
    throw e;
  }
}

let sqlite;
async function runSql(code) {
  sqlite ??= (await import("node:sqlite")).DatabaseSync;
  const db = new sqlite(":memory:");
  try {
    db.exec(code);
  } finally {
    db.close();
  }
}

const count = {}, skipped = [];
let failed = 0;
const tasks = [];
for (const theme of readdirSync(base).filter((t) => !process.env.ONLY_THEME || t === process.env.ONLY_THEME)) {
  for (const file of readdirSync(join(base, theme)).filter((f) => f.endsWith(".md"))) {
    const { sections } = parseFiche(readFileSync(join(base, theme, file), "utf8"));
    const blocks = codeBlocks(sections);
    for (const [i, { lang, code }] of blocks.entries()) tasks.push({ theme, file, i, lang, code });
  }
}

async function check({ theme, file, i, lang, code }) {
  const where = `content/fiches/${theme}/${file} (exemple ${i + 1}, ${lang})`;
  try {
    if (lang === "java") {
      if (needsLibs(code, theme) && !haveLibs) {
        if (process.env.REQUIRE_JAVA_LIBS === "1") throw new Error(`bibliothèques Java manquantes dans ${LIB_DIR} : npm run java-libs`);
        skipped.push(where);
        return;
      }
      const dir = join(work, theme, file.replace(".md", ""), String(i));
      mkdirSync(dir, { recursive: true });
      const cp = haveLibs ? ["-cp", libs.join(delimiter)] : [];
      // Spring : un extrait est parfois du code d'une méthode, parfois des membres de classe ; on essaie les deux formes
      const attempts = theme === "spring" ? [springSource(code), springSource(code, true)] : [code];
      let last = "";
      for (const source of attempts) {
        writeFileSync(join(dir, "Exemple.java"), source);
        try {
          await execFileAsync("javac", ["-J-XX:TieredStopAtLevel=1", "-J-XX:+UseSerialGC", "--release", "17", "-Xlint:none", ...cp, "-d", join(dir, "out"), join(dir, "Exemple.java")]);
          last = "";
          break;
        } catch (e) {
          const err = String(e.stderr).replaceAll(join(dir, "Exemple.java"), "Exemple.java");
          // Spring : un extrait peut citer des classes du projet (Chat, Horloge…) qu'il ne définit pas ; seule la syntaxe est vérifiée
          last = theme === "spring" ? springErrors(err) : err;
          if (!last) break;
        }
      }
      if (last) throw new Error(last);
    } else if (lang === "sql") await runSql(code);
    else if (lang === "bash") execFileSync("bash", ["-n"], { input: code, stdio: ["pipe", "pipe", "pipe"] });
    else if (lang === "yaml") {
      for (const doc of YAML.parseAllDocuments(code)) if (doc.errors.length) throw new Error(doc.errors[0].message);
    } else if (lang === "dockerfile") {
      let cont = false;
      for (const line of code.split("\n")) {
        const l = line.trim();
        if (!cont && l && !l.startsWith("#") && !DOCKER.test(l)) throw new Error(`instruction inconnue : ${l}`);
        cont = l.endsWith("\\");
      }
    } else if (lang === "http") checkHttp(code);
    else if (lang === "python") checkPython(code);
    else if (lang === "json") JSON.parse(code);
    else if (lang === "ini") checkIni(code);
    else if (lang === "hcl") checkHcl(code);
    else if (lang === "xml") checkXml(code);
    else if (lang === "properties") checkProperties(code);
    else if (lang === "text") { /* sortie de console ou schéma : rien à vérifier */ }
    else if (lang === "javascript") checkJs(code, join(work, theme, file.replace(".md", ""), String(i)));
    else if (lang === "html") checkHtml(code, join(work, theme, file.replace(".md", ""), String(i)));
    else throw new Error(`langage non vérifiable : ${lang}`);
    count[lang] = (count[lang] ?? 0) + 1;
  } catch (e) {
    failed++;
    console.error(`✗ ${where}\n${e.stderr ? String(e.stderr) : e.message}`);
  }
}

// javac est lancé une fois par exemple Java : on en mène autant de front que la machine a de cœurs
let next = 0;
await Promise.all(Array.from({ length: availableParallelism() }, async () => {
  while (next < tasks.length) await check(tasks[next++]);
}));
rmSync(work, { recursive: true, force: true });
for (const s of skipped) console.warn(`⚠ non compilé (bibliothèques Java de test absentes, npm run java-libs) : ${s}`);
if (failed) process.exit(1);
console.log(`✓ exemples vérifiés : ${Object.entries(count).map(([l, n]) => `${n} ${l}`).join(", ") || "aucun"}`);
