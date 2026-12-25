import { test } from "node:test";
import assert from "node:assert/strict";
import { TOKEN_CAP, TOKEN_POINTS, comboReward, lintPrice, openingTokens, tokenRoom } from "../../src/tokencore.ts";
import { emptyDefis, takeBonus } from "../../src/defiscore.ts";
import { SCORE } from "../../src/scorecore.ts";
import { readFileSync } from "node:fs";

// config.ts dépend de Vite : on lit ses valeurs dans le source
const config = readFileSync(new URL("../../src/config.ts", import.meta.url), "utf8") + readFileSync(new URL("../../src/scorecore.ts", import.meta.url), "utf8"); // le barème vit dans scorecore.ts

// #277 Économie des jetons
test("jetons de départ par niveau : 3, 2, 1", () => {
  assert.deepEqual([...config.matchAll(/\{ level: \d, name: "Niveau \d", check: "\w+", tokens: (\d)/g)].map((m) => Number(m[1])), [3, 2, 1]);
});

test("un jeton de combo par grille, ensuite des points", () => {
  assert.equal(comboReward(3, false), "token");
  assert.equal(comboReward(4, true), "points");
  assert.equal(comboReward(0, true), "points");
});

test("plafond de 5 en main : le jeton de combo en trop devient des points", () => {
  assert.equal(TOKEN_CAP, 5);
  assert.equal(comboReward(4, false), "token"); // 4 → 5, pile le plafond
  assert.equal(comboReward(5, false), "full"); // plein : +200
  assert.equal(TOKEN_POINTS, 200, "#497 1 ◆ = 200 points partout");
  assert.equal(TOKEN_POINTS, SCORE.tokenLeft);
});

test("#497 début de grille : les jetons des fiches testées sont plafonnés, l'excédent n'est plus changé en points", () => {
  assert.deepEqual(openingTokens(3, 0), { tokens: 3, overflow: 0 });
  assert.deepEqual(openingTokens(3, 2), { tokens: 5, overflow: 0 });
  assert.deepEqual(openingTokens(3, 4), { tokens: 5, overflow: 2 });
  assert.deepEqual([5, 4, 3, 1, 0, 7].map(tokenRoom), [0, 1, 2, 4, 5, 0]);
});

test("#497 réserve de ◆ : la grille ne prend que ce qui tient en main, le reste attend la grille suivante", () => {
  // exemple validé : niveau 1 (3 ◆ de départ), 8 ◆ en réserve → la grille en prend 2, il en reste 6
  const s = { ...emptyDefis(), bonus: 8 };
  const t = takeBonus(s, tokenRoom(3));
  assert.equal(t.bonus, 2);
  assert.equal(t.state.bonus, 6);
  assert.equal(takeBonus(t.state, tokenRoom(3)).state.bonus, 4, "chaque grille de niveau 1 en reprend 2");
  assert.equal(takeBonus(s, 0).bonus, 0, "main pleine : rien n'est pris");
  assert.equal(takeBonus(s, 0).state, s);
  assert.equal(takeBonus(s).bonus, 8, "sans limite : tout");
});

test("#497 bonus de fin : 200 points par jeton gardé", () => {
  assert.match(config, /tokenLeft: 200/);
});

test("#443 #497 linter : un jeton, ou 200 × le combo quand il n'en reste plus", () => {
  assert.deepEqual(lintPrice(3), { tokens: 1, points: 0 });
  assert.deepEqual(lintPrice(1, false, 3), { tokens: 1, points: 0 }, "avec un ◆ : 1 ◆ quel que soit le combo");
  assert.deepEqual(lintPrice(0), { tokens: 0, points: 200 });
  assert.deepEqual([1, 1.5, 2, 2.5, 3].map((m) => lintPrice(0, false, m).points), [200, 300, 400, 500, 600]);
  assert.deepEqual(lintPrice(0, true, 3), { tokens: 1, points: 0 }); // Hotfix : jetons seulement
});
