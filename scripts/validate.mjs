#!/usr/bin/env node
// Vérifie les grilles de src/grids : cohérence des croisements, mot mystère, contenu.
// Vérifie aussi que chaque grille correspond encore à son fichier de contenu.
// Lancé par la CI avant chaque build.
import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { densityErrors, validateGrid } from "./lib/grid.mjs";
import { validateAllFiches } from "./lib/fiches.mjs";
import { parseChangelog } from "./lib/changelog.mjs";
import { confusionErrors } from "./lib/confusions.mjs";
import { branchErrors, codeOnlyErrors, readContentGrids, repeatErrors, slotErrors } from "./lib/content.mjs";
import { BASE_LANG, LANG_IDS, contentPath, gridFiles, gridsPath } from "./lib/langs.mjs";

const root = new URL("..", import.meta.url).pathname;
let failed = false;
const fail = (message) => {
  failed = true;
  console.error(message);
};
const readJson = (path) => JSON.parse(readFileSync(path, "utf8"));

if (!gridFiles(root).length) {
  console.error("Aucune grille trouvée dans src/grids.");
  process.exit(1);
}

const baseGrids = readContentGrids(root);
// #526 Le français, puis chaque langue qui a du contenu
for (const lang of LANG_IDS) {
  const contentGrids = lang === BASE_LANG ? baseGrids : readContentGrids(root, lang);
  if (contentGrids.length || gridFiles(root, lang).length || existsSync(join(root, contentPath(lang)))) validateLang(lang, contentGrids);
}

function validateLang(lang, contentGrids) {
  const gridDir = join(root, gridsPath(lang));
  const files = gridFiles(root, lang);
  if (lang !== BASE_LANG) for (const e of slotErrors(contentGrids.filter((c) => !c.errors.length), baseGrids)) fail(`✗ ${e}`);

  // #260 Contenu : une ou plusieurs grilles par niveau
  const contentById = new Map(contentGrids.map((c) => [c.id, c]));
  for (const c of contentGrids) {
    const errs = [...c.errors];
    if (!errs.length && contentGrids.filter((x) => x.id === c.id).length > 1) errs.push(`identifiant « ${c.id} » en double`);
    if (!errs.length && !files.includes(`${c.id}.json`)) errs.push(`grille générée manquante : lance « npm run grids » et commite le résultat (${gridsPath(lang)}/${c.id}.json)`);
    if (errs.length) fail(`✗ ${c.rel}\n  - ${errs.join("\n  - ")}`);
  }
  for (const e of repeatErrors(contentGrids)) fail(`✗ répétition : ${e}`);
  for (const e of branchErrors(contentGrids.filter((c) => !c.errors.length))) fail(`✗ branche : ${e}`);

  for (const e of codeOnlyErrors(contentGrids.filter((c) => !c.errors.length))) fail(`✗ code : ${e}`);

  const notDense = [];
  const grids = files.map((f) => [f, readJson(join(gridDir, f))]);
  for (const [f, grid] of grids) {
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

    // #182 Densité : erreur pour une grille « dense », simple avertissement pour une grille pas encore densifiée
    const density = densityErrors(grid);
    if (grid.dense) errors.push(...density);
    else if (density.length) notDense.push(grid.id);
    if (content && !!content.src.dense !== !!grid.dense) errors.push("la grille ne correspond plus au contenu (dense) : lance « npm run grids »");

    if (errors.length) fail(`✗ ${f}\n  - ${errors.join("\n  - ")}`);
    else console.log(`✓ ${f}`);
  }
  if (notDense.length) console.warn(`⚠ ${notDense.length} grille(s) pas encore densifiée(s) (14/16/18 mots, 13 colonnes, 45 % rempli) : ${notDense.join(", ")}`);

  // #206 Paires « Ne pas confondre »
  const pairsFile = join(root, contentPath(lang), "confusions.json");
  const pairs = existsSync(pairsFile) ? readJson(pairsFile).pairs : [];
  const words = grids.flatMap(([, g]) => g.words.map((w) => ({ ...w, theme: g.theme, level: g.level })));
  const confusions = confusionErrors(words, pairs, grids.map(([, g]) => g.mystery.answer));
  for (const e of confusions) fail(`✗ confusions : ${e}`);
  if (!confusions.length) console.log(`✓ ${pairs.length} paires « Ne pas confondre »`);

  // Fiches notions. FICHES_STRICT=1 : un mot de grille sans fiche fait échouer la validation.
  const fiches = validateAllFiches(root, { strict: process.env.FICHES_STRICT === "1", lang });
  for (const e of fiches.errors) fail(`✗ ${e}`);
  if (!fiches.errors.length) console.log(`✓ ${fiches.count} fiche${fiches.count > 1 ? "s" : ""} notion valide${fiches.count > 1 ? "s" : ""}`);
  if (fiches.warnings.length) console.warn(`⚠ ${fiches.warnings.length} mot(s) sans fiche (avertissement) : ${fiches.warnings.map((w) => w.split("/").pop()).join(", ")}`);
}

// Patch notes
const changelog = parseChangelog(readFileSync(join(root, "CHANGELOG.md"), "utf8"));
for (const e of changelog.errors) console.error(`✗ CHANGELOG.md : ${e}`);
if (changelog.errors.length) failed = true;
else console.log(`✓ CHANGELOG.md : ${changelog.releases.length} versions`);

process.exit(failed ? 1 : 0);
