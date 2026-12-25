import { expect, test } from "@playwright/test";
import { cell, loadGrid, open, ordered, typeWord } from "./helpers";

// #512 Après un commit, le jeu ne saute plus au mot suivant : le joueur choisit sa cascade.
const g = loadGrid("git", 1);

test("après un commit, la sélection reste sur le mot validé ; un toucher sur un croisement choisit l'autre mot", async ({ page }) => {
  await open(page, g);
  const first = ordered(g)[0];
  const cellsOf = (w: typeof first) => [...w.answer].map((_, i) => [w.row + (w.dir === "down" ? i : 0), w.col + (w.dir === "across" ? i : 0)]);
  await typeWord(page, g, first);
  await page.keyboard.press("Enter");
  await expect(page.locator(".clue-list li.done")).toHaveCount(1);
  await expect(page.locator(".cell.in-word")).toHaveCount(first.answer.length);
  for (const [r, c] of cellsOf(first)) await expect(cell(page, r, c)).toHaveClass(/in-word/);

  // Le croisement avec un mot à trouver : un seul toucher suffit
  const keys = new Set(cellsOf(first).map(String));
  const other = g.words.find((w) => w !== first && cellsOf(w).some((p) => keys.has(String(p))))!;
  const [r, c] = cellsOf(other).find((p) => keys.has(String(p)))!;
  await cell(page, r, c).click();
  for (const [r2, c2] of cellsOf(other)) await expect(cell(page, r2, c2)).toHaveClass(/in-word/);
});
