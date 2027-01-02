import assert from "node:assert/strict";
import { test } from "node:test";
import { canShow, homeHint, spend, startPace } from "../../src/guidecore.ts";

test("deux bulles au plus par grille, avec 3 mots trouvés entre les deux", () => {
  let p = startPace(false);
  assert.ok(canShow(p, 0));
  p = spend(p, 2);
  assert.ok(!canShow(p, 4));
  assert.ok(canShow(p, 5));
  p = spend(p, 5);
  assert.ok(!canShow(p, 20));
});

test("« réponses en anglais » compte pour une bulle", () => {
  let p = startPace(true);
  assert.ok(!canShow(p, 2));
  assert.ok(canShow(p, 3));
  p = spend(p, 3);
  assert.ok(!canShow(p, 10));
});

test("une bulle refusée ne change pas le compte", () => {
  const p = spend(startPace(false), 1);
  assert.ok(!canShow(p, 2));
  assert.deepEqual(p, { shown: 1, last: 1 });
});

test("accueil : une bulle par visite, dans l'ordre", () => {
  assert.equal(homeHint(0, [], "done"), "premiere-grille");
  assert.equal(homeHint(0, [], "skipped"), "premiere-grille"); // #828
  assert.equal(homeHint(0, ["premiere-grille"], "skipped"), null);
  assert.equal(homeHint(0, [], undefined), null);
  assert.equal(homeHint(0, ["premiere-grille"], "done"), null);
  assert.equal(homeHint(1, [], "done"), "profil");
  assert.equal(homeHint(2, [], "done"), "profil");
  assert.equal(homeHint(1, ["profil"], "done"), null);
  assert.equal(homeHint(2, ["profil"], "done"), "onglet-notions");
  assert.equal(homeHint(3, ["profil", "onglet-notions"], "done"), null);
});

test("un joueur actuel, sans git init, voit la bulle du profil", () => {
  assert.equal(homeHint(12, ["menu", "combo"], undefined), "profil");
});
