import { test } from "node:test";
import assert from "node:assert/strict";
import { gained, ringFill, ringSteps } from "../../src/notionsbuttoncore.ts";

test("#435 anneau : un tour toutes les 10 notions, plein au palier", () => {
  assert.equal(ringFill(0), 0);
  assert.equal(ringFill(3), 0.3);
  assert.equal(ringFill(10), 1);
  assert.equal(ringFill(13), 0.3);
});

test("#435 gain depuis la dernière visite", () => {
  assert.equal(gained(null, 8), 0);
  assert.equal(gained(5, 8), 3);
  assert.equal(gained(8, 0), 0);
});

test("#435 passage d'un palier : l'anneau se remplit puis repart", () => {
  assert.deepEqual(ringSteps(0, 3), [0, 0.3]);
  assert.deepEqual(ringSteps(8, 13), [0.8, 1, 0, 0.3]);
  assert.deepEqual(ringSteps(8, 10), [0.8, 1]);
  assert.deepEqual(ringSteps(10, 13), [0, 0.3]);
});
