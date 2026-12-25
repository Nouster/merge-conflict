// #260 Lecture de l'arbre de contenu : une ou plusieurs grilles par niveau.
//   content/<thème>/niveau-N.json            → grille 1 du niveau N (format d'origine, inchangé)
//   content/<thème>/niveau-N/grille-K.json   → grille K du niveau N (K ≥ 2 ; K = 1 accepté si niveau-N.json n'existe pas)
// Identifiant : <thème>-<niveau> pour la grille 1, <thème>-<niveau>-<K> au-delà.
// #526 Autres langues : la même arborescence dans content/<langue>/, et le code de la langue devant l'identifiant (en-git-1-2).
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { gridIdIn, gridSlot } from "../../src/langcore.ts";
import { BASE_LANG, LANG_IDS, contentPath } from "./langs.mjs";

/** Identifiant d'une grille. */
export const gridId = (theme, level, grid = 1, lang = BASE_LANG) => gridIdIn(lang, grid > 1 ? `${theme}-${level}-${grid}` : `${theme}-${level}`);

/** Maximum d'apparitions d'un mot dans une branche (la fois où il est nouveau, plus deux révisions). */
export const MAX_APPEARANCES = 3;

const readJson = (path) => JSON.parse(readFileSync(path, "utf8"));

/**
 * Toutes les grilles du contenu d'une langue : [{ theme, level, grid, id, path, rel, src, errors }].
 * `errors` : problèmes de nommage ou d'incohérence entre le nom du fichier et son contenu.
 */
export function readContentGrids(root, lang = BASE_LANG) {
  const contentDir = join(root, contentPath(lang));
  if (!existsSync(contentDir)) return [];
  const out = [];
  const at = lang === BASE_LANG ? "" : `${lang}/`; // chemin affiché, relatif à content/
  const themes = readdirSync(contentDir, { withFileTypes: true }).filter((d) => d.isDirectory() && d.name !== "fiches" && !LANG_IDS.includes(d.name));
  for (const t of themes) {
    const dir = join(contentDir, t.name);
    for (const e of readdirSync(dir, { withFileTypes: true }).sort((a, b) => a.name.localeCompare(b.name))) {
      let level, grid, path;
      const errors = [];
      if (e.isFile() && e.name.endsWith(".json")) {
        const m = e.name.match(/^niveau-(\d+)\.json$/);
        if (!m) {
          out.push({ theme: t.name, level: NaN, grid: 1, id: `${t.name}/${e.name}`, path: join(dir, e.name), rel: `${at}${t.name}/${e.name}`, src: readJson(join(dir, e.name)), errors: [`nom de fichier attendu : niveau-N.json (ou niveau-N/grille-K.json)`] });
          continue;
        }
        level = Number(m[1]);
        grid = 1;
        path = join(dir, e.name);
        out.push(make(t.name, level, grid, path, `${at}${t.name}/${e.name}`, errors, lang));
      } else if (e.isDirectory() && /^niveau-\d+$/.test(e.name)) {
        level = Number(e.name.slice(7));
        for (const f of readdirSync(join(dir, e.name)).filter((x) => x.endsWith(".json")).sort()) {
          const gm = f.match(/^grille-(\d+)\.json$/);
          const rel = `${at}${t.name}/${e.name}/${f}`;
          if (!gm || Number(gm[1]) < 1) {
            out.push({ theme: t.name, level, grid: NaN, id: rel, path: join(dir, e.name, f), rel, src: readJson(join(dir, e.name, f)), errors: ["nom de fichier attendu : grille-K.json (K ≥ 1)"] });
            continue;
          }
          const errs = [];
          if (Number(gm[1]) === 1 && existsSync(join(dir, `${e.name}.json`))) errs.push(`grille 1 en double : ${t.name}/${e.name}.json existe déjà`);
          out.push(make(t.name, level, Number(gm[1]), join(dir, e.name, f), rel, errs, lang));
        }
      }
    }
  }
  return out.sort((a, b) => a.theme.localeCompare(b.theme) || a.level - b.level || a.grid - b.grid);
}

function make(theme, level, grid, path, rel, errors, lang) {
  const src = readJson(path);
  if (src.theme !== undefined && src.theme !== theme) errors.push(`theme « ${src.theme} » ≠ dossier « ${theme} »`);
  if (src.level !== undefined && src.level !== level) errors.push(`level ${src.level} ≠ niveau du fichier (${level})`);
  if (src.grid !== undefined && src.grid !== grid) errors.push(`grid ${src.grid} ≠ numéro du fichier (${grid})`);
  return { theme, level, grid, id: gridId(theme, level, grid, lang), path, rel, src: { ...src, theme, level }, errors };
}

/**
 * Règles de répétition d'un mot dans une branche (grilles du contenu). Le merge final n'entre pas dans le compte.
 * Renvoie une liste de problèmes : mot en double dans une grille, mot présent plus de MAX_APPEARANCES fois.
 */
export function repeatErrors(grids) {
  const errors = [];
  const byTheme = new Map();
  for (const g of grids) {
    const seen = new Set();
    for (const w of g.src.words ?? []) {
      if (seen.has(w.answer)) errors.push(`${g.id} : « ${w.answer} » deux fois dans la même grille`);
      seen.add(w.answer);
      const m = byTheme.get(g.theme) ?? new Map();
      m.set(w.answer, [...(m.get(w.answer) ?? []), g.id]);
      byTheme.set(g.theme, m);
    }
  }
  for (const [theme, words] of byTheme)
    for (const [mot, ids] of words) if (ids.length > MAX_APPEARANCES) errors.push(`${theme} : « ${mot} » dans ${ids.length} grilles (${ids.join(", ")}), ${MAX_APPEARANCES} au plus par branche`);
  return errors;
}

/** #526 Une grille d'une autre langue occupe un emplacement qui existe en français : branche, niveau et numéro sont communs. */
export function slotErrors(grids, baseGrids) {
  const slots = new Set(baseGrids.map((g) => g.id));
  return grids.filter((g) => !slots.has(gridSlot(g.id))).map((g) => `${g.id} : pas de grille française « ${gridSlot(g.id)} » à cet emplacement`);
}

/** #555 Niveaux dont les définitions sont en code seul, par thème. */
export const CODE_ONLY = { git: [3] };
export const CODE_LINES = 4;
export const CODE_WIDTH = 38;

/** Définitions et variantes Hotfix en code seul : un seul extrait, 4 lignes de 38 caractères au plus, avec `___`. */
export function codeOnlyErrors(grids) {
  const errors = [];
  for (const { id, theme, level, src } of grids) {
    if (!CODE_ONLY[theme]?.includes(level)) continue;
    for (const w of src.words ?? [])
      for (const text of [w.clue, ...(w.alt ?? [])]) {
        const code = /^`([^`]+)`$/.exec(text)?.[1];
        const lines = code?.split("\n") ?? [];
        const bad = !code
          ? "en code seul (un seul extrait entre accents graves)"
          : !code.includes("___")
            ? "avec « ___ » à la place de la réponse"
            : lines.length > CODE_LINES || lines.some((l) => l.length > CODE_WIDTH)
              ? `en ${CODE_LINES} lignes de ${CODE_WIDTH} caractères au plus`
              : null;
        if (bad) errors.push(`${id} : « ${w.answer} » attend une définition ${bad}`);
      }
  }
  return errors;
}

/** #514 Types permis pour le nom de branche d'une grille, et longueur maximale (sauf la grille 1 du niveau 1, jamais proposée comme suivante). */
export const BRANCH_TYPES = ["feat", "fix", "docs", "test", "perf", "refactor", "chore", "ci", "build"];
export const BRANCH_MAX = 13;

/** Noms de branche des grilles : présents, bien formés, uniques dans le thème, jamais une réponse de la grille. */
export function branchErrors(grids) {
  const errors = [];
  const used = new Map();
  for (const { id, src } of grids) {
    const name = src?.branch;
    if (!name) {
      errors.push(`${id} : nom de branche manquant (champ « branch »)`);
      continue;
    }
    const m = /^([a-z]+)\/([a-z0-9-]+)$/.exec(name);
    if (!m || !BRANCH_TYPES.includes(m[1])) errors.push(`${id} : « ${name} » doit s'écrire <type>/<sujet> en minuscules ASCII, type parmi ${BRANCH_TYPES.join(", ")}`);
    if (name.length > BRANCH_MAX && !/^\w+-1$/.test(gridSlot(id))) errors.push(`${id} : « ${name} » dépasse ${BRANCH_MAX} caractères`);
    const key = `${src.theme} ${name}`;
    if (used.has(key)) errors.push(`${id} : « ${name} » déjà pris par ${used.get(key)}`);
    used.set(key, id);
    const answers = [...(src.words ?? []).map((w) => w.answer), src.mystery?.answer].filter(Boolean).map((a) => a.toLowerCase());
    if (m && answers.includes(m[2])) errors.push(`${id} : « ${name} » reprend une réponse de la grille`);
  }
  return errors;
}
