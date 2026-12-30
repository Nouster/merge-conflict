#!/usr/bin/env node
// #748 Compose les grilles du jour d'une techno avec la réserve de content/daily/<techno>.json et enregistre leur placement.
// Usage : npm run daily:compose -- <techno> [essais]   (puis npm run daily, et relire les grilles)
import { readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { composeLayout } from "../src/examlayout.ts";
import { DAILY, bankGridErrors, buildGrid, crossings } from "./lib/daily.mjs";
import { rng } from "./lib/grid.mjs";

const [techno, tries = "30"] = process.argv.slice(2);
const path = join(new URL("..", import.meta.url).pathname, "content", "daily", `${techno}.json`);
const bank = JSON.parse(readFileSync(path, "utf8"));
const goal = { count: DAILY.maxWords, cols: DAILY.cols, rows: DAILY.rows, perTheme: DAILY.maxWords, steps: 2500 };

/** Une grille valide avec les mots et les merges finals restants, ou null. */
function compose(words, finals, rand) {
  const placed = composeLayout(words.map((w) => ({ answer: w.answer, theme: techno })), goal, rand);
  if (placed.length < DAILY.minWords) return null;
  const r0 = Math.min(...placed.map((p) => p.row)), c0 = Math.min(...placed.map((p) => p.col));
  const layout = placed.map((p) => ({ answer: p.w.answer, row: p.row - r0, col: p.col - c0, dir: p.dir }));
  for (const final of finals) {
    const entry = { final: final.answer, layout };
    if (!bankGridErrors(bank, entry).length) return entry;
  }
  return null;
}

let best = null, top = -1;
for (let seed = 1; seed <= Number(tries); seed++) {
  const rand = rng(seed * 101);
  let words = bank.words, finals = bank.finals;
  const grids = [];
  while (grids.length < DAILY.grids) {
    let found = null;
    for (let i = 0; i < 6 && !found; i++) found = compose(words, finals, rand);
    if (!found) break;
    grids.push(found);
    const used = new Set(found.layout.map((p) => p.answer));
    words = words.filter((w) => !used.has(w.answer));
    finals = finals.filter((f) => f.answer !== found.final);
  }
  const links = grids.map((g) => crossings(buildGrid(bank, g, 1)));
  const score = grids.length * 1000 + (links.length ? Math.min(...links) * 10 : 0) + links.reduce((a, b) => a + b, 0);
  if (score > top) [best, top] = [grids, score];
}
bank.grids = best;
writeFileSync(path, JSON.stringify(bank, null, 2) + "\n");
console.log(`${techno} : ${best.length} grilles, ${best.map((g) => `${g.layout.length} mots / ${crossings(buildGrid(bank, g, 1))} croisements`).join(", ")}`);
if (best.length < DAILY.grids) process.exit(1);
