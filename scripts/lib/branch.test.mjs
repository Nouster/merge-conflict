// Contrôles de `npm run check:branch` : chaque oubli que la validation laisse passer est signalé.
import { test } from "node:test";
import assert from "node:assert/strict";
import { branchIssues } from "./branch.mjs";

const word = (answer, extra = {}) => ({ answer, clue: `Définition ${answer.length} de \`x\``, alt: ["Autre angle."], fact: "Un fait.", ...extra });
const grid = (extra = {}, words = [word("PUSH")]) => ({
  id: "x-1", level: 1, grid: 1,
  src: { title: "Titre", layout: ["0 0 across PUSH"], mystery: { answer: "MERGE", clue: "c", fact: "f" }, words, ...extra },
});
const errorsOf = (...grids) => branchIssues(grids).errors.filter((e) => !e.startsWith("niveau"));

test("une grille correcte ne signale que les grilles qui manquent", () => {
  const { errors, warnings } = branchIssues([grid()]);
  assert.deepEqual(errors, ["niveau 1 : 1 grille(s), 5 attendues"]);
  assert.deepEqual(warnings, ["niveau 2 : pas encore de grille", "niveau 3 : pas encore de grille"]);
});

test("champs oubliés : variante « alt », placement, titre, merge final", () => {
  assert.match(errorsOf(grid({}, [word("PUSH", { alt: undefined })]))[0], /alt/);
  assert.match(errorsOf(grid({ layout: undefined }))[0], /layout/);
  assert.match(errorsOf(grid({ title: "" }))[0], /titre/);
  assert.match(errorsOf(grid({ mystery: { answer: "MERGE", clue: "c" } }))[0], /fact/);
  assert.match(errorsOf(grid({ mystery: { answer: "PUSH", clue: "c", fact: "f" } }))[0], /déjà un mot/);
});

test("définitions : réponse dedans, trop longue, déjà utilisée ; la racine est à relire", () => {
  assert.match(errorsOf(grid({}, [word("PUSH", { clue: "Un `push` forcé." })]))[0], /contient la réponse/);
  assert.match(errorsOf(grid({}, [word("PUSH", { alt: ["a".repeat(91)] })]))[0], /91 caractères/);
  const again = { ...grid({ title: "Autre" }), id: "x-1-2", grid: 2 };
  assert.equal(errorsOf(grid(), again).filter((e) => /déjà utilisée/.test(e)).length, 2);
  assert.match(branchIssues([grid({}, [word("EXECUTOR", { clue: "Il exécute les tâches." })])]).warnings.join(), /racine/);
});

test("notions déjà vues : 2 au plus par grille", () => {
  const words = ["PUSH", "PULL", "FETCH"].map((a) => word(a));
  const again = (n) => ({ ...grid({ title: "Autre" }, words.slice(0, n)), id: "x-1-2", grid: 2 });
  const seen = (n) => branchIssues([grid({}, words), again(n)]).warnings.filter((w) => /déjà vues/.test(w)).length;
  assert.equal(seen(2), 0);
  assert.equal(seen(3), 1);
});
