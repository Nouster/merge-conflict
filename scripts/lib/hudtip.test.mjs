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

test("#671 debugs : comment en gagner, avec la série en cours", () => {
  const t = tokensTip(2, 2, false);
  assert.equal(t.title, "2 debugs ◆ sur 5");
  assert.deepEqual(t.rows, [
    { text: "+1 ◆ : 5 mots d'affilée (2/5)", dim: false },
    { text: "+1 ◆ : 5 fiches réussies dans Notions", dim: false },
  ]);
  assert.equal(t.label, "2 debugs sur 5, 2 mots d'affilée sur 5 pour le prochain");
  assert.equal(tokensTip(0, 0, false).title, "0 debug ◆ sur 5");
  assert.deepEqual(tokensTip(3, 6, true).rows[0], { text: "5 mots d'affilée ✓", dim: true });
  assert.equal(tokensTip(5, 1, false).rows[0].dim, true, "main pleine");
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
