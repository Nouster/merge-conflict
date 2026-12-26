#!/usr/bin/env node
// Génère les grilles jouables (src/grids/*.json) à partir du contenu (content/<thème>/niveau-N.json, niveau-N/grille-K.json).
// Usage : npm run grids
import { writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";
import { denseLayout, fillRate, layout, number, pickMysteryCells, validateGrid } from "./lib/grid.mjs";
import { savedLayout } from "./lib/crossed.mjs";
import { readContentGrids } from "./lib/content.mjs";
import { lockErrors, pickLock } from "../src/lockcore.ts";

const root = new URL("..", import.meta.url).pathname;
const outDir = join(root, "src", "grids");
mkdirSync(outDir, { recursive: true });

let failed = false;
// #260 Une ou plusieurs grilles par niveau : content/<thème>/niveau-N.json (grille 1) et content/<thème>/niveau-N/grille-K.json
for (const { src, id, grid: gridNumber, rel, errors: nameErrors } of readContentGrids(root)) {
  {
    if (nameErrors.length) {
      failed = true;
      console.error(`✗ ${rel}\n  - ${nameErrors.join("\n  - ")}`);
      continue;
    }
    const seed = src.seed ?? 1;
    // #615 « layout » : placement enregistré d'une grille croisée (npm run grids:plan, npm run grids:place)
    // #182 « dense » : 14/16/18 mots, 13 colonnes au plus, 45 % de cases remplies au moins ; sinon le placement d'origine
    let res;
    try {
      res = src.layout ? savedLayout(src, id) : src.dense ? denseLayout(src.words, seed, { name: id }) : layout(src.words, seed);
    } catch (e) {
      failed = true;
      console.error(`✗ ${id}\n  - ${e.message}`);
      continue;
    }
    const { width, height, placed } = res;
    const words = number(placed).map(({ answer, clue, alt, fact, confusion, row, col, dir, number }) => ({ number, dir, row, col, answer, clue, ...(alt ? { alt } : {}), fact, ...(confusion ? { confusion } : {}) }));
    const grid = {
      id,
      theme: src.theme,
      level: src.level,
      ...(gridNumber > 1 ? { grid: gridNumber } : {}),
      title: src.title,
      ...(src.branch ? { branch: src.branch } : {}),
      ...(src.layout ? { crossed: true } : src.dense ? { dense: true } : {}),
      width,
      height,
      mystery: { ...src.mystery, cells: pickMysteryCells(width, height, words, src.mystery.answer, seed) },
      words,
    };
    const lock = pickLock(grid);
    if (lock) grid.lock = lock;
    const errors = [...validateGrid(grid), ...lockErrors(grid)];
    if (errors.length) {
      failed = true;
      console.error(`✗ ${id}\n  - ${errors.join("\n  - ")}`);
      continue;
    }
    writeFileSync(join(outDir, `${id}.json`), JSON.stringify(grid, null, 2) + "\n");
    console.log(`✓ ${id} : ${width}×${height}, ${words.length} mots, ${Math.round(fillRate(width, height, words) * 100)} % rempli`);
  }
}
process.exit(failed ? 1 : 0);
