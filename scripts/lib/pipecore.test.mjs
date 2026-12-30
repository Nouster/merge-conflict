import { test } from "node:test";
import assert from "node:assert/strict";
import { cascadeTier } from "../../src/pipecore.ts";


test("#742 le palier de la cascade suit les trois premières étapes de la barre", () => {
  assert.deepEqual([0, 7, 8, 15, 16, 23, 24, 32].map((n) => cascadeTier(n, 32)), [0, 0, 1, 1, 2, 2, 3, 3]);
  for (const [total, marks] of [[30, [8, 15, 23]], [31, [8, 16, 24]], [33, [9, 17, 25]]])
    marks.forEach((at, i) => assert.deepEqual([cascadeTier(at - 1, total), cascadeTier(at, total)], [i, i + 1]));
});
