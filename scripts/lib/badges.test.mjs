import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, writeFileSync, mkdtempSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

const dir = mkdtempSync(join(tmpdir(), "badges-"));
const ts = (await import("typescript")).default;
writeFileSync(join(dir, "badgecore.mjs"), ts.transpileModule(readFileSync("src/badgecore.ts", "utf8"), { compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 } }).outputText);
const b = await import(join(dir, "badgecore.mjs"));

test("aucun niveau mergé : aucun badge, le prochain est Contributeur·rice", () => {
  assert.deepEqual(b.earnedTiers([5, 5, 5]), []);
  assert.deepEqual(b.nextBadge([5, 5, 5]), { tier: 0, left: 5 });
});

test("un niveau mergé : Contributeur·rice ; deux : Reviewer ; trois : Owner", () => {
  assert.deepEqual(b.earnedTiers([0, 5, 5]), [0]);
  assert.deepEqual(b.earnedTiers([0, 0, 5]), [0, 1]);
  assert.deepEqual(b.earnedTiers([0, 0, 0]), [0, 1, 2]);
});

test("l'ordre des niveaux ne compte pas : n'importe quels deux niveaux donnent Reviewer", () => {
  assert.deepEqual(b.earnedTiers([0, 5, 0]), [0, 1]);
});

test("« encore K grilles » : les niveaux les plus avancés d'abord", () => {
  // POO niveau 2 : 3/5 jouées → Contributeur·rice dans 2 grilles
  assert.deepEqual(b.nextBadge([0, 2, 5]), { tier: 1, left: 2 });
  assert.deepEqual(b.nextBadge([2, 3, 5]), { tier: 0, left: 2 });
  assert.deepEqual(b.nextBadge([0, 0, 4]), { tier: 2, left: 4 });
});

test("tout gagné : plus de prochain badge", () => {
  assert.equal(b.nextBadge([0, 0, 0]), null);
});

test("branche sans grille : rien", () => {
  assert.deepEqual(b.earnedTiers([]), []);
  assert.equal(b.nextBadge([]), null);
});

test("une branche à un niveau : Owner dès qu'il est mergé", () => {
  assert.deepEqual(b.earnedTiers([0]), [0, 1, 2]);
});

test("clé d'un badge", () => {
  assert.equal(b.badgeKey("poo", 1), "poo:reviewer");
});
