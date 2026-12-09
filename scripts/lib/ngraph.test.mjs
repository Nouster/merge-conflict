import { test } from "node:test";
import assert from "node:assert/strict";
import { lockedHint, neighbourState, parseSeen, summary, takeMerge } from "../../src/ngraphcore.ts";

// #255 Notions voisines en mini git graph

test("états : verrouillée, débloquée, testée (pas d'état « maîtrisée »)", () => {
  assert.equal(neighbourState(false, false), "locked");
  assert.equal(neighbourState(false, true), "locked"); // jamais de ✓ sur une notion pas encore trouvée
  assert.equal(neighbourState(true, false), "unlocked");
  assert.equal(neighbourState(true, true), "tested");
});

test("compteur x/y débloquées, complet quand tout est débloqué", () => {
  assert.deepEqual(summary(["unlocked", "locked", "tested"]), { done: 2, total: 3, full: false, label: "2/3 débloquées" });
  assert.equal(summary(["unlocked", "tested"]).full, true);
  assert.equal(summary([]).full, false);
  assert.equal(lockedHint("feature/git", 3), "à trouver dans feature/git · niveau 3");
});

test("merge : montré une fois complet, animé une seule fois par fiche, et gardé", () => {
  let r = takeMerge([], "git/REVERT", false);
  assert.deepEqual(r, { show: false, animate: false, seen: [] });
  r = takeMerge(r.seen, "git/REVERT", true);
  assert.deepEqual(r, { show: true, animate: true, seen: ["git/REVERT"] });
  r = takeMerge(r.seen, "git/REVERT", true);
  assert.deepEqual(r, { show: true, animate: false, seen: ["git/REVERT"] });
  assert.equal(takeMerge(r.seen, "git/RESET", true).animate, true);
  assert.deepEqual(parseSeen(["a", "a", 3, null, "b"]), ["a", "b"]);
  assert.deepEqual(parseSeen("x"), []);
});
