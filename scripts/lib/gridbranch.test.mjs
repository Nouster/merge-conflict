import test from "node:test";
import assert from "node:assert/strict";
import { branchErrors, readContentGrids } from "./content.mjs";

const root = new URL("../..", import.meta.url).pathname;
const g = (id, branch, words = []) => ({ id, src: { theme: "poo", branch, words: words.map((answer) => ({ answer })), mystery: { answer: "ABSTRACTION" } } });

test("#514 les grilles du contenu ont toutes un nom de branche valide", () => {
  const grids = readContentGrids(root);
  assert.equal(grids.length, 150);
  assert.deepEqual(branchErrors(grids), []);
});

test("#514 nom manquant, mal formé, trop long, en double, ou égal à une réponse : refusé", () => {
  assert.equal(branchErrors([g("poo-2", undefined)]).length, 1);
  assert.equal(branchErrors([g("poo-2", "feature/x")]).length, 1);
  assert.equal(branchErrors([g("poo-2", "feat/Été")]).length, 1);
  assert.equal(branchErrors([g("poo-2", "refactor/longue")]).length, 1);
  assert.equal(branchErrors([g("poo-1", "refactor/longue")]).length, 0);
  assert.equal(branchErrors([g("poo-2", "feat/a"), g("poo-3", "feat/a")]).length, 1);
  assert.equal(branchErrors([g("poo-2", "feat/classe", ["CLASSE"])]).length, 1);
  assert.equal(branchErrors([g("poo-1", "feat/abstraction")]).length, 1);
});
