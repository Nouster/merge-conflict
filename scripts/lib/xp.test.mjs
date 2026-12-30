import assert from "node:assert/strict";
import { test } from "node:test";
import { between, cardChips, commitLabels, goalText, newSince, wordDelay } from "../../src/xpcore.ts";
import { newestFirst, record } from "../../src/wordhistorycore.ts";

const words = (n) => Array.from({ length: n }, (_, i) => `M${i + 1}`);

test("jusqu'à 12 mots, tous montrés", () => {
  assert.deepEqual(commitLabels(words(12), 12), words(12));
  assert.deepEqual(commitLabels(words(3), 2), ["M1", "M2"]);
});

test("au-delà de 12 : 11 mots puis « +N autres » qui monte", () => {
  assert.equal(commitLabels(words(32), 12).at(-1), "+1 autres notions");
  assert.equal(commitLabels(words(32), 32).at(-1), "+21 autres notions");
  assert.equal(commitLabels(words(32), 32).length, 12);
});

test("carte repliée : 4 mots puis le reste", () => {
  assert.deepEqual(cardChips(words(4)), words(4));
  assert.deepEqual(cardChips(words(12)).at(-1), "+8 notions");
});

test("plus vite après le 12e mot", () => {
  assert.equal(wordDelay(12) - wordDelay(11), 90);
  assert.equal(wordDelay(13) - wordDelay(12), 35);
});

test("chemin entre deux seuils", () => {
  assert.equal(between(85, 50, 120), 0.5);
  assert.equal(between(10, 50, 120), 0);
  assert.equal(between(500, 50, 120), 1);
});

test("aux derniers grades : « encore N »", () => {
  assert.equal(goalText(60, 120, 2), "60 / 120 notions");
  assert.equal(goalText(2000, 2180, 10), "encore 180 notions");
  assert.equal(goalText(130, 120, 2), "120 / 120 notions");
});

test("date de découverte posée une seule fois, plus récent d'abord, repli sur la dernière rencontre", () => {
  let h = record({}, "poo", "A", "solo", 0, 1000);
  h = record(h, "poo", "B", "solo", 0, 2000);
  h = record(h, "poo", "A", "solo", 0, 3000);
  assert.equal(h["poo:A"].first, new Date(1000).toISOString());
  h["poo:OLD"] = { last: new Date(1500).toISOString(), how: null, seen: 1, errors: 0 };
  h["poo:MIGRE"] = { last: null, how: null, seen: 0, errors: 0 };
  assert.deepEqual(newestFirst(h), ["poo:B", "poo:OLD", "poo:A", "poo:MIGRE"]);
});

test("notions nouvelles, même si la synchronisation a retrié la liste", () => {
  assert.deepEqual(newSince(["A", "B", "M", "Z"], ["Z", "M"]), ["A", "B"]);
});
