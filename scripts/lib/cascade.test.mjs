import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import { SCORE, cascadePoints, linkPoints, linkShares, linksOf, maxScore } from "../../src/scorecore.ts";
import { placedWords } from "./cascade.mjs";

// #481 Cascade : un mot qui croise des mots déjà trouvés rapporte un bonus
const dir = new URL("../../src/grids/", import.meta.url);
const load = (id) => JSON.parse(readFileSync(new URL(`${id}.json`, dir), "utf8"));
const count = (id, answer, solved) => {
  const words = placedWords(load(id));
  return linksOf(words.find((w) => w.answer === answer), words, (w) => solved.includes(w.answer)).length;
};

test("#497 #633 barème : 10, 30, 60, 100, 150, 210, puis plafonné", () => {
  assert.deepEqual([0, 1, 2, 3, 4, 5, 6, 7].map(linkPoints), [0, 10, 30, 60, 100, 150, 210, 210]);
});

test("#497 la cascade est multipliée par le combo du mot", () => {
  assert.deepEqual(SCORE.combo.slice(1).map((m) => cascadePoints(3, m)), [60, 90, 120, 150, 180]);
  assert.equal(cascadePoints(6, 3), 630);
  assert.equal(cascadePoints(0, 3), 0);
});

test("les parts des explosions font exactement le bonus, au combo près : 10 de plus à chaque explosion", () => {
  assert.deepEqual(linkShares(0), []);
  assert.deepEqual(linkShares(6), [10, 20, 30, 40, 50, 60]);
  assert.deepEqual(linkShares(3, 1.5), [15, 30, 45]);
  for (const m of SCORE.combo) for (let n = 0; n < 9; n++) assert.equal(linkShares(n, m).reduce((a, b) => a + b, 0), cascadePoints(n, m));
});

test("une liaison par case partagée avec un mot déjà trouvé", () => {
  assert.equal(count("git-1", "REMOVE", []), 0);
  assert.equal(count("git-1", "REMOVE", ["REVERT"]), 1);
  assert.equal(count("git-1", "REMOVE", ["REVERT", "VERSIONING", "OPTION"]), 3);
  assert.equal(count("git-1", "REMOVE", ["STAR", "EDIT", "REMOVE"]), 0, "ni un mot qui ne le croise pas, ni lui-même");
  assert.equal(count("sql-2-5", "GREATEST", ["STRINGAGG", "SUBTOTAL", "TUPLE", "REVERSE", "REGEXP", "ANTI"]), 6);
});

test("aucune grille ne dépasse 6 liaisons, le dernier palier du barème", () => {
  for (const f of readdirSync(dir).filter((f) => f.endsWith(".json"))) {
    const words = placedWords(load(f.slice(0, -5)));
    for (const w of words) assert.ok(linksOf(w, words, () => true).length < SCORE.links.length, `${f} : ${w.answer}`);
  }
});

test("le score maximal compte les croisements", () => {
  const w = (answer, row, col, dir) => ({ answer, row, col, dir });
  const apart = maxScore({ level: 1, words: [w("ABC", 0, 0, "across"), w("DEF", 2, 0, "across")] });
  const crossed = maxScore({ level: 1, words: [w("ABC", 0, 0, "across"), w("AEF", 0, 0, "down")] });
  assert.equal(crossed - apart, 2 * 30, "une liaison à ×3 pour chacun des deux mots");
});
