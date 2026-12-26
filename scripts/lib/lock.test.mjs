import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import { crossings, lockErrors, lockSizes, pickLock } from "../../src/lockcore.ts";
import { maxScore } from "../../src/scorecore.ts";

// #601 Mot verrouillé : les règles de choix (docs/mot-verrouille.md, partie 3)
const dir = new URL("../../src/grids/", import.meta.url);
const grids = readdirSync(dir).filter((f) => f.endsWith(".json")).map((f) => JSON.parse(readFileSync(new URL(f, dir), "utf8")));
const word = (answer, row, col, way) => ({ answer, row, col, dir: way });
/** Un mot horizontal croisé par `n` mots verticaux. */
const comb = (n, extra = {}) => ({ level: 1, grid: 3, words: [word("ABCDEFGHI".slice(0, 2 * n - 1), 0, 0, "across"), ...Array.from({ length: n }, (_, i) => word(`${"ABCDEFGHI"[2 * i]}XY`, 0, 2 * i, "down"))], ...extra });

test("toutes les grilles : un mot verrouillé dans les grilles 3, 4 et 5 du niveau 1, et nulle part ailleurs", () => {
  for (const g of grids) {
    assert.deepEqual(lockErrors(g), [], g.id);
    assert.equal(Boolean(g.lock), g.level === 1 && (g.grid ?? 1) >= 3, g.id);
    if (!g.lock) continue;
    const cross = crossings(g.words);
    assert.deepEqual([...g.lock.keys].sort(), [...cross[g.lock.word]].sort(), g.id);
    assert.ok(lockSizes(g).includes(g.lock.keys.length), g.id);
    for (const i of [g.lock.word, ...g.lock.keys]) assert.ok(cross[i].length < 4, g.id);
  }
});

test("le mot verrouillé ne change pas le score maximal", () => {
  for (const g of grids.filter((x) => x.lock)) assert.equal(maxScore(g), maxScore({ ...g, lock: undefined }));
});

test("grille 5 : 3 mots clés si la grille le permet, sinon 2 ; à égalité, le mot le plus long", () => {
  assert.equal(pickLock(comb(3, { grid: 5 })).keys.length, 3);
  assert.equal(pickLock(comb(2, { grid: 5 })).keys.length, 2);
  assert.equal(pickLock(comb(3)), undefined, "grille 3 : exactement 2");
  const two = { level: 1, grid: 4, words: [...comb(2).words, word("ABCDE", 9, 0, "across"), word("AZ", 9, 0, "down"), word("EZ", 9, 4, "down")] };
  assert.equal(pickLock(two).word, 3);
});

test("une grille fautive est refusée", () => {
  const bad = (g, about) => assert.match(lockErrors(g).join("\n"), about);
  bad(comb(2), /manquant/);
  bad(comb(4), /aucun mot ne peut être verrouillé/);
  bad(comb(2, { lock: { word: 0, keys: [1] } }), /tous les mots qui le croisent/);
  bad(comb(2, { lock: { word: 1, keys: [0] } }), /1 mot\(s\) clé\(s\)/);
  const free = [word("ABC", 9, 0, "across"), word("AZ", 9, 0, "down"), word("CZ", 9, 2, "down")]; // un autre mot convient
  bad({ ...comb(4), words: [...comb(4).words, ...free], lock: { word: 0, keys: [1, 2, 3, 4] } }, /croisé par 4 mots, il doit rester libre/);
  bad(comb(2, { level: 2, lock: { word: 0, keys: [1, 2] } }), /interdit/);
  bad(comb(2, { grid: undefined, lock: { word: 0, keys: [1, 2] } }), /interdit/);
  assert.deepEqual(lockErrors(comb(2, { lock: { word: 0, keys: [2, 1] } })), []);
});

test("un mot croisé par 4 mots n'est jamais un mot clé", () => {
  // Le mot du bas ne croise que 2 mots, mais l'un d'eux en croise 4
  const g = { level: 1, grid: 3, words: [word("ABCDEFG", 0, 0, "down"), word("AX", 0, 0, "across"), word("CX", 2, 0, "across"), word("EX", 4, 0, "across"), word("GXH", 6, 0, "across"), word("HI", 6, 2, "down")], lock: { word: 4, keys: [0, 5] } };
  assert.match(lockErrors(g).join("\n"), /mot clé ABCDEFG : croisé par 4 mots/);
  assert.equal(pickLock(g), undefined);
});
