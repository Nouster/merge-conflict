import { test } from "node:test";
import assert from "node:assert/strict";
import { pipeMarks, pipeStates } from "../../src/pipecore.ts";

test("les paliers tombent aux quarts, arrondis au-dessus", () => {
  assert.deepEqual(pipeMarks(14), [4, 7, 11, 14]);
  assert.deepEqual(pipeMarks(8), [2, 4, 6, 8]);
});

test("atteint en vert, le prochain en jaune, les autres en gris", () => {
  assert.deepEqual(pipeStates(0, 14), ["run", "wait", "wait", "wait"]);
  assert.deepEqual(pipeStates(3, 14), ["run", "wait", "wait", "wait"]);
  assert.deepEqual(pipeStates(4, 14), ["ok", "run", "wait", "wait"]);
  assert.deepEqual(pipeStates(11, 14), ["ok", "ok", "ok", "run"]);
  assert.deepEqual(pipeStates(14, 14), ["ok", "ok", "ok", "ok"]);
});
