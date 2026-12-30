#!/usr/bin/env node
// Contrôle d'une branche du jeu : contenu, puis tout ce qui se déclare à la main dans le code.
// Complète `npm run validate`, qui ne signale pas ces oublis. Mode d'emploi : docs/nouvelle-branche.md
// Usage : npm run check:branch -- <id>
import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { MIN_CODE, branchIssues } from "./lib/branch.mjs";
import { readContentGrids } from "./lib/content.mjs";
import { gridWords } from "./lib/fiches.mjs";
import { BRANCH_LOGOS } from "../src/branchlogos.ts";
import { shapeOf } from "../src/circuitcore.ts";
import { codeSpans } from "../src/examcore.ts";
import { TEMPO, TRACKS } from "../src/musiccore.ts";
import { TRACK_FNS } from "../src/tracks.ts";

const root = new URL("..", import.meta.url).pathname;
const read = (path) => readFileSync(join(root, path), "utf8");
const id = process.argv[2];
if (!/^[a-z]+$/.test(id ?? "")) {
  console.error("Usage : npm run check:branch -- <id>   (id en minuscules sans accent, chiffre ni tiret)");
  process.exit(1);
}

const grids = readContentGrids(root).filter((g) => g.theme === id);
if (!grids.length) {
  console.error(`✗ aucune grille dans content/${id}/`);
  process.exit(1);
}
const { errors, warnings } = branchIssues(grids);

// Une fiche absente n'est qu'un avertissement de `validate` tant que la branche est fermée
for (const word of gridWords(root).get(id)?.keys() ?? []) {
  const path = `content/fiches/${id}/${word.toLowerCase()}.md`;
  if (!existsSync(join(root, path))) errors.push(`fiche manquante : ${path}`);
}

// Examens « En code » et « Release finale » : ils n'utilisent que des extraits de code à trou
const withCode = new Set(JSON.parse(read("content/examens.json")).filter((c) => c.branche === id).map((c) => c.mot));
for (const { src } of grids) for (const w of [...src.words, src.mystery]) if ([w.clue, ...(w.alt ?? [])].some((t) => codeSpans(t).length)) withCode.add(w.answer);
if (withCode.size < MIN_CODE) warnings.push(`examens : ${withCode.size} notions avec un extrait de code à trou, ${MIN_CODE} visées (content/examens.json)`);

const branch = JSON.parse(read("src/branches.json")).find((b) => b.id === id);
if (!branch) errors.push("src/branches.json : branche absente");
else {
  if (branch.branch !== `feature/${id}`) errors.push(`src/branches.json : branch « ${branch.branch} », feature/${id} attendu`);
  if (branch.available && branch.preview) errors.push("src/branches.json : retirer « preview » d'une branche ouverte");
  if (branch.available && [1, 2, 3].some((l) => !grids.some((g) => g.level === l))) errors.push("src/branches.json : branche ouverte alors qu'il manque un niveau");
}
if (!BRANCH_LOGOS[id]) errors.push("src/branchlogos.ts : logo manquant");
if (!TRACKS.includes(id) || !TEMPO[id] || !TRACK_FNS[id]) errors.push("musique manquante (src/tracks.ts, src/musiccore.ts) : la piste de git joue à la place");

for (const w of warnings) console.warn(`⚠ ${w}`);
for (const e of errors) console.error(`✗ ${e}`);
console.log(`${errors.length ? "✗" : "✓"} ${id} : ${grids.length} grilles, circuit « ${shapeOf(id)} », ${errors.length} erreur(s), ${warnings.length} point(s) à relire`);
process.exit(errors.length ? 1 : 0);
