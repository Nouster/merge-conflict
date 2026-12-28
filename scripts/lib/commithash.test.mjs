import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import { commitHash } from "../../src/commithash.ts";

const dir = new URL("../../src/grids/", import.meta.url);
const grids = readdirSync(dir).filter((f) => f.endsWith(".json")).map((f) => JSON.parse(readFileSync(new URL(f, dir), "utf8")));

test("7 caractères hexadécimaux, toujours les mêmes pour un mot (#711)", () => {
  assert.match(commitHash("poo", "ARRAY"), /^[0-9a-f]{7}$/);
  assert.equal(commitHash("poo", "ARRAY"), commitHash("poo", "ARRAY"));
  assert.notEqual(commitHash("poo", "ARRAY"), commitHash("sql", "ARRAY"));
});

test("dans une grille, deux mots n'ont jamais le même hash", () => {
  for (const g of grids) assert.equal(new Set(g.words.map((w) => commitHash(g.theme, w.answer))).size, g.words.length, g.id);
});
