import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import { holePattern, holeWords, pickHoles } from "../../src/holecore.ts";

const dir = new URL("../../src/grids/", import.meta.url);
const grids = readdirSync(dir).filter((f) => f.endsWith(".json")).map((f) => JSON.parse(readFileSync(new URL(f, dir), "utf8")));
const cellsOf = (w) => [...w.answer].map((_, i) => (w.dir === "across" ? `${w.row},${w.col + i}` : `${w.row + i},${w.col}`));

test("la 1re lettre, puis une sur deux selon la longueur", () => {
  assert.deepEqual([3, 4, 5, 6, 7, 12].map(holePattern), [[0], [0], [0, 2], [0, 2], [0, 2, 4], [0, 2, 4]]);
});

test("10, 8 et 5 mots sur 32, en proportion sur une petite grille", () => {
  const words = (n) => Array.from({ length: n }, () => ({}));
  assert.deepEqual([1, 2, 3].map((level) => holeWords({ level, words: words(32) })), [10, 8, 5]);
  assert.equal(holeWords({ level: 1, words: words(33) }), 10);
  assert.equal(holeWords({ level: 1, words: words(16) }), 5);
});

test("toutes les grilles : le bon nombre de mots, aux bonnes places, sans case interdite", () => {
  for (const g of grids) {
    const { words, cells } = pickHoles(g);
    assert.equal(words.length, holeWords(g), `${g.id} : nombre de mots à trous`);
    const gold = g.mystery.cells.map(([r, c]) => `${r},${c}`);
    const closed = g.lock ? [g.lock.word, ...g.lock.keys].flatMap((i) => cellsOf(g.words[i])) : [];
    const paired = g.words.filter((w) => w.confusion).flatMap(cellsOf);
    for (const c of cells) {
      assert.ok(!paired.includes(c), `${g.id} : lettre donnée à un mot à ne pas confondre`);
      assert.ok(!gold.includes(c), `${g.id} : case dorée donnée`);
      assert.ok(!closed.includes(c), `${g.id} : lettre donnée au mot verrouillé ou à ses clés`);
      assert.ok(words.some((i) => holePattern(g.words[i].answer.length).includes(cellsOf(g.words[i]).indexOf(c))), `${g.id} : lettre hors motif`);
    }
    for (const w of g.words) assert.ok(cellsOf(w).filter((c) => !cells.includes(c)).length >= 2, `${g.id} : un mot presque fini au départ`);
    assert.deepEqual(pickHoles(g), { words, cells }, `${g.id} : toujours les mêmes`);
  }
});
