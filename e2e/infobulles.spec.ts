import { expect, test } from "@playwright/test";
import { loadGrid, open } from "./helpers";

// #310 Infobulles de la barre du haut (ordinateur)
const tip = (page: import("@playwright/test").Page) => page.locator(".hud-tip");

test("#310 survol et focus clavier montrent l'infobulle, un clic l'épingle, Échap la ferme", async ({ page }) => {
  await open(page, loadGrid("poo", 1));
  const score = page.locator(".hc-score");
  await expect(score).toHaveAttribute("aria-expanded", "false");
  await expect(tip(page)).toBeHidden();

  await score.hover();
  await expect(tip(page)).toBeVisible();
  await expect(tip(page)).toHaveAttribute("role", "tooltip");
  await expect(tip(page)).toContainText("Tes points.");
  await page.mouse.move(600, 400);
  await expect(tip(page)).toBeHidden();

  await score.focus();
  await page.keyboard.press("Tab");
  await page.keyboard.press("Shift+Tab");
  await expect(tip(page)).toBeVisible();

  await score.click();
  await page.mouse.move(600, 400);
  await expect(tip(page)).toBeVisible(); // épinglée
  await expect(score).toHaveAttribute("aria-expanded", "true");
  await page.keyboard.press("Escape");
  await expect(tip(page)).toBeHidden();
  await expect(score).toHaveAttribute("aria-expanded", "false");

  await score.click();
  await score.click();
  await expect(tip(page)).toBeHidden();
});

test("#310 une seule infobulle à la fois, debugs et erreurs avec leurs textes", async ({ page }) => {
  await open(page, loadGrid("poo", 1));
  await page.locator(".hc-tok").click();
  await expect(tip(page)).toContainText("3 debugs ◆ sur 5");
  await expect(tip(page)).toContainText("+1 ◆ : 5 mots d'affilée (0/5)");
  await page.locator(".hc-err").click();
  await expect(tip(page)).toHaveCount(1);
  await expect(tip(page)).toContainText("0 erreur");
  await expect(tip(page)).toContainText("Maximum 3 pour garder le check.");
  await expect(page.locator(".hc-tok")).toHaveAttribute("aria-expanded", "false");
  await expect(page.locator(".hc-tok")).not.toHaveAttribute("title", /.+/);
  await expect(page.locator(".hc-err")).not.toHaveAttribute("title", /.+/);
  await page.locator(".hc-err").evaluate((e) => (e as HTMLElement).blur());
  await page.locator(".combo").click();
  await expect(tip(page)).toContainText("Combo ×1");
});

test("ordinateur : l'infobulle des erreurs s'ouvre sous sa pastille", async ({ page }) => {
  await open(page, loadGrid("poo", 1));
  await page.locator(".hc-err").click();
  await expect(tip(page)).toContainText("Maximum 3 pour garder le check.");
  await expect(tip(page).locator(".ht-pips i")).toHaveCount(3);
  const pill = (await page.locator(".hc-err").boundingBox())!;
  const box = (await tip(page).boundingBox())!;
  const center = pill.x + pill.width / 2;
  expect(box.x).toBeLessThanOrEqual(center);
  expect(box.x + box.width).toBeGreaterThanOrEqual(center);
});
