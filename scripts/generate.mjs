#!/usr/bin/env node
// Génère les grilles jouables (src/grids/*.json) à partir du contenu (content/<thème>/niveau-N.json).
// Usage : npm run grids
import { readdirSync, readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";
import { denseLayout, fillRate, layout, number, pickMysteryCells, validateGrid } from "./lib/grid.mjs";

const root = new URL("..", import.meta.url).pathname;
const contentDir = join(root, "content");
const outDir = join(root, "src", "grids");
mkdirSync(outDir, { recursive: true });

let failed = false;
// Seuls les dossiers de thème : content/ contient aussi des fichiers (GUIDE.md)
for (const theme of readdirSync(contentDir, { withFileTypes: true }).filter((d) => d.isDirectory()).map((d) => d.name)) {
  for (const file of readdirSync(join(contentDir, theme)).filter((f) => f.endsWith(".json"))) {
    const src = JSON.parse(readFileSync(join(contentDir, theme, file), "utf8"));
    const id = `${src.theme}-${src.level}`;
    const seed = src.seed ?? 1;
    // #182 « dense » : 14/16/18 mots, 13 colonnes au plus, 45 % de cases remplies au moins ; sinon le placement d'origine
    let res;
    try {
      res = src.dense ? denseLayout(src.words, seed, { name: id }) : layout(src.words, seed);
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
      title: src.title,
      ...(src.dense ? { dense: true } : {}),
      width,
      height,
      mystery: { ...src.mystery, cells: pickMysteryCells(width, height, words, src.mystery.answer, seed) },
      words,
    };
    const errors = validateGrid(grid);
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
