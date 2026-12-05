#!/usr/bin/env node
// Vérifie les grilles de src/grids : cohérence des croisements, mot mystère, contenu.
// Vérifie aussi que chaque grille correspond encore à son fichier de contenu.
// Lancé par la CI avant chaque build.
import { readdirSync, readFileSync, existsSync } from "node:fs";
import { join } from "node:path";
import { validateGrid } from "./lib/grid.mjs";

const root = new URL("..", import.meta.url).pathname;
const gridDir = join(root, "src", "grids");
let failed = false;

const files = readdirSync(gridDir).filter((f) => f.endsWith(".json"));
if (!files.length) {
  console.error("Aucune grille trouvée dans src/grids.");
  process.exit(1);
}

for (const f of files) {
  const grid = JSON.parse(readFileSync(join(gridDir, f), "utf8"));
  const errors = validateGrid(grid);

  const srcPath = join(root, "content", grid.theme, `niveau-${grid.level}.json`);
  if (!existsSync(srcPath)) errors.push(`fichier de contenu introuvable : ${srcPath}`);
  else {
    const src = JSON.parse(readFileSync(srcPath, "utf8"));
    const a = JSON.stringify(src.words.map((w) => [w.answer, w.clue, w.fact]).sort());
    const b = JSON.stringify(grid.words.map((w) => [w.answer, w.clue, w.fact]).sort());
    if (a !== b || src.mystery.answer !== grid.mystery.answer || src.title !== grid.title)
      errors.push("la grille ne correspond plus au contenu : lance « npm run grids » et commite le résultat");
  }

  if (errors.length) {
    failed = true;
    console.error(`✗ ${f}\n  - ${errors.join("\n  - ")}`);
  } else console.log(`✓ ${f}`);
}
process.exit(failed ? 1 : 0);
