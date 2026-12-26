import { expect, test } from "@playwright/test";
import { animations, climb, giftCell, goldWord, plan, spyAnimations } from "./dependances-helpers";
import { open, solveWord } from "./helpers";

// #585 Sur un petit téléphone, la case servie peut être hors de l'écran : une pastille y mène
test.use({ viewport: { width: 360, height: 560 } });

test("360 px : pastille « +1 lettre » hors écran, qui mène au mot, sans défilement horizontal", async ({ page }) => {
  const p = plan(true);
  await climb(page, p);
  await solveWord(page, p.g, p.source);
  const chip = page.locator(".dep-chip");
  await expect(chip).toContainText(`+1 lettre · ${p.target.number}`);
  expect((await chip.boundingBox())!.height).toBeGreaterThanOrEqual(48);
  expect(await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)).toBeLessThanOrEqual(0);
  await chip.click();
  await expect(chip).toHaveCount(0);
  await expect(giftCell(page, p)).toBeInViewport();
});

test("360 px : la case dorée s'enfonce et la puce merge final répond (#638)", async ({ page }) => {
  const p = plan();
  await spyAnimations(page);
  await open(page, p.g);
  await solveWord(page, p.g, goldWord(p.g));
  await expect.poll(() => animations(page)).toContain("gold-cell");
  await expect.poll(() => animations(page)).toContain("gold-target");
  await expect(page.locator("canvas.dep-fx")).toHaveCount(0);
});
