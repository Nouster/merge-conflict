import { test } from "node:test";
import assert from "node:assert/strict";
import { gained, parseSeen, ringFill, ringSteps } from "../../src/notionsbuttoncore.ts";

const junior = { index: 2, name: "Junior", color: "#3fb950", done: 30, total: 60 };

test("#450 anneau : avancée vers le prochain grade, plein au dernier", () => {
  assert.equal(ringFill(junior), 0.5);
  assert.equal(ringFill(null), 1);
});

test("#435 gain depuis la dernière visite, ancien format compris", () => {
  assert.equal(gained(null, 8), 0);
  assert.equal(gained(parseSeen("5").n, 8), 3);
  assert.equal(gained(8, 0), 0);
  assert.equal(parseSeen("x"), null);
});

test("#450 étapes : même grade, promotion, ancienne valeur", () => {
  assert.deepEqual(ringSteps({ n: 20, g: 2, d: 15 }, junior), [0.25, 0.5]);
  assert.deepEqual(ringSteps({ n: 20, g: 1, d: 20 }, junior), [1, 0, 0.5]);
  assert.deepEqual(ringSteps({ n: 20 }, junior), [0, 0.5]);
});
