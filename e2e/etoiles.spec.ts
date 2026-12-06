import { expect, test } from "@playwright/test";
import { guessMystery, loadGrid, open, ordered, selectWord, solveWord } from "./helpers";

// #68 Chaque étoile affiche sa condition dans la fenêtre de fin, et les règles les annoncent
const g = loadGrid("poo", 1);

test("trois étoiles : les trois conditions cochées", async ({ page }) => {
  await open(page, g);
  await expect(page.locator(".stars-rules")).toContainText("2 erreurs au plus");
  await guessMystery(page, g.mystery.answer);
  for (const w of ordered(g)) await solveWord(page, g, w);
  const end = page.locator("dialog.end");
  await expect(end.locator(".stars")).toHaveText("★★★");
  await expect(end.locator(".recap .star-ok")).toHaveCount(3);
  await expect(end.locator(".recap")).toContainText("tu en as fait 0");
});

test("trois commits faux : l'étoile des erreurs est barrée avec le nombre d'erreurs", async ({ page }) => {
  await open(page, g);
  await guessMystery(page, g.mystery.answer);
  const [first, ...rest] = ordered(g);
  for (const wrong of ["Q", "W", "X"]) {
    await selectWord(page, g, first);
    await page.keyboard.type(wrong.repeat(first.answer.length));
    await page.keyboard.press("Enter");
  }
  await solveWord(page, g, first);
  for (const w of rest) await solveWord(page, g, w);
  const end = page.locator("dialog.end");
  await expect(end.locator(".stars")).toHaveText("★★☆");
  const ko = end.locator(".recap .star-ko");
  await expect(ko).toHaveCount(1);
  await expect(ko).toContainText("tu en as fait 3");
});

test("merge final trouvé après la grille : l'étoile du merge final est barrée", async ({ page }) => {
  await open(page, g);
  for (const w of ordered(g)) await solveWord(page, g, w);
  await guessMystery(page, g.mystery.answer);
  const ko = page.locator("dialog.end .recap .star-ko");
  await expect(ko).toHaveCount(1);
  await expect(ko).toContainText("(trouvé après)");
});
