import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import { GRID_VERSION, SCORE, SERIES_WORDS, cascadePoints, linksOf, maxScore, maxWordGain, minDuration, wordBase } from "../../src/scorecore.ts";
import { TOKEN_CAP, TOKEN_POINTS, comboReward } from "../../src/tokencore.ts";
import { gridsSql, pendingRows } from "../grids-sql.mjs";
import { placedWords } from "./cascade.mjs";

// #351 #347 Bornes envoyées au serveur (table grids) : plausibles pour toutes les grilles, et fichier SQL à jour
const dir = new URL("../../src/grids/", import.meta.url);
const grids = readdirSync(dir).filter((f) => f.endsWith(".json")).map((f) => JSON.parse(readFileSync(new URL(f, dir), "utf8")));

test("le score maximal dépasse toujours une partie parfaite, la durée minimale reste humaine", () => {
  assert.ok(grids.length > 100);
  for (const g of grids) {
    // partie parfaite : tous les mots au palier ×3, cascades ×3 (#481 #497), merge final à vide, 5 jetons gardés
    const placed = placedWords(g);
    const cascades = placed.reduce((n, w, i) => n + cascadePoints(linksOf(w, placed, (o) => placed.indexOf(o) < i).length, 3), 0);
    const perfect = cascades + g.words.reduce((n, w) => n + Math.round(wordBase(w.answer.length, g.level) * 3), 0) + SCORE.mysteryBase + SCORE.mysteryEarlyMax + 5 * SCORE.tokenLeft;
    assert.ok(maxScore(g) > perfect, `${g.id} : max_score ${maxScore(g)} ≤ partie parfaite ${perfect}`);
    const min = minDuration(g);
    assert.ok(min >= 10_000 && min <= 60_000, `${g.id} : durée minimale ${min} ms hors de l'intervalle humain`);
  }
});

// #497 Le merge final reste le plus gros gain d'un coup, même trouvé en dernier : vérifié sur chaque mot de chaque grille, même future.
test("aucun mot ne peut rapporter plus que le merge final (2 500 au minimum)", () => {
  let top = { gain: 0, id: "" };
  for (const g of grids)
    g.words.forEach((w, i) => {
      const gain = maxWordGain(g, i);
      assert.ok(gain < SCORE.mysteryBase, `${g.id} : ${w.answer} peut rapporter ${gain} ≥ ${SCORE.mysteryBase}`);
      if (gain > top.gain) top = { gain, id: `${g.id} ${w.answer}` };
    });
  assert.equal(top.gain, 1135, `plus gros mot possible : ${top.id}`);
});

test("#497 #633 un niveau plus dur rapporte plus : 25, 50, 75 + 5 par lettre", () => {
  assert.deepEqual([1, 2, 3].map((l) => wordBase(6, l)), [55, 80, 105]);
});

// #633 Partie parfaite de git-1 rejouée avec les règles du jeu (game.ts) : merge final trouvé sur la grille vide,
// 5 ◆ en main dès le départ et gardés, sans erreur, dans le meilleur ordre trouvé par le modèle de référence (points/v5/modele.mjs, barème b).
test("#633 partie parfaite de git-1 : 13 348 points, comme le modèle de référence", () => {
  const g = grids.find((x) => x.id === "git-1");
  const order = ["TAG", "SSH", "REPO", "LINT", "HOTFIX", "TREE", "SHORT", "OPTION", "INVITE", "VERSIONING", "SESSION", "EDIT", "EPIC", "RESOLVE", "DOTGIT", "FETCH", "REMOVE", "SETTINGS", "GREP", "REOPEN", "SEARCH", "STAR", "SIGNIN", "SECRET", "LABEL", "BLAME", "STATUS", "LOCAL", "SHELL", "REVERT", "MENTION", "CLOSES"];
  assert.equal(order.length, g.words.length);
  const placed = placedWords(g);
  const top = SCORE.combo[SCORE.combo.length - 1];
  const found = new Set();
  let score = SCORE.mysteryBase + SCORE.mysteryEarlyMax, streak = 0, topRun = 0, given = false;
  const tokens = TOKEN_CAP;
  for (const answer of order) {
    const i = g.words.findIndex((w) => w.answer === answer);
    streak++;
    const mult = SCORE.combo[Math.min(streak, SCORE.combo.length - 1)];
    score += Math.round(wordBase(answer.length, g.level) * mult) + cascadePoints(linksOf(placed[i], placed, (o) => found.has(o)).length, mult);
    found.add(placed[i]);
    if (mult >= top && ++topRun >= SERIES_WORDS) {
      topRun = 0;
      assert.notEqual(comboReward(tokens, given), "token", "main pleine : la série rapporte des points");
      given = true;
      score += TOKEN_POINTS;
    }
  }
  score += tokens * SCORE.tokenLeft;
  assert.equal(score, 13348);
});

test("une grille plus grande demande plus de temps et plus de points", () => {
  const w = (answer, row) => ({ answer, row, col: 0, dir: "across" });
  assert.ok(minDuration({ words: [w("ABCDEFGH", 0), w("ABCDEFGH", 2)] }) > minDuration({ words: [w("ABCDEFGH", 0)] }));
  assert.ok(maxScore({ level: 1, words: [w("ABCDEFGH", 0), w("ABCDEFGH", 2)] }) > maxScore({ level: 1, words: [w("ABCDEFGH", 0)] }));
  assert.ok(maxScore({ level: 3, words: [w("ABCDEFGH", 0)] }) > maxScore({ level: 1, words: [w("ABCDEFGH", 0)] }));
  assert.equal(minDuration({ words: [w("ABC", 0), { answer: "AXY", row: 0, col: 0, dir: "down" }] }), 5000 + 150 * 5, "case commune comptée une fois");
});

test("supabase/grids.sql correspond à src/grids (npm run grids:sql)", () => {
  assert.equal(readFileSync(new URL("../../supabase/grids.sql", import.meta.url), "utf8"), gridsSql());
  assert.equal(GRID_VERSION, 3, "#633 barème v5 : nouveau départ des classements");
});

// #452 Sans migration, une nouvelle grille n'arriverait jamais dans les bases Supabase.
test("chaque grille de src/grids est dans une migration « _grids » (npm run grids:sql)", () => {
  assert.deepEqual(pendingRows(), []);
});
