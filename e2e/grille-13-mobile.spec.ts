import { expect, test } from "@playwright/test";
import { allGrids, open } from "./helpers";

// #182 Une grille de 13 colonnes (le maximum des grilles denses) tient sur un téléphone de 360 px, clavier affiché
test.use({ viewport: { width: 360, height: 740 } });

test("13 colonnes sur 360 px : la grille et le clavier tiennent sans défilement horizontal", async ({ page }) => {
  const g = allGrids().find((x) => x.width === 13)!;
  expect(g, "une grille de 13 colonnes").toBeTruthy();
  await open(page, g);
  await expect(page.locator(".keyboard")).toBeVisible();
  const grid = (await page.locator(".grid").boundingBox())!;
  expect(grid.x).toBeGreaterThanOrEqual(0);
  expect(grid.x + grid.width).toBeLessThanOrEqual(360);
  const cell = (await page.locator(".cell").first().boundingBox())!;
  expect(cell.width).toBeGreaterThanOrEqual(20); // encore lisible et touchable avec le zoom de la grille
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(360);
});
