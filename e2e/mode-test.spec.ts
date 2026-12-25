import { expect, test } from "@playwright/test";

// #544 Le mode test n'existe pas en production, même si la clé du site de test est posée.
test("production : aucun mode test, la clé du site de test ne débloque rien", async ({ page }) => {
  await page.addInitScript(() => {
    for (const f of ["unlock-all", "game-tools", "infinite-tokens"]) localStorage.setItem(`merge-conflict:develop:${f}:v1`, "1");
  });
  await page.goto("./");
  await expect(page.locator("[data-locked=true]").first()).toBeVisible();
  await page.goto("./#/reglages");
  await expect(page.getByRole("switch", { name: "Effets sonores" })).toBeVisible();
  await expect(page.getByRole("switch", { name: "Tout débloquer" })).toHaveCount(0);
  await page.goto("./#/poo/1");
  await expect(page.locator(".game, .topbar").first()).toBeVisible();
  await expect(page.locator(".testbar")).toHaveCount(0);
});
