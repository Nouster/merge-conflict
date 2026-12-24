import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import { SCORE, linkPoints, linkShares, linksOf, maxScore } from "../../src/scorecore.ts";
import { placedWords } from "./cascade.mjs";

// #481 Cascade : un mot qui croise des mots déjà trouvés rapporte un bonus
const dir = new URL("../../src/grids/", import.meta.url);
const load = (id) => JSON.parse(readFileSync(new URL(`${id}.json`, dir), "utf8"));
const count = (id, answer, solved) => {
  const words = placedWords(load(id));
  return linksOf(words.find((w) => w.answer === answer), words, (w) => solved.includes(w.answer)).length;
};

test("barème : 10, 25, 50, 100, 200, 300, puis plafonné", () => {
  assert.deepEqual([0, 1, 2, 3, 4, 5, 6, 7].map(linkPoints), [0, 10, 25, 50, 100, 200, 300, 300]);
});

test("les parts des explosions font exactement le bonus", () => {
  assert.deepEqual(linkShares(0), []);
  assert.deepEqual(linkShares(6), [10, 15, 25, 50, 100, 100]);
  for (let n = 0; n < 9; n++) assert.equal(linkShares(n).reduce((a, b) => a + b, 0), linkPoints(n));
});

test("une liaison par case partagée avec un mot déjà trouvé", () => {
  assert.equal(count("git-1", "CLONE", []), 0);
  assert.equal(count("git-1", "CLONE", ["SWITCH"]), 1);
  assert.equal(count("git-1", "CLONE", ["SWITCH", "GITIGNORE", "BRANCHE"]), 3);
  assert.equal(count("git-1", "CLONE", ["DEPOT", "PUSH", "CLONE"]), 0, "ni un mot qui ne le croise pas, ni lui-même");
  assert.equal(count("sql-2-2", "CONCATENATION", ["ROUND", "MIN", "LENGTH", "CAST", "CASE", "TRIM"]), 6);
});

test("aucune grille ne dépasse 6 liaisons, le dernier palier du barème", () => {
  for (const f of readdirSync(dir).filter((f) => f.endsWith(".json"))) {
    const words = placedWords(load(f.slice(0, -5)));
    for (const w of words) assert.ok(linksOf(w, words, () => true).length < SCORE.links.length, `${f} : ${w.answer}`);
  }
});

test("le score maximal compte les croisements", () => {
  const w = (answer, row, col, dir) => ({ answer, row, col, dir });
  const apart = maxScore({ words: [w("ABC", 0, 0, "across"), w("DEF", 2, 0, "across")] });
  const crossed = maxScore({ words: [w("ABC", 0, 0, "across"), w("AEF", 0, 0, "down")] });
  assert.equal(crossed - apart, 20);
});
