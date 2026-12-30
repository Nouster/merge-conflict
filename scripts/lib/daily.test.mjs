import { test } from "node:test";
import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { readContentGrids } from "./content.mjs";
import { DAILY, TECHNOS, bankErrors, bankGridErrors, buildGrid, readBanks } from "./daily.mjs";

const root = new URL("../../", import.meta.url).pathname;
const banks = readBanks(root);
const answersOf = (bank) => [...bank.words, ...bank.finals].map((w) => w.answer);

test("#748 une réserve complète par techno", () => {
  assert.deepEqual(banks.map((b) => b.techno).sort(), [...TECHNOS].sort());
  assert.deepEqual(banks.flatMap((b) => bankErrors(b).map((e) => `${b.techno} : ${e}`)), []);
});

test("#748 un mot de la grille du jour ne sert nulle part ailleurs dans le jeu", () => {
  const where = new Map();
  for (const g of readContentGrids(root)) for (const a of [...g.src.words.map((w) => w.answer), g.src.mystery.answer]) where.set(a, g.id);
  const errors = [];
  for (const b of banks)
    for (const a of answersOf(b)) {
      if (where.has(a)) errors.push(`${a} (daily ${b.techno}) est déjà dans ${where.get(a)} : remplace l'un des deux`);
      where.set(a, `daily ${b.techno}`);
    }
  assert.deepEqual(errors, []);
});

test("#748 4 grilles valides par techno, sans mot commun", () => {
  for (const b of banks) {
    assert.equal(b.grids.length, DAILY.grids, b.techno);
    assert.deepEqual(b.grids.flatMap((g) => bankGridErrors(b, g)), [], b.techno);
    const used = b.grids.flatMap((g) => [g.final, ...g.layout.map((p) => p.answer)]);
    assert.equal(new Set(used).size, used.length, b.techno);
  }
});

test("#748 src/daily est à jour (npm run daily)", () => {
  const expected = new Map(banks.flatMap((b) => b.grids.map((g, i) => [`${b.techno}-${i + 1}.json`, buildGrid(b, g, i + 1)])));
  assert.deepEqual(readdirSync(join(root, "src", "daily")).sort(), [...expected.keys()].sort());
  for (const [file, grid] of expected) assert.deepEqual(JSON.parse(readFileSync(join(root, "src", "daily", file), "utf8")), grid, file);
});
