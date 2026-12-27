import assert from "node:assert/strict";
import test from "node:test";
import { afterExam, afterName, announcement, forgetAfter, keepAfter, keepsAfter } from "../../src/examafter.ts";

const base = { open: true, duel: false, grade: 1, attempt: 0, seen: [] };

test("l'examen s'annonce une seule fois, puis après un nouvel essai", () => {
  const first = announcement(base);
  assert.equal(first, "exam:1.0");
  assert.equal(announcement({ ...base, seen: [first] }), null);
  // refusé, puis les grilles d'attente sont faites : nouvelle tentative
  assert.equal(announcement({ ...base, open: false, attempt: 1, seen: [first] }), null);
  assert.equal(announcement({ ...base, attempt: 1, seen: [first] }), "exam:1.1");
});

test("pas d'annonce pendant un duel", () => assert.equal(announcement({ ...base, duel: true }), null));

test("la grille en attente est gardée, puis oubliée", () => {
  const next = { branch: "main", title: "Objets", counter: "3/5", href: "#/poo/1/3" };
  keepAfter(next);
  assert.deepEqual(afterExam(), next);
  assert.equal(afterName(next), "Objets 3/5");
  assert.ok(keepsAfter("#/examen") && keepsAfter("#/setup"));
  assert.ok(!keepsAfter("#/") && !keepsAfter("#/poo/1/3") && !keepsAfter("#/profil"));
  forgetAfter();
  assert.equal(afterExam(), null);
});
