#!/usr/bin/env node
// Vérifie chaque exemple de code des fiches, selon son langage :
//   java       → compilé (javac --release 17), avec JUnit 5, Mockito et AssertJ sur le classpath (scripts/java-libs.mjs)
//   sql        → exécuté sur une base SQLite en mémoire
//   bash       → syntaxe (bash -n)
//   yaml       → lu par un analyseur YAML
//   dockerfile → chaque instruction est connue
// Usage : npm run check:examples   (REQUIRE_JAVA_LIBS=1 : échoue si les bibliothèques Java de test manquent)
import { existsSync, mkdtempSync, mkdirSync, readdirSync, readFileSync, writeFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { delimiter, join } from "node:path";
import { execFileSync } from "node:child_process";
import YAML from "yaml";
import { codeBlocks, parseFiche } from "./lib/fiches.mjs";
import { LIB_DIR, JARS } from "./java-libs.mjs";

const root = new URL("..", import.meta.url).pathname;
const base = join(root, "content", "fiches");
const work = mkdtempSync(join(tmpdir(), "fiches-exemples-"));
const libs = JARS.map((j) => join(root, LIB_DIR, j.file));
const haveLibs = libs.every((f) => existsSync(f));
const needsLibs = (code) => /\borg\.(junit|mockito|assertj)\b/.test(code);
const DOCKER = /^(FROM|RUN|CMD|ENTRYPOINT|COPY|ADD|WORKDIR|ENV|ARG|EXPOSE|USER|VOLUME|LABEL|HEALTHCHECK|SHELL|STOPSIGNAL|ONBUILD)\b/;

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
for (const theme of readdirSync(base)) {
  for (const file of readdirSync(join(base, theme)).filter((f) => f.endsWith(".md"))) {
    const { sections } = parseFiche(readFileSync(join(base, theme, file), "utf8"));
    const blocks = codeBlocks(sections);
    for (const [i, { lang, code }] of blocks.entries()) {
      const where = `content/fiches/${theme}/${file} (exemple ${i + 1}, ${lang})`;
      try {
        if (lang === "java") {
          if (needsLibs(code) && !haveLibs) {
            if (process.env.REQUIRE_JAVA_LIBS === "1") throw new Error(`bibliothèques Java manquantes dans ${LIB_DIR} : npm run java-libs`);
            skipped.push(where);
            continue;
          }
          const dir = join(work, theme, file.replace(".md", ""), String(i));
          mkdirSync(dir, { recursive: true });
          writeFileSync(join(dir, "Exemple.java"), code);
          const cp = haveLibs ? ["-cp", libs.join(delimiter)] : [];
          try {
            execFileSync("javac", ["--release", "17", "-Xlint:none", ...cp, "-d", join(dir, "out"), join(dir, "Exemple.java")], { stdio: "pipe" });
          } catch (e) {
            throw new Error(String(e.stderr).replaceAll(join(dir, "Exemple.java"), "Exemple.java"));
          }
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
        } else throw new Error(`langage non vérifiable : ${lang}`);
        count[lang] = (count[lang] ?? 0) + 1;
      } catch (e) {
        failed++;
        console.error(`✗ ${where}\n${e.stderr ? String(e.stderr) : e.message}`);
      }
    }
  }
}
rmSync(work, { recursive: true, force: true });
for (const s of skipped) console.warn(`⚠ non compilé (bibliothèques Java de test absentes, npm run java-libs) : ${s}`);
if (failed) process.exit(1);
console.log(`✓ exemples vérifiés : ${Object.entries(count).map(([l, n]) => `${n} ${l}`).join(", ") || "aucun"}`);
