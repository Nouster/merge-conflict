import { expect, test } from "@playwright/test";

// #544 Le mode test n'existe pas en production, même si la clé du site de test est posée.
test("production : aucun mode test, la clé du site de test ne débloque rien", async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem("merge-conflict:develop:unlock-all:v1", "1"));
  await page.goto("./");
  await expect(page.locator("[data-locked=true]").first()).toBeVisible();
  await page.goto("./#/reglages");
  await expect(page.getByRole("switch", { name: "Effets sonores" })).toBeVisible();
  await expect(page.getByRole("switch", { name: "Tout débloquer" })).toHaveCount(0);
});
