import { test } from "node:test";
import assert from "node:assert/strict";
import { cardDots, emptyCard, gridsText, later, pendingGrids, sentMarks, showCard, volatileStorage } from "../../src/savecardcore.ts";

// #405 La carte « Sauvegarder ma progression »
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

test("Safari iPhone hors écran d'accueil : la carte arrive dès la 1re grille", () => {
  const iphone = "Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X)";
  const mac = "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7)";
  assert.equal(volatileStorage(iphone, 5, false), true);
  assert.equal(volatileStorage(iphone, 5, true), false, "installé sur l'écran d'accueil");
  assert.equal(volatileStorage(mac, 5, false), true, "iPad récent");
  assert.equal(volatileStorage(mac, 0, false), false);
  assert.equal(volatileStorage("Mozilla/5.0 (Linux; Android 16)", 5, false), false);
  assert.deepEqual([0, 1].map((n) => showCard(n, false, 0, emptyCard(), true)), [false, true]);
});
