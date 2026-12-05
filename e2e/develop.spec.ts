import { expect, test } from "@playwright/test";
import { guessMystery, loadGrid, open, ordered, solveWord } from "./helpers";

// Site de test (build develop) : bandeau visible et progression séparée de la production.
test("site develop : bandeau, titre et progression à part", async ({ page }) => {
  await page.goto("./");
  await expect(page.locator(".envbar")).toContainText("Environnement de test · develop");
  await expect(page.locator(".envbar code")).toHaveText("e2e0000");
  await expect(page.locator(".envtag")).toBeVisible();
  await expect(page).toHaveTitle(/^\[develop\]/);

  const g = loadGrid("poo", 1);
  await open(page, g);
  await guessMystery(page, g.mystery.answer);
  for (const w of ordered(g)) await solveWord(page, g, w);
  await expect(page.locator("dialog.end")).toContainText("Branch merged");
  const keys = await page.evaluate(() => Object.keys(localStorage));
  expect(keys).toEqual(["merge-conflict:develop:progress:v1"]);
});

test("site develop : le lien mène à la production", async ({ page }) => {
  await page.goto("./");
  await expect(page.locator(".envbar a")).toHaveAttribute("href", "../");
});
