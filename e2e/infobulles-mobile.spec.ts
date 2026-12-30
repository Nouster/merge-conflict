import { expect, test } from "@playwright/test";
import { loadGrid, open } from "./helpers";

// #310 Infobulles de la barre du haut (téléphone)
test("#310 un tap ouvre, le même tap ou ailleurs ferme, sans défilement horizontal", async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 740 });
  await open(page, loadGrid("poo", 1));
  const tip = page.locator(".hud-tip");
  const err = page.locator(".hc-err");
  const box = (await err.boundingBox())!;
  expect(box.height).toBeGreaterThanOrEqual(30);
  await err.tap();
  await expect(tip).toBeVisible();
  const t = (await tip.boundingBox())!;
  expect(t.x).toBeGreaterThanOrEqual(0);
  expect(t.x + t.width).toBeLessThanOrEqual(360);
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
  await err.tap();
  await expect(tip).toBeHidden();
  await page.locator(".hc-tok").tap();
  await expect(tip).toContainText("Pour en gagner");
  await page.locator(".hc-score").tap();
  await expect(tip).toContainText("Tes points.");
  await page.touchscreen.tap(8, 700);
  await expect(tip).toBeHidden();
});

// Les textes des infobulles reviennent à la ligne : rien ne dépasse de la bulle
test("le texte de chaque infobulle tient dans la bulle", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await open(page, loadGrid("poo", 1));
  const tip = page.locator(".hud-tip");
  for (const chip of [".hc-score", ".combo", ".hc-tok", ".hc-err"]) {
    await page.locator(`.hud ${chip}`).tap();
    await expect(tip).toBeVisible();
    expect(await tip.evaluate((el) => el.scrollWidth - el.clientWidth), chip).toBeLessThanOrEqual(0);
  }
});
