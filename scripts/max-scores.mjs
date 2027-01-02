#!/usr/bin/env node
// #826 Recalcule le score maximal des grilles neuves ou changées : src/maxscores.json (lu par le jeu)
// et scripts/data/max-score-orders.json (l'ordre trouvé, pour les tests). « --all » refait toutes les grilles.
import { existsSync, readFileSync, readdirSync, writeFileSync } from "node:fs";
import { bestOrder, fingerprint } from "./lib/maxscore.mjs";

const url = (p) => new URL(`../${p}`, import.meta.url);
const read = (p, fallback) => (existsSync(url(p)) ? JSON.parse(readFileSync(url(p), "utf8")) : fallback);
const ORDERS = "scripts/data/max-score-orders.json";
const old = process.argv.includes("--all") ? {} : read(ORDERS, {});
const maxima = read("src/maxscores.json", {});
const scores = {};
const orders = {};
let done = 0;
for (const f of readdirSync(url("src/grids")).filter((f) => f.endsWith(".json")).sort()) {
  const grid = read(`src/grids/${f}`);
  const key = fingerprint(grid);
  if (old[grid.id]?.key === key && maxima[grid.id]) {
    scores[grid.id] = maxima[grid.id];
    orders[grid.id] = old[grid.id];
    continue;
  }
  const best = bestOrder(grid);
  scores[grid.id] = best.score;
  orders[grid.id] = { key, order: best.order };
  console.log(`${grid.id} : ${best.score}`);
  done++;
}
const lines = (o) => `{\n${Object.entries(o).map(([k, v]) => `  ${JSON.stringify(k)}: ${JSON.stringify(v)}`).join(",\n")}\n}\n`;
writeFileSync(url("src/maxscores.json"), lines(scores));
writeFileSync(url(ORDERS), lines(orders));
console.log(`${done} grille(s) recalculée(s) sur ${Object.keys(scores).length}`);
