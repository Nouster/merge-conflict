import { expect, test } from "@playwright/test";
import { seed } from "./defis-helpers";

// #257 Titres animés sur téléphone : le calque couvre exactement le h2 (pas de saut de mise en page), un tap termine l'animation
test.use({ viewport: { width: 360, height: 740 } });

test("360 px : le calque du titre se superpose au h2, la hauteur ne bouge pas, un tap termine", async ({ page }) => {
  await seed(page, { git: ["REVERT"] });
  await page.goto("./#/notions");
  await page.locator('button.notion[data-mot="REVERT"]').click();
  const fx = page.locator(".tt-fx");
  await expect(fx).toBeVisible();
  const h2 = page.locator(".fiche-panel h2");
  const box = async () => (await h2.boundingBox())!;
  const before = await box();
  const f = (await fx.boundingBox())!;
  expect(Math.abs(f.x - before.x)).toBeLessThan(2);
  expect(Math.abs(f.y - before.y)).toBeLessThan(2);
  await expect(fx).toHaveCount(0, { timeout: 4000 });
  expect(Math.abs((await box()).height - before.height)).toBeLessThan(1);
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  // tap : version courte puis fin immédiate
  await page.keyboard.press("Escape");
  await page.locator('button.notion[data-mot="REVERT"]').tap();
  await page.locator(".fiche-panel").tap({ position: { x: 20, y: 400 } });
  await expect(page.locator(".tt-fx")).toHaveCount(0);
});
