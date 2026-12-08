import { expect, test } from "@playwright/test";
import { loadGrid, open, ordered, solveWord } from "./helpers";

// #221 Sur téléphone : le toast « Nouvelle piste » tient en haut de l'écran, sans gêner le clavier ni la grille

const poo1 = loadGrid("poo", 1);

test("toast en haut, dans l'écran, une seule fois ; on joue dessous", async ({ page }) => {
  await open(page, poo1);
  const toast = page.locator(".track-toast");
  await expect(toast).toHaveText("♪ Nouvelle piste : feature/poo");
  const box = (await toast.boundingBox())!;
  const vp = page.viewportSize()!;
  expect(box.y).toBeGreaterThanOrEqual(0);
  expect(box.y + box.height).toBeLessThan(vp.height / 4);
  expect(box.x).toBeGreaterThanOrEqual(0);
  expect(box.x + box.width).toBeLessThanOrEqual(vp.width);
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth)).toBe(true);
  await solveWord(page, poo1, ordered(poo1)[0]);
  await expect(toast).toHaveCount(0, { timeout: 5000 });
  await page.reload();
  await expect(page.locator(".grid")).toBeVisible();
  await page.waitForTimeout(400);
  await expect(toast).toHaveCount(0);
});
