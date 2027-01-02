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
  // première visite : la barre, puis la première grille
  assert.equal(homeHint(0, [], "done"), "barre");
  assert.equal(homeHint(0, [], "skipped"), "barre"); // #828
  assert.equal(homeHint(0, ["barre"], "skipped"), "premiere-grille");
  assert.equal(homeHint(0, ["barre", "premiere-grille"], "done"), null);
  assert.equal(homeHint(0, ["premiere-grille"], "done"), null); // bulle #828 déjà vue : rien de plus
  assert.equal(homeHint(0, [], undefined), null);
  // ensuite : l'examen, le profil dès 2 grilles, Notions dès 3
  assert.equal(homeHint(1, [], "done", 4), "barre-avance");
  assert.equal(homeHint(1, [], "done", 0), null); // examen ouvert ou pas encore de grade
  assert.equal(homeHint(2, [], "done", 0), "profil"); // la suivante prend sa place
  assert.equal(homeHint(2, [], "done", 4), "barre-avance");
  assert.equal(homeHint(2, ["barre-avance"], "done", 4), "profil");
  assert.equal(homeHint(2, ["profil"], "done"), null);
  assert.equal(homeHint(3, ["profil"], "done"), "onglet-notions");
  assert.equal(homeHint(3, ["barre-avance", "profil", "onglet-notions"], "done", 4), null);
});

test("un joueur actuel, sans git init, voit la bulle du profil", () => {
  assert.equal(homeHint(12, ["menu", "combo"], undefined), "profil");
});
