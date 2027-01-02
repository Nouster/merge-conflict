import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import { test } from "node:test";
import { maxScore } from "../../src/scorecore.ts";
import { fingerprint, orderScore } from "./maxscore.mjs";

const json = (p) => JSON.parse(readFileSync(new URL(`../../${p}`, import.meta.url), "utf8"));
const grids = readdirSync(new URL("../../src/grids/", import.meta.url)).filter((f) => f.endsWith(".json")).map((f) => json(`src/grids/${f}`));
const maxima = json("src/maxscores.json");
const orders = json("scripts/data/max-score-orders.json");

test("git-1 : 12 641 points au maximum", () => assert.equal(maxima["git-1"], 12641));

test("chaque grille a son maximum à jour (sinon : npm run maxscores)", () => {
  assert.deepEqual(Object.keys(maxima).sort(), grids.map((g) => g.id).sort());
  for (const grid of grids) {
    const { key, order } = orders[grid.id];
    assert.equal(key, fingerprint(grid), `${grid.id} : grille ou barème changé, lancer npm run maxscores`);
    assert.equal(new Set(order).size, grid.words.length, grid.id);
    assert.equal(orderScore(grid, order), maxima[grid.id], grid.id);
    assert.ok(maxima[grid.id] <= maxScore(grid), grid.id);
  }
});
