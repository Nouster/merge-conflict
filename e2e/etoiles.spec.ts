import { expect, test } from "@playwright/test";
import { guessMystery, loadGrid, open, ordered, selectWord, solveWord } from "./helpers";

// #68 Chaque étoile affiche sa condition dans la fenêtre de fin, et les règles les annoncent (#145 : un job de CI par condition)
const g = loadGrid("poo", 1);

test("trois checks : les trois jobs passent", async ({ page }) => {
  await open(page, g);
  await expect(page.locator(".stars-rules")).toContainText("2 erreurs au plus");
  await guessMystery(page, g.mystery.answer);
  for (const w of ordered(g)) await solveWord(page, g, w);
  const end = page.locator("dialog.end");
  await expect(end).toBeVisible(); // #481 après la cascade du dernier mot
  await expect(end.locator(".ci-pill")).toHaveText("3/3 checks");
  await expect(end.locator(".ci-job.ok")).toHaveCount(3);
  await expect(end.locator('.ci-job[data-job="max-2-erreurs"]')).toContainText("tu en as fait 0");
});

test("trois commits faux : le job des erreurs échoue avec le nombre d'erreurs", async ({ page }) => {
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
  await expect(end).toBeVisible(); // #481 après la cascade du dernier mot
  await expect(end.locator(".ci-pill")).toHaveText("2/3 checks");
  const ko = end.locator(".ci-job.ko");
  await expect(ko).toHaveCount(1);
  await expect(ko).toContainText("tu en as fait 3");
});

test("merge final trouvé après la grille : le job merge-anticipe échoue", async ({ page }) => {
  await open(page, g);
  for (const w of ordered(g)) await solveWord(page, g, w);
  await guessMystery(page, g.mystery.answer);
  const ko = page.locator("dialog.end .ci-job.ko");
  await expect(ko).toHaveCount(1);
  await expect(ko).toHaveAttribute("data-job", "merge-anticipe");
  await expect(ko).toContainText("trouvé après la fin de la grille");
});
