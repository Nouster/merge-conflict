import { test } from "node:test";
import assert from "node:assert/strict";
import { LOCK_SOUNDS } from "../../src/locksounds.ts";
import { VOL } from "../../src/depsounds.js";

// #602 Mot verrouillé : un son propre à chaque univers (docs/mot-verrouille-univers.md)
const end = (list) => Math.max(...list.map((x) => x.at + x.dur));

test("chaque univers a ses sons : trois étapes, la rupture et la jonction, sans phrase commune", () => {
  const worlds = Object.keys(LOCK_SOUNDS);
  assert.deepEqual(worlds.sort(), Object.keys(VOL).filter((u) => u !== "git").sort());
  const phrases = Object.values(LOCK_SOUNDS).flatMap((s) => [0, 1, 2].map((r) => s.key(r)).concat([s.free, s.join]).map((x) => JSON.stringify(x)));
  assert.equal(new Set(phrases).size, worlds.length * 5);
});

test("notes jouables, brèves, au volume du cherry-pick de l'univers", () => {
  for (const [u, s] of Object.entries(LOCK_SOUNDS)) {
    assert.equal(s.vol, VOL[u].cherry, u);
    for (const list of [s.key(0), s.key(1), s.key(2), s.free, s.join]) {
      assert.ok(list.length && end(list) <= 1.2, u);
      for (const x of list) assert.ok(x.at >= 0 && x.dur > 0 && x.g > 0 && x.f > 0 && (x.noise ? x.filter : x.type), u);
    }
  }
});
