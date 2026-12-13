import test from "node:test";
import assert from "node:assert/strict";
import { comboLevel, comboTip, tokensTip, errorsTip, scoreTip } from "../../src/hudtipcore.ts";

test("score", () => assert.equal(scoreTip(10).text, "Tes points."));

test("combo : palier courant, passés", () => {
  assert.equal(comboLevel(1), 0);
  assert.equal(comboLevel(2.5), 3);
  const t = comboTip(2);
  assert.equal(t.title, "Combo ×2");
  assert.deepEqual(t.ladder.map((l) => l.state), ["past", "past", "now", "next", "next"]);
  assert.equal(comboTip(1.5).title, "Combo ×1,5");
});

test("jetons 0 / 2 / 5", () => {
  assert.equal(tokensTip(0).title, "0 jeton ◆");
  assert.equal(tokensTip(0).text, "Plus de jeton. Gagne-en en enchaînant ×3.");
  assert.deepEqual(tokensTip(1).rows.map((r) => r.dim), [false, false, true]);
  assert.deepEqual(tokensTip(2).rows.map((r) => r.dim), [false, false, false]);
  assert.equal(tokensTip(5).title, "5 jetons ◆");
});

test("erreurs 0 / 1 / 2 / 3", () => {
  assert.equal(errorsTip(0).title, "0 erreur");
  assert.deepEqual(errorsTip(1).pips, [true, false]);
  assert.match(errorsTip(1).text, /Maximum 2 pour garder le check\./);
  assert.match(errorsTip(2).text, /Une de plus et tu perds le check\./);
  assert.deepEqual(errorsTip(2).pips, [true, true]);
  assert.match(errorsTip(3).text, /Check max-2-erreurs perdu\./);
  assert.match(errorsTip(3).text, /2 sur 2/);
  assert.equal(errorsTip(3).title, "3 erreurs");
});
