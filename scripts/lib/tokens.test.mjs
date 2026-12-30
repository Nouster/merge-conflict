import { test } from "node:test";
import assert from "node:assert/strict";
import { GOAL, TOKEN_CAP, TOKEN_POINTS, gemLevel, openingTokens, roadToToken, seriesStep, tokenRoom } from "../../src/tokencore.ts";
import { parseDefis, takeBonus } from "../../src/defiscore.ts";
import { SCORE, SERIES_WORDS } from "../../src/scorecore.ts";
import { readFileSync } from "node:fs";

// config.ts dépend de Vite : on lit ses valeurs dans le source
const config = readFileSync(new URL("../../src/config.ts", import.meta.url), "utf8") + readFileSync(new URL("../../src/scorecore.ts", import.meta.url), "utf8"); // le barème vit dans scorecore.ts

// #277 Économie des jetons
test("jetons de départ par niveau : 3, 2, 1", () => {
  assert.deepEqual([...config.matchAll(/\{ level: \d, name: "Niveau \d", check: "\w+", tokens: (\d)/g)].map((m) => Number(m[1])), [3, 2, 1]);
});

/** Joue `n` mots justes de suite et note les récompenses : { 5: "token", 12: "points" }. */
const play = (n, s = { run: 0, paid: false, given: false }, tokens = 2) => {
  const got = {};
  for (let streak = GOAL; streak <= n; streak++) {
    s = seriesStep(s, tokens);
    if (s.reward) got[streak] = s.reward;
    if (s.reward === "token") tokens++;
  }
  return { got, s, tokens };
};

test("#671 le ◆ tombe au 5e mot d'affilée, puis +100 au 12e, 16e, 20e", () => {
  assert.equal(GOAL, 5);
  assert.deepEqual(play(21).got, { 5: "token", 12: "points", 16: "points", 20: "points" });
});

test("#671 un seul ◆ par grille : une nouvelle série rapporte +100 au 8e, 12e", () => {
  for (const lost of [5, 6, 8, 11]) {
    const { given } = play(lost).s;
    assert.deepEqual(play(12, { run: 0, paid: false, given }).got, { 8: "points", 12: "points" }, `série perdue au mot ${lost}`);
  }
});

test("plafond de 5 en main : le ◆ en trop devient 100 points", () => {
  assert.equal(TOKEN_CAP, 5);
  assert.equal(play(5, undefined, 4).got[5], "token"); // 4 → 5, pile le plafond
  assert.deepEqual(play(12, undefined, 5).got, { 5: "full", 12: "points" });
  assert.equal(TOKEN_POINTS, 100, "#633 1 ◆ = 100 points partout");
  assert.equal(TOKEN_POINTS, SCORE.tokenLeft);
});

test("#671 score maximal inchangé : autant de récompenses qu'avant sur une partie sans erreur", () => {
  for (const words of [14, 16, 18, 32, 33]) {
    const before = Math.floor((words - GOAL + 1) / SERIES_WORDS); // 8e, 12e, 16e…
    for (const tokens of [1, 2, 3, 5]) assert.equal(Object.keys(play(words, undefined, tokens).got).length, before, `${words} mots, ${tokens} ◆`);
  }
});

test("#671 partie reprise d'avant la nouvelle règle : le ◆ tombe au mot suivant, sans doublon", () => {
  const s = seriesStep({ run: 3, paid: false, given: false }, 2); // 7 mots d'affilée, l'ancien ◆ au 8e
  assert.deepEqual(s, { run: 0, paid: false, given: true, reward: "token" });
});

test("#671 jauge : le losange suivant suit la série, sauf ◆ déjà tombé ou main pleine", () => {
  assert.deepEqual([0, 3, 5, 9].map((n) => roadToToken(n, false, 2)), [0, 3, 5, 5]);
  assert.equal(roadToToken(3, true, 2), null);
  assert.equal(roadToToken(3, false, 5), null);
  assert.deepEqual([0, 1, 2, 3, 4, 5].map((n) => Number(gemLevel(n).toFixed(2))), [0, 0.26, 0.42, 0.58, 0.74, 1]);
});

test("#497 début de grille : les jetons des fiches testées sont plafonnés, l'excédent n'est plus changé en points", () => {
  assert.deepEqual(openingTokens(3, 0), { tokens: 3, overflow: 0 });
  assert.deepEqual(openingTokens(3, 2), { tokens: 5, overflow: 0 });
  assert.deepEqual(openingTokens(3, 4), { tokens: 5, overflow: 2 });
  assert.deepEqual([5, 4, 3, 1, 0, 7].map(tokenRoom), [0, 1, 2, 4, 5, 0]);
});

test("#497 réserve de ◆ : la grille ne prend que ce qui tient en main, le reste attend la grille suivante", () => {
  // exemple validé : niveau 1 (3 ◆ de départ), 8 ◆ en réserve → la grille en prend 2, il en reste 6
  const s = parseDefis({ cards: {}, bonus: 8 });
  const t = takeBonus(s, tokenRoom(3));
  assert.equal(t.bonus, 2);
  assert.equal(t.state.bonus, 6);
  assert.equal(takeBonus(t.state, tokenRoom(3)).state.bonus, 4, "chaque grille de niveau 1 en reprend 2");
  assert.equal(takeBonus(s, 0).bonus, 0, "main pleine : rien n'est pris");
  assert.equal(takeBonus(s, 0).state, s);
  assert.equal(takeBonus(s).bonus, 8, "sans limite : tout");
});

test("#633 bonus de fin : 100 points par jeton gardé", () => {
  assert.match(config, /tokenLeft: 100/);
});

test("#671 prix des aides : lettre et linter 1 ◆, mot 2 ◆", () => {
  assert.match(config, /TOKEN_COST = \{ letter: 1, lint: 1, word: 2 \}/);
});
