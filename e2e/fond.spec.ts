import { expect, test } from "@playwright/test";
import { checkTintedGrid } from "./fond-helpers";
import { loadGrid, open, ordered, solveWord } from "./helpers";

test("la grille est teintée et une zone s'allume au mot trouvé", async ({ page }) => {
  await checkTintedGrid(page);
  await expect(page.locator(".cz.flash")).toHaveCount(1);
});

test("animations réduites : la zone s'allume sans éclat", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  const g = loadGrid("sql", 1);
  await open(page, g);
  await solveWord(page, g, ordered(g)[0]);
  await expect(page.locator(".cz.on")).toHaveCount(1);
  await expect(page.locator(".cz.flash")).toHaveCount(0);
});
