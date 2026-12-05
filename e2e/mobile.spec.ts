import { expect, test } from "@playwright/test";
import { guessMystery, loadGrid, open, ordered, selectWord, stat } from "./helpers";

// Sur téléphone : on joue uniquement avec le clavier à l'écran.
test("niveau 2 jouable au clavier à l'écran, jusqu'à la fin", async ({ page }) => {
  const g = loadGrid("poo", 2);
  await open(page, g);
  await expect(page.locator(".keyboard")).toBeVisible();

  const tapWord = async (text: string) => {
    for (const ch of text) await page.locator(".key", { hasText: new RegExp(`^${ch}$`) }).tap();
    await page.locator(".key.enter").tap();
  };

  const [first, ...rest] = ordered(g);
  await selectWord(page, g, first);
  await tapWord("X".repeat(first.answer.length));
  expect(await stat(page, "erreurs")).toBe(1);

  await selectWord(page, g, first);
  await tapWord(first.answer);
  for (const w of rest) {
    await selectWord(page, g, w);
    await tapWord(w.answer);
  }
  await guessMystery(page, g.mystery.answer);
  await expect(page.locator("dialog.end")).toBeVisible();

  // La page ne doit pas défiler loin de la grille pendant la partie
  await page.goto("./");
  await open(page, g);
  await selectWord(page, g, rest[rest.length - 1]);
  await page.locator(".key", { hasText: /^A$/ }).tap();
  await expect(page.locator(".grid")).toBeInViewport();
});
