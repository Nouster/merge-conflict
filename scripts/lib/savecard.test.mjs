import { test } from "node:test";
import assert from "node:assert/strict";
import { cardDots, emptyCard, gridsText, later, pendingGrids, pullRows, sentMarks, showButton, showCard, showRestore } from "../../src/savecardcore.ts";

// #405 Le bouton et la carte « Sauvegarder ma progression »
test("bouton : dès la première grille finie, jamais une fois connecté", () => {
  assert.deepEqual([0, 1, 30].map((n) => showButton(n, false)), [false, true, true]);
  assert.equal(showButton(5, true), false);
});

test("carte : à la 3e grille, pas connecté", () => {
  assert.deepEqual([2, 3, 4].map((n) => showCard(n, false, 0, emptyCard())), [false, true, true]);
  assert.equal(showCard(3, true, 0, emptyCard()), false);
});

test("« Plus tard » : cachée jusqu'au grade suivant, 3 fois au plus", () => {
  let m = later(emptyCard(), 0);
  assert.equal(showCard(5, false, 0, m), false);
  assert.equal(showCard(9, false, 1, m), true);
  m = later(m, 1);
  assert.equal(showCard(9, false, 1, m), false);
  assert.equal(showCard(20, false, 2, m), true);
  m = later(m, 2);
  assert.equal(showCard(40, false, 3, m), false, "quatrième fois");
});

test("grilles à envoyer : nouvelles ou améliorées depuis le dernier envoi", () => {
  const g = (best) => ({ best, stars: 1, plays: 1 });
  const sent = sentMarks({ a: g(1), b: g(2) });
  assert.equal(pendingGrids({ a: g(1), b: g(2) }, sent), 0);
  assert.equal(pendingGrids({ a: g(5), b: g(2), c: g(1) }, sent), 2);
  assert.equal(pendingGrids({ a: g(1) }, {}), 1);
  assert.deepEqual([gridsText(1), gridsText(3)], ["1 grille", "3 grilles"]);
  assert.deepEqual([cardDots(0), cardDots(3), cardDots(40)], [1, 3, 6]);
});

test("#406 « J'ai déjà une sauvegarde » : au début seulement, jamais une fois connecté", () => {
  assert.deepEqual([0, 2, 3].map((n) => showRestore(n, false)), [true, true, false]);
  assert.equal(showRestore(0, true), false);
});

test("#406 git pull : un point par grille, branche par branche, moins de 2 s", () => {
  const of = (id) => id.split("-")[0];
  assert.deepEqual(pullRows(["poo", "git", "sql"], ["git-1", "poo-1", "poo-2"], of), [{ branch: "poo", delays: [0, 0.07] }, { branch: "git", delays: [0.14] }]);
  assert.deepEqual(pullRows(["poo"], ["zzz-1"], of), []);
  const many = pullRows(["poo"], Array.from({ length: 200 }, (_, i) => `poo-${i}`), of);
  assert.ok(many[0].delays.at(-1) < 1.71);
});
