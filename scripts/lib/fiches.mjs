// Fiches notions : lecture et vérification (content/fiches/<thème>/<mot>.md).
import { readdirSync, readFileSync, existsSync } from "node:fs";
import { join } from "node:path";
import YAML from "yaml";

/** Sections d'une fiche, dans l'ordre. La 3e montre la notion en action : « En Java », ou « En pratique » (SQL, shell, YAML…). */
export const PRACTICE = ["En Java", "En pratique"];
export const SECTIONS = ["Définition", "Analogie", "En Java", "Pièges courants", "À retenir"];
export const LANGS = ["java", "sql", "bash", "yaml", "dockerfile"];
/** Les sections de la fiche dans l'ordre attendu (avec sa propre section pratique). */
export const sectionsOf = (order = []) => SECTIONS.map((s) => (s === "En Java" && order.includes("En pratique") ? "En pratique" : s));
/** Les blocs de code d'une fiche : [{ lang, code }]. */
export function codeBlocks(sections) {
  const body = PRACTICE.map((s) => sections.get(s) ?? "").join("\n");
  return [...body.matchAll(/```(\w+)\n([\s\S]+?)\n```/g)].map((m) => ({ lang: m[1], code: m[2] }));
}

/** Sépare l'en-tête YAML et les sections « ## Titre » d'une fiche. */
export function parseFiche(text) {
  const errors = [];
  const m = text.match(/^---\n([\s\S]*?)\n---\n?([\s\S]*)$/);
  if (!m) return { meta: {}, sections: new Map(), errors: ["en-tête YAML manquant (bloc --- … --- en début de fichier)"] };
  let meta = {};
  try {
    meta = YAML.parse(m[1]) ?? {};
  } catch (e) {
    errors.push(`en-tête YAML illisible : ${e.message.split("\n")[0]}`);
  }
  const sections = new Map();
  const order = [];
  let current = null;
  for (const line of m[2].split("\n")) {
    const hdr = line.match(/^## (.+?)\s*$/);
    if (hdr) {
      current = hdr[1];
      order.push(current);
      sections.set(current, "");
    } else if (current) sections.set(current, sections.get(current) + line + "\n");
  }
  return { meta, sections, order, errors };
}

/** Identifiants des branches ouvertes aux joueurs (src/branches.json). */
export function openThemes(root) {
  return new Set(JSON.parse(readFileSync(join(root, "src", "branches.json"), "utf8")).filter((t) => t.available).map((t) => t.id));
}

/** Mots du tutoriel git init (src/gitinit.ts) absents des grilles : [thème, mot, niveau]. */
export const TUTORIAL_WORDS = [["git", "GIT", 1]];

/** Tous les mots des grilles (et merges finaux), par thème : mot → niveau. */
export function gridWords(root) {
  const dir = join(root, "src", "grids");
  const out = new Map();
  for (const f of readdirSync(dir).filter((x) => x.endsWith(".json"))) {
    const g = JSON.parse(readFileSync(join(dir, f), "utf8"));
    if (!out.has(g.theme)) out.set(g.theme, new Map());
    const words = out.get(g.theme);
    for (const w of g.words) words.set(w.answer, g.level);
    words.set(g.mystery.answer, g.level);
  }
  // #213 Mots du tutoriel git init qui n'apparaissent dans aucune grille : ils ont quand même leur fiche
  for (const [theme, mot, level] of TUTORIAL_WORDS) {
    if (!out.has(theme)) out.set(theme, new Map());
    if (!out.get(theme).has(mot)) out.get(theme).set(mot, level);
  }
  return out;
}

/**
 * #214 Vrai ou faux : exactement 2 défis, un « vrai » et un « faux », champs remplis,
 * et `phrase` copiée telle quelle d'une section de la fiche (elle y sera surlignée).
 */
export function defisErrors(defis, sections) {
  if (!Array.isArray(defis) || defis.length !== 2) return ["defis : exactement 2 affirmations attendues"];
  const errors = [];
  const body = [...sections.values()].join("\n");
  defis.forEach((d, i) => {
    const n = `defis[${i + 1}]`;
    for (const k of ["affirmation", "explication", "phrase"]) if (typeof d?.[k] !== "string" || !d[k].trim()) errors.push(`${n} : « ${k} » manquant`);
    if (d?.reponse !== "vrai" && d?.reponse !== "faux") errors.push(`${n} : reponse vaut vrai ou faux`);
    if (typeof d?.phrase === "string" && d.phrase.trim() && !body.includes(d.phrase)) errors.push(`${n} : phrase introuvable telle quelle dans la fiche : « ${d.phrase} »`);
  });
  const r = defis.map((d) => d?.reponse).sort().join(",");
  if (r !== "faux,vrai") errors.push("defis : une affirmation vraie et une fausse");
  return errors;
}

/** Vérifie une fiche. `words` : mot → niveau, pour son thème. Renvoie la liste des problèmes. */
export function validateFiche(fiche, { file, words }) {
  const errors = [...fiche.errors];
  const { meta, sections, order = [] } = fiche;
  const mot = meta.mot;
  if (typeof mot !== "string" || !/^[A-Z]{2,}$/.test(mot)) errors.push("mot : majuscules sans accent, comme dans la grille");
  else {
    if (!words.has(mot)) errors.push(`mot « ${mot} » absent des grilles de ce thème`);
    else if (meta.niveau !== words.get(mot)) errors.push(`niveau ${meta.niveau} ≠ niveau de la grille (${words.get(mot)})`);
    if (file && file !== `${mot.toLowerCase()}.md`) errors.push(`nom de fichier attendu : ${mot.toLowerCase()}.md`);
  }
  if (typeof meta.titre !== "string" || !meta.titre.trim()) errors.push("titre manquant");
  if (!Array.isArray(meta.voir_aussi)) errors.push("voir_aussi : liste attendue (peut être vide : [])");
  else
    for (const v of meta.voir_aussi) {
      if (v === mot) errors.push("voir_aussi : la fiche ne peut pas se citer elle-même");
      else if (!words.has(v)) errors.push(`voir_aussi : « ${v} » n'est pas un mot des grilles de ce thème`);
    }
  if (!Array.isArray(meta.docs) || meta.docs.length === 0) errors.push("docs : au moins un lien de documentation");
  else
    for (const d of meta.docs) {
      if (!d?.titre) errors.push("docs : chaque lien a un titre");
      if (typeof d?.url !== "string" || !/^https:\/\/\S+$/.test(d.url)) errors.push(`docs : lien invalide (https:// attendu) : ${d?.url}`);
    }
  errors.push(...defisErrors(meta.defis, sections));
  const expected = sectionsOf(order);
  if (JSON.stringify(order) !== JSON.stringify(expected)) errors.push(`sections attendues, dans l'ordre : ${SECTIONS.join(", ")} (« En pratique » à la place de « En Java » pour un exemple hors Java) (trouvé : ${order.join(", ") || "aucune"})`);
  for (const s of expected) if (sections.has(s) && !sections.get(s).trim()) errors.push(`section « ${s} » vide`);
  const blocks = codeBlocks(sections);
  if (order.includes("En Java") && !blocks.some((b) => b.lang === "java")) errors.push("section « En Java » : un bloc de code ```java est obligatoire");
  if (order.includes("En pratique") && !blocks.length) errors.push(`section « En pratique » : au moins un bloc de code (${LANGS.join(", ")})`);
  for (const b of blocks) if (!LANGS.includes(b.lang)) errors.push(`bloc de code « ${b.lang} » : langages acceptés ${LANGS.join(", ")}`);
  return errors;
}

/**
 * Vérifie toutes les fiches. `strict` : un mot de grille d'une branche ouverte sans fiche est une erreur
 * (sinon un avertissement). Pour une branche pas encore ouverte, c'est toujours un avertissement.
 */
export function validateAllFiches(root, { strict = false } = {}) {
  const errors = [];
  const warnings = [];
  const all = gridWords(root);
  const open = openThemes(root);
  const base = join(root, "content", "fiches");
  const seen = new Set();
  if (existsSync(base))
    for (const theme of readdirSync(base)) {
      const words = all.get(theme);
      for (const file of readdirSync(join(base, theme)).filter((f) => f.endsWith(".md"))) {
        const path = `content/fiches/${theme}/${file}`;
        if (!words) {
          errors.push(`${path} : thème « ${theme} » sans grille`);
          continue;
        }
        const fiche = parseFiche(readFileSync(join(base, theme, file), "utf8"));
        for (const e of validateFiche(fiche, { file, words })) errors.push(`${path} : ${e}`);
        if (fiche.meta.mot) {
          if (seen.has(`${theme}/${fiche.meta.mot}`)) errors.push(`${path} : deuxième fiche pour ${fiche.meta.mot}`);
          seen.add(`${theme}/${fiche.meta.mot}`);
        }
      }
    }
  for (const [theme, words] of all)
    for (const mot of words.keys())
      if (!seen.has(`${theme}/${mot}`)) (strict && open.has(theme) ? errors : warnings).push(`fiche manquante : content/fiches/${theme}/${mot.toLowerCase()}.md`);
  return { errors, warnings, count: seen.size };
}
