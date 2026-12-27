import { test } from "node:test";
import assert from "node:assert/strict";
import { ringFill } from "../../src/notionsbuttoncore.ts";

test("l'anneau mesure la part du chemin vers le grade visé, plein au dernier grade", () => {
  assert.equal(ringFill({ index: 2, name: "Junior", color: "#fff", done: 30, total: 60 }), 0.5);
  assert.equal(ringFill(null), 1);
});
