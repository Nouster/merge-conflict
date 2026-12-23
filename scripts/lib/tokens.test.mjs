import { test } from "node:test";
import assert from "node:assert/strict";
import { TOKEN_CAP, TOKEN_POINTS, comboReward, lintPrice, openingTokens } from "../../src/tokencore.ts";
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
  assert.equal(comboReward(5, false), "full"); // plein : +100
  assert.equal(TOKEN_POINTS, 100);
});

test("début de grille : les jetons des fiches testées sont plafonnés, l'excédent donne 100 points chacun", () => {
  assert.deepEqual(openingTokens(3, 0), { tokens: 3, overflow: 0, points: 0 });
  assert.deepEqual(openingTokens(3, 2), { tokens: 5, overflow: 0, points: 0 });
  assert.deepEqual(openingTokens(3, 4), { tokens: 5, overflow: 2, points: 200 });
  assert.deepEqual(openingTokens(1, 9), { tokens: 5, overflow: 5, points: 500 });
});

test("bonus de fin inchangé : 100 points par jeton gardé", () => {
  assert.match(config, /tokenLeft: 100/);
});

test("#443 linter : un jeton, ou 100 points quand il n'en reste plus", () => {
  assert.deepEqual(lintPrice(3), { tokens: 1, points: 0 });
  assert.deepEqual(lintPrice(1), { tokens: 1, points: 0 });
  assert.deepEqual(lintPrice(0), { tokens: 0, points: 100 });
  assert.deepEqual(lintPrice(0, true), { tokens: 1, points: 0 }); // Hotfix : jetons seulement
});
