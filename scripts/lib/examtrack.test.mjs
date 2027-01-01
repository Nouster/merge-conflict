import { test } from "node:test";
import assert from "node:assert/strict";
import { LAST, SIGNATURE, fillLayer, layerOf, playEntry, playStep, stepSec, urgency } from "../../src/examtrackcore.ts";

// #800 Musique des examens : « Chœur de minuit »

test("couches : elles suivent les mots trouvés, puis le dernier mot", () => {
  assert.deepEqual([0, 3, 4, 7, 8, 11, 12, 14].map((n) => layerOf(n, 16)), [0, 0, 1, 1, 2, 2, 3, 3]);
  assert.equal(layerOf(15, 16), LAST);
});

test("« Un seul commit » : la part des cases remplies, sans dernier mot", () => {
  assert.deepEqual([0, 24, 25, 50, 75, 100].map((n) => fillLayer(n, 100)), [0, 0, 1, 2, 3, 3]);
});

test("urgence : à partir de 30 s, entière à 10 s", () => {
  assert.equal(urgency(null), 0);
  assert.equal(urgency(31), 0);
  assert.equal(urgency(30), 0.05);
  assert.equal(urgency(20), 0.5);
  assert.equal(urgency(3), 1);
  assert.ok(Math.abs(stepSec(0, 0) / stepSec(0, 1) - 1.18) < 1e-9);
});

test("urgence de « Flux tendu » : de 4 s à 0 s seulement", () => {
  assert.equal(urgency(12, 4, 0), 0);
  assert.equal(urgency(5, 4, 0), 0);
  assert.equal(urgency(2, 4, 0), 0.5);
  assert.equal(urgency(0, 4, 0), 1);
});

test("toutes les notes sont en do majeur, dans chaque couche", () => {
  const notes = new Set();
  const band = { sing: (n) => notes.add(n), tone: (n) => notes.add(n), hit: () => {}, thump: () => {} };
  playEntry(band, 0);
  for (let layer = 0; layer <= LAST; layer++) for (let s = 0; s < 12 * 8; s++) playStep(band, s, 0, 0.1, layer, 1);
  assert.ok(notes.size > 10);
  for (const n of notes) assert.ok([0, 2, 4, 5, 7, 9, 11].includes(n % 12), `note ${n}`);
});

test("dernier mot : plus de percussion, la signature revient", () => {
  const sung = [];
  const band = { sing: (n) => sung.push(n), tone: () => {}, hit: () => assert.fail("percussion"), thump: () => {} };
  for (let s = 0; s < 24; s++) playStep(band, s, 0, 0.1, LAST, 0);
  assert.deepEqual(sung.filter((n) => SIGNATURE.includes(n) && n >= 72).length >= 3, true);
});
