import { test } from "node:test";
import assert from "node:assert/strict";
import { afterGame, checkFlags, checksOf, checksText, mergeChecks, missingText, readWon, shownFlags } from "../../src/checkcore.ts";

// #692 Lesquels des 3 checks la meilleure partie a gagnés
const only = { stars: 1, won: 1 }, errors = { stars: 2, won: 3 }, early = { stars: 2, won: 5 }, all = { stars: 3, won: 7 }, old = { stars: 2 };

test("checks d'une partie, avec la limite d'erreurs de la grille (2 ou 3)", () => {
  assert.deepEqual(checksOf({ errors: 3, mysteryEarly: false }, 32), errors);
  assert.deepEqual(checksOf({ errors: 3, mysteryEarly: false }, 20), only);
  assert.deepEqual(checksOf({ errors: 9, mysteryEarly: true }, 32), early);
  assert.deepEqual(checksOf({ errors: 0, mysteryEarly: true }, 32), all);
});

test("nouvelle partie : meilleure, elle remplace ; égale ou moins bonne, rien ne change ; jamais d'addition", () => {
  assert.deepEqual(afterGame(undefined, errors), errors);
  assert.deepEqual(afterGame(only, early), early);
  assert.deepEqual(afterGame(errors, early), errors);
  assert.deepEqual(afterGame(early, only), early);
  assert.deepEqual(afterGame(old, early), early); // on ne savait pas lesquels
  assert.deepEqual(afterGame(old, only), old);
  assert.deepEqual(afterGame({ best: 9, plays: 2, ...errors }, all), all); // seulement les checks
});

test("deux appareils : le côté qui a le plus de checks, sinon un choix fixe, dans les deux sens", () => {
  for (const [a, b, want] of [[only, early, early], [errors, early, early], [old, errors, errors], [all, early, all], [old, old, old]]) {
    assert.deepEqual(mergeChecks(a, b), want);
    assert.deepEqual(mergeChecks(b, a), want);
  }
});

test("relecture : un masque qui ne va pas avec le nombre de checks est ignoré", () => {
  assert.deepEqual(readWon(2, 5), { won: 5 });
  for (const [stars, won] of [[2, 7], [2, 6], [3, 3], [1, "1"], [0, 0], [2, undefined], [2, 2.5], [3, 15]]) assert.deepEqual(readWon(stars, won), {});
});

test("ce qui reste à gagner : noms, limite d'erreurs, ancienne sauvegarde", () => {
  assert.equal(missingText(errors, 32), "merge anticipé");
  assert.equal(missingText(early, 32), "3 erreurs max");
  assert.equal(missingText({ stars: 1 }, 20), "2 erreurs max + merge anticipé"); // un seul check : c'est la grille finie
  assert.equal(missingText(old, 32), "1 check");
  assert.equal(checkFlags(old), null);
  assert.deepEqual(shownFlags(old), [true, true, false]);
  assert.deepEqual(shownFlags(early), [true, false, true]);
  assert.equal(checksText(early, 32), "Grille finie : gagné, 3 erreurs max : à gagner, Merge anticipé : gagné");
});
