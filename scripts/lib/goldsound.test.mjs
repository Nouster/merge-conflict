import assert from "node:assert/strict";
import { test } from "node:test";
import { GOLD_CHORD, GOLD_NOTES, GOLD_TIMBRES, goldCues } from "../../src/goldsound.ts";

const worlds = Object.keys(GOLD_TIMBRES);
const notes = (cues) => cues.filter((c) => !c.noise).map((c) => [c.at, c.f]);
/** La voix principale de git (un seul oscillateur par note) doit se retrouver partout, au même instant. */
const has = (cues, [at, f]) => notes(cues).some(([a, g]) => a === at && g === f);

test("case dorée : même mélodie dans les neuf univers, timbres différents", () => {
  assert.equal(worlds.length, 9);
  for (const [rank, last] of [[1, false], [3, false], [6, true]])
    for (const w of worlds)
      for (const n of notes(goldCues("git", rank, last))) assert.ok(has(goldCues(w, rank, last), n), w);
  assert.equal(new Set(worlds.map((w) => JSON.stringify(goldCues(w, 1, false)))).size, 9);
});

test("case dorée : la note monte avec le rang, la dernière ajoute l'accord", () => {
  const first = (r) => goldCues("git", r, false).find((c) => !c.noise).f;
  assert.ok(first(2) > first(1));
  assert.equal(first(99), first(GOLD_NOTES.length));
  assert.equal(notes(goldCues("git", 4, true)).length, 1 + GOLD_CHORD.length);
});
