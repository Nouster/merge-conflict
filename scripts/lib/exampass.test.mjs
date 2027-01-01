import { test } from "node:test";
import assert from "node:assert/strict";
import { CHARGE, DASH, DASH_AT, NEXT_AT, examTier, gradeStep, skipTo } from "../../src/exampasscore.ts";

test("examen réussi : l'explosion grandit par paliers", () => {
  const of = (i) => { const t = examTier(i); return [t.bits, t.k, t.boom, t.stop]; };
  for (const i of [1, 4]) assert.deepEqual(of(i), [20, 1, 2, 110]);
  for (const i of [5, 8]) assert.deepEqual(of(i), [28, 1.2, 3, 110]);
  for (const i of [9, 11]) assert.deepEqual(of(i), [36, 1.4, 4, 110]);
  assert.deepEqual(of(12), [60, 1.8, 6, 180]);
});

test("examen réussi : explosion à 960 ms, grade à 1760 ms, boutons à 3260 ms", () => {
  const boom = CHARGE + examTier(1).stop;
  assert.equal(boom, 960);
  assert.equal(boom + DASH_AT + DASH, 1760);
  assert.equal(boom + DASH_AT + DASH + NEXT_AT, 3260);
});

test("examen réussi : appuis ignorés 300 ms, puis explosion, puis fin", () => {
  assert.equal(skipTo(150, 0), null);
  assert.equal(skipTo(450, 0), "boom");
  assert.equal(skipTo(1200, 1), "end");
  assert.equal(skipTo(2000, 2), "end");
});

test("examen réussi : l'accord monte d'un demi-ton tous les 2 grades", () => {
  assert.deepEqual([1, 2, 3, 12].map(gradeStep), [0, 1, 1, 6]);
});
