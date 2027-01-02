import { expect, test } from "@playwright/test";
import { maxima, playBest, spaced } from "./score-max-helpers";

test("#826 à 360 px : « sur … points » sous le score, à gauche, sans défilement horizontal", async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 740 });
  const { g, end } = await playBest(page, 1);
  const label = end.locator(".end-score .pts > span");
  await expect(label).toHaveText(`sur ${spaced(maxima[g.id])} points`);
  const left = (await end.locator(".end-score").boundingBox())!.x;
  expect(Math.abs((await end.locator(".end-score .pts").boundingBox())!.x - left)).toBeLessThan(2);
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(360);
});
