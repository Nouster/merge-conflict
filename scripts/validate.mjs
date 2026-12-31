#!/usr/bin/env node
// Vérifie les grilles de src/grids : cohérence des croisements, mot mystère, contenu.
// Vérifie aussi que chaque grille correspond encore à son fichier de contenu.
// Lancé par la CI avant chaque build.
import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { densityErrors, validateGrid } from "./lib/grid.mjs";
import { crossedErrors } from "./lib/crossed.mjs";
import { validateAllFiches } from "./lib/fiches.mjs";
import { parseChangelog } from "./lib/changelog.mjs";
import { newsErrors } from "./lib/nouveautes.mjs";
import { confusionErrors } from "./lib/confusions.mjs";
import { blankErrors, branchErrors, codeOnlyErrors, readContentGrids, repeatErrors } from "./lib/content.mjs";

const root = new URL("..", import.meta.url).pathname;
const gridDir = join(root, "src", "grids");
let failed = false;

const files = readdirSync(gridDir).filter((f) => f.endsWith(".json"));
if (!files.length) {
  console.error("Aucune grille trouvée dans src/grids.");
  process.exit(1);
}

// #260 Contenu : une ou plusieurs grilles par niveau
const contentGrids = readContentGrids(root);
const contentById = new Map(contentGrids.map((c) => [c.id, c]));
for (const c of contentGrids) {
  const errs = [...c.errors];
  if (!errs.length && contentGrids.filter((x) => x.id === c.id).length > 1) errs.push(`identifiant « ${c.id} » en double`);
  if (!errs.length && !files.includes(`${c.id}.json`)) errs.push(`grille générée manquante : lance « npm run grids » et commite le résultat (src/grids/${c.id}.json)`);
  if (errs.length) {
    failed = true;
    console.error(`✗ ${c.rel}\n  - ${errs.join("\n  - ")}`);
  }
}
const repeats = repeatErrors(contentGrids);
for (const e of repeats) console.error(`✗ répétition : ${e}`);
if (repeats.length) failed = true;
const badBranches = branchErrors(contentGrids.filter((c) => !c.errors.length));
for (const e of badBranches) console.error(`✗ branche : ${e}`);
if (badBranches.length) failed = true;

const notCode = codeOnlyErrors(contentGrids.filter((c) => !c.errors.length));
for (const e of notCode) console.error(`✗ code : ${e}`);
if (notCode.length) failed = true;

const badBlanks = blankErrors(contentGrids.filter((c) => !c.errors.length));
for (const e of badBlanks) console.error(`✗ trou : ${e}`);
if (badBlanks.length) failed = true;

const notDense = [];
for (const f of files) {
  const grid = JSON.parse(readFileSync(join(gridDir, f), "utf8"));
  const errors = validateGrid(grid);

  const content = contentById.get(grid.id);
  if (!content) errors.push(`fichier de contenu introuvable pour la grille « ${grid.id} »`);
  else {
    const src = content.src;
    const a = JSON.stringify(src.words.map((w) => [w.answer, w.clue, w.fact, w.alt ?? null, w.confusion ?? null]).sort());
    const b = JSON.stringify(grid.words.map((w) => [w.answer, w.clue, w.fact, w.alt ?? null, w.confusion ?? null]).sort());
    if (a !== b || src.mystery.answer !== grid.mystery.answer || src.title !== grid.title)
      errors.push("la grille ne correspond plus au contenu : lance « npm run grids » et commite le résultat");
  }

  // #615 Grille croisée : sa propre cible. #182 Densité : erreur pour une grille « dense », simple avertissement pour une grille pas encore densifiée
  const density = grid.crossed ? crossedErrors(grid) : densityErrors(grid);
  if (grid.dense || grid.crossed) errors.push(...density);
  else if (density.length) notDense.push(grid.id);
  if (content && (!!content.src.layout !== !!grid.crossed || (!grid.crossed && !!content.src.dense !== !!grid.dense))) errors.push("la grille ne correspond plus au contenu (dense, layout) : lance « npm run grids »");

  if (errors.length) {
    failed = true;
    console.error(`✗ ${f}\n  - ${errors.join("\n  - ")}`);
  } else console.log(`✓ ${f}`);
}

if (notDense.length) console.warn(`⚠ ${notDense.length} grille(s) pas encore densifiée(s) (14/16/18 mots, 13 colonnes, 45 % rempli) : ${notDense.join(", ")}`);

// #206 Paires « Ne pas confondre »
{
  const mysteries = files.map((f) => JSON.parse(readFileSync(join(gridDir, f), "utf8")).mystery.answer);
  const all = files.flatMap((f) => {
    const g = JSON.parse(readFileSync(join(gridDir, f), "utf8"));
    return g.words.map((w) => ({ ...w, theme: g.theme, level: g.level }));
  });
  const { pairs } = JSON.parse(readFileSync(join(root, "content", "confusions.json"), "utf8"));
  const errs = confusionErrors(all, pairs, mysteries);
  for (const e of errs) console.error(`✗ confusions : ${e}`);
  if (errs.length) failed = true;
  else console.log(`✓ ${pairs.length} paires « Ne pas confondre »`);
}

// Fiches notions. FICHES_STRICT=1 : un mot de grille sans fiche fait échouer la validation.
const fiches = validateAllFiches(root, { strict: process.env.FICHES_STRICT === "1" });
for (const e of fiches.errors) console.error(`✗ ${e}`);
if (fiches.errors.length) failed = true;
else console.log(`✓ ${fiches.count} fiche${fiches.count > 1 ? "s" : ""} notion valide${fiches.count > 1 ? "s" : ""}`);
if (fiches.warnings.length) console.warn(`⚠ ${fiches.warnings.length} mot(s) sans fiche (avertissement) : ${fiches.warnings.map((w) => w.split("/").pop()).join(", ")}`);
// Patch notes
const changelog = parseChangelog(readFileSync(join(root, "CHANGELOG.md"), "utf8"));
for (const e of changelog.errors) console.error(`✗ CHANGELOG.md : ${e}`);
if (changelog.errors.length) failed = true;
else console.log(`✓ CHANGELOG.md : ${changelog.releases.length} versions`);

// #788 Bandeau des nouveautés : ses lignes en français
const news = newsErrors(JSON.parse(readFileSync(join(root, "content", "nouveautes.json"), "utf8")), readFileSync(join(root, "CHANGELOG.md"), "utf8"));
for (const e of news) console.error(`✗ content/nouveautes.json : ${e}`);
if (news.length) failed = true;
else console.log("✓ content/nouveautes.json");

process.exit(failed ? 1 : 0);
