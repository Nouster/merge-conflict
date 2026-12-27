import { expect, test } from "@playwright/test";
import { guessMystery, loadGrid, open, ordered, selectWord, solveWord } from "./helpers";

// #68 Chaque étoile affiche sa condition dans la fenêtre de fin, (#145 : un job de CI par condition)
const g = loadGrid("poo", 1);

test("trois checks : les trois jobs passent", async ({ page }) => {
  await open(page, g);
  await guessMystery(page, g.mystery.answer);
  for (const w of ordered(g)) await solveWord(page, g, w);
  const end = page.locator("dialog.end");
  await expect(end).toBeVisible(); // #481 après la cascade du dernier mot
  await expect(end.locator(".end-count")).toHaveText("3/3");
  await expect(end.locator(".end-checks li.ok")).toHaveCount(3);
  await expect(end.locator(".end-checks li").nth(1)).toContainText("0 erreur");
});

test("quatre commits faux sur 32 mots : le job des erreurs échoue avec le nombre d'erreurs", async ({ page }) => {
  await open(page, g);
  await guessMystery(page, g.mystery.answer);
  const [first, ...rest] = ordered(g);
  for (const wrong of ["Q", "W", "X", "V"]) { // #633 au-delà de 20 mots, 3 erreurs passent encore
    await selectWord(page, g, first);
    await page.keyboard.type(wrong.repeat(first.answer.length));
    await page.keyboard.press("Enter");
  }
  await solveWord(page, g, first);
  for (const w of rest) await solveWord(page, g, w);
  const end = page.locator("dialog.end");
  await expect(end).toBeVisible(); // #481 après la cascade du dernier mot
  await expect(end.locator(".end-count")).toHaveText("2/3");
  const ko = end.locator(".end-checks li.ko");
  await expect(ko).toHaveCount(1);
  await expect(ko).toContainText("4 erreurs");
});

test("merge final trouvé après la grille : le job merge-anticipe échoue", async ({ page }) => {
  await open(page, g);
  for (const w of ordered(g)) await solveWord(page, g, w);
  await guessMystery(page, g.mystery.answer);
  const ko = page.locator("dialog.end .end-checks li.ko");
  await expect(ko).toHaveCount(1);
  await expect(ko).toContainText("Merge anticipé");
  await expect(ko).toContainText("après la fin");
});
