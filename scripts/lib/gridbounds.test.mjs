import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import { GRID_VERSION, SCORE, linkPoints, linksOf, maxScore, minDuration } from "../../src/scorecore.ts";
import { gridsSql, pendingRows } from "../grids-sql.mjs";
import { placedWords } from "./cascade.mjs";

// #351 #347 Bornes envoyées au serveur (table grids) : plausibles pour toutes les grilles, et fichier SQL à jour
const dir = new URL("../../src/grids/", import.meta.url);
const grids = readdirSync(dir).filter((f) => f.endsWith(".json")).map((f) => JSON.parse(readFileSync(new URL(f, dir), "utf8")));

test("le score maximal dépasse toujours une partie parfaite, la durée minimale reste humaine", () => {
  assert.ok(grids.length > 100);
  for (const g of grids) {
    // partie parfaite : tous les mots au palier ×3, cascades (#481), merge final à vide, 5 jetons gardés
    const placed = placedWords(g);
    const cascades = placed.reduce((n, w, i) => n + linkPoints(linksOf(w, placed, (o) => placed.indexOf(o) < i).length), 0);
    const perfect = cascades + g.words.reduce((n, w) => n + Math.round((SCORE.wordBase + SCORE.perLetter * w.answer.length) * 3), 0) + SCORE.mysteryBase + SCORE.mysteryEarlyMax + 5 * SCORE.tokenLeft;
    assert.ok(maxScore(g) > perfect, `${g.id} : max_score ${maxScore(g)} ≤ partie parfaite ${perfect}`);
    const min = minDuration(g);
    assert.ok(min >= 10_000 && min <= 60_000, `${g.id} : durée minimale ${min} ms hors de l'intervalle humain`);
  }
});

test("une grille plus grande demande plus de temps et plus de points", () => {
  const w = (answer, row) => ({ answer, row, col: 0, dir: "across" });
  assert.ok(minDuration({ words: [w("ABCDEFGH", 0), w("ABCDEFGH", 2)] }) > minDuration({ words: [w("ABCDEFGH", 0)] }));
  assert.ok(maxScore({ words: [w("ABCDEFGH", 0), w("ABCDEFGH", 2)] }) > maxScore({ words: [w("ABCDEFGH", 0)] }));
  assert.equal(minDuration({ words: [w("ABC", 0), { answer: "AXY", row: 0, col: 0, dir: "down" }] }), 5000 + 150 * 5, "case commune comptée une fois");
});

test("supabase/grids.sql correspond à src/grids (npm run grids:sql)", () => {
  assert.equal(readFileSync(new URL("../../supabase/grids.sql", import.meta.url), "utf8"), gridsSql());
  assert.equal(GRID_VERSION, 1);
});

// #452 Sans migration, une nouvelle grille n'arriverait jamais dans les bases Supabase.
test("chaque grille de src/grids est dans une migration « _grids » (npm run grids:sql)", () => {
  assert.deepEqual(pendingRows(), []);
});
