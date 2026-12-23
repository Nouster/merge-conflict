import { expect, test } from "@playwright/test";
import { checkTintedGrid } from "./fond-helpers";

test("fond teinté à 360 px : pas de défilement horizontal, grille sur toute la largeur", async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 740 });
  await checkTintedGrid(page);
  const panel = (await page.locator(".grid-wrap.tinted").boundingBox())!;
  const board = (await page.locator(".board-wrap").boundingBox())!;
  expect(panel.width - board.width).toBeLessThanOrEqual(13);
});
