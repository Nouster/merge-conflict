import test from "node:test";
import assert from "node:assert/strict";
import { comboLevel, comboTip, tokensTip, errorsTip, ruleTip, scoreTip } from "../../src/hudtipcore.ts";

test("score", () => assert.equal(scoreTip(10).text, "Tes points."));

test("#813 examen : le nom de la règle et sa consigne", () => {
  const t = ruleTip("Code review", "Trouve les 16 mots.");
  assert.equal(t.title, "Code review");
  assert.equal(t.text, "Trouve les 16 mots.");
  assert.match(t.label, /Code review/);
});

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
    { text: "+1 ◆ : 5 bonnes réponses dans Notions", dim: false },
  ]);
  assert.equal(t.label, "2 debugs sur 5, 2 mots d'affilée sur 5 pour le prochain");
  assert.equal(tokensTip(0, 0, false).title, "0 debug ◆ sur 5");
  assert.deepEqual(tokensTip(3, 6, true).rows[0], { text: "5 mots d'affilée ✓", dim: true });
  assert.equal(tokensTip(5, 1, false).rows[0].dim, true, "main pleine");
});

const grid = (max) => ({ kind: "grid", max });

test("erreurs sur une grille : la vraie limite (2 ou 3), avec autant de ronds", () => {
  assert.equal(errorsTip(0, grid(2)).title, "0 erreur");
  assert.match(errorsTip(1, grid(2)).text, /1 sur 2\. Maximum 2 pour garder le check\./);
  assert.match(errorsTip(2, grid(2)).text, /Une de plus et tu perds le check\./);
  assert.match(errorsTip(3, grid(2)).text, /2 sur 2\. Check max-2-erreurs perdu\./);
  assert.equal(errorsTip(3, grid(2)).title, "3 erreurs");
  assert.deepEqual(errorsTip(1, grid(3)).pips, [true, false, false]);
  assert.match(errorsTip(2, grid(3)).text, /Maximum 3 pour garder le check\./);
  assert.match(errorsTip(4, grid(3)).text, /Check max-3-erreurs perdu\./);
});

test("erreurs en examen et au Daily", () => {
  const exam = { kind: "exam", limit: 4 };
  assert.match(errorsTip(1, exam).text, /1 sur 4\. Refusé à la 4e erreur\./);
  assert.match(errorsTip(3, exam).text, /La prochaine refuse l'examen\./);
  assert.equal(errorsTip(0, exam).pips.length, 4);
  assert.match(errorsTip(0, { kind: "exam", limit: 1 }).text, /La prochaine refuse/);
  assert.match(errorsTip(0, { kind: "daily" }).text, /vert le plus vif/);
  assert.match(errorsTip(3, { kind: "daily" }).text, /vert le plus foncé/);
  assert.doesNotMatch(errorsTip(1, { kind: "daily" }).text, /check/);
});
