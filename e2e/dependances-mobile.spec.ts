import { expect, test } from "@playwright/test";
import { climb, giftCell, plan } from "./dependances-helpers";
import { solveWord } from "./helpers";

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
