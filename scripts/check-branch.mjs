#!/usr/bin/env node
// Contrôle d'une branche du jeu : contenu, puis tout ce qui se déclare à la main dans le code.
// Complète `npm run validate`, qui ne signale pas ces oublis. Mode d'emploi : docs/nouvelle-branche.md
// Usage : npm run check:branch -- <id> [langue]
import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { branchIssues } from "./lib/branch.mjs";
import { readContentGrids } from "./lib/content.mjs";
import { gridWords } from "./lib/fiches.mjs";
import { BASE_LANG, LANG_IDS, contentPath } from "./lib/langs.mjs";
import { BRANCH_LOGOS } from "../src/branchlogos.ts";
import { shapeOf } from "../src/circuitcore.ts";
import { TEMPO, TRACKS } from "../src/musiccore.ts";
import { TRACK_FNS } from "../src/tracks.ts";

const root = new URL("..", import.meta.url).pathname;
const read = (path) => readFileSync(join(root, path), "utf8");
const id = process.argv[2];
const lang = process.argv[3] ?? BASE_LANG;
if (!/^[a-z]+$/.test(id ?? "") || !LANG_IDS.includes(lang)) {
  console.error(`Usage : npm run check:branch -- <id> [langue]   (id en minuscules sans accent, chiffre ni tiret ; langue : ${LANG_IDS.join(", ")})`);
  process.exit(1);
}

const grids = readContentGrids(root, lang).filter((g) => g.theme === id);
if (!grids.length) {
  console.error(`✗ aucune grille dans ${contentPath(lang)}/${id}/`);
  process.exit(1);
}
const { errors, warnings } = branchIssues(grids);

// Une fiche absente n'est qu'un avertissement de `validate` tant que la branche est fermée
for (const word of gridWords(root, lang).get(id)?.keys() ?? []) {
  const path = `${contentPath(lang)}/fiches/${id}/${word.toLowerCase()}.md`;
  if (!existsSync(join(root, path))) errors.push(`fiche manquante : ${path}`);
}

const branch = JSON.parse(read("src/branches.json")).find((b) => b.id === id);
if (!branch) errors.push("src/branches.json : branche absente");
else {
  if (branch.branch !== `feature/${id}`) errors.push(`src/branches.json : branch « ${branch.branch} », feature/${id} attendu`);
  if (branch.available && branch.preview) errors.push("src/branches.json : retirer « preview » d'une branche ouverte");
  if (branch.available && [1, 2, 3].some((l) => !grids.some((g) => g.level === l))) errors.push("src/branches.json : branche ouverte alors qu'il manque un niveau");
}
if (!BRANCH_LOGOS[id]) errors.push("src/branchlogos.ts : logo manquant");
// badges.ts a besoin du navigateur : on lit la ligne EMBLEM
if (!new RegExp(`[{ ]${id}: "`).test(read("src/badges.ts").match(/const EMBLEM.*/)?.[0] ?? "")) errors.push("src/badges.ts : emblème des stickers manquant (EMBLEM), celui de git s'affiche à la place");
if (!TRACKS.includes(id) || !TEMPO[id] || !TRACK_FNS[id]) errors.push("musique manquante (src/tracks.ts, src/musiccore.ts) : la piste de git joue à la place");

for (const w of warnings) console.warn(`⚠ ${w}`);
for (const e of errors) console.error(`✗ ${e}`);
console.log(`${errors.length ? "✗" : "✓"} ${id} : ${grids.length} grilles, circuit « ${shapeOf(id)} », ${errors.length} erreur(s), ${warnings.length} point(s) à relire`);
process.exit(errors.length ? 1 : 0);
