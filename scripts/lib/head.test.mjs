import { test } from "node:test";
import assert from "node:assert/strict";
import { branchHead, headLabel, parseByTheme, posKey, resolveHead } from "../../src/headcore.ts";

// #319 HEAD suit la dernière grille jouée
const grids = [
  { id: "git-1", theme: "git", level: 1 },
  { id: "git-2", theme: "git", level: 2 },
  { id: "poo-1", theme: "poo", level: 1, grid: 1 },
  { id: "poo-1b", theme: "poo", level: 1, grid: 2 },
];
const all = () => true;
const next = { theme: "git", level: 2, grid: 1 };

test("sans sauvegarde de HEAD : repli sur la prochaine grille (anciennes sauvegardes)", () => {
  assert.deepEqual(resolveHead(null, grids, next, all), { pos: next, fromHistory: false });
  assert.deepEqual(resolveHead("inconnue", grids, next, all), { pos: next, fromHistory: false });
});
test("HEAD suit la dernière grille jouée, même terminée, sur n'importe quelle branche", () => {
  assert.deepEqual(resolveHead("poo-1b", grids, next, all), { pos: { theme: "poo", level: 1, grid: 2 }, fromHistory: true });
  assert.equal(posKey(resolveHead("git-1", grids, next, all).pos), "git:1:1");
});
test("niveau verrouillé : repli sur la prochaine grille", () => {
  assert.equal(resolveHead("git-2", grids, next, (t, l) => l < 2).fromHistory, false);
});
test("changer de branche : sa dernière grille jouée, sinon sa grille 1", () => {
  assert.equal(posKey(branchHead("poo", { poo: "poo-1b" }, grids, all).pos), "poo:1:2");
  const none = branchHead("poo", {}, grids, all);
  assert.equal(posKey(none.pos), "poo:1:1");
  assert.equal(none.fromHistory, false);
  assert.equal(branchHead("poo", { poo: "git-1" }, grids, all).fromHistory, false); // grille d'une autre branche ignorée
  assert.equal(branchHead("vide", {}, grids, all).pos, null);
});
test("pastille : Jouer, Reprendre, Rejouer", () => {
  assert.equal(headLabel(false, false), "Jouer");
  assert.equal(headLabel(false, true), "Reprendre");
  assert.equal(headLabel(true, true), "Rejouer");
  assert.equal(headLabel(true, false), "Rejouer");
});
test("la sauvegarde par branche abîmée est ignorée", () => {
  assert.deepEqual(parseByTheme(null), {});
  assert.deepEqual(parseByTheme([1]), {});
  assert.deepEqual(parseByTheme({ git: "git-1", poo: 3 }), { git: "git-1" });
});
