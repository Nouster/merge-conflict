import { expect, test } from "@playwright/test";
import { guessMystery, loadGrid, open } from "./helpers";

// #97 Le merge final s'envoie avec « git push » sur la branche de la grille
test("le bouton du merge final s'appelle git push", async ({ page }) => {
  const g = loadGrid("poo", 1);
  await open(page, g);
  await expect(page.locator(".guess-form").getByRole("button", { name: "git push" })).toBeVisible();
  await expect(page.locator(".guess-form").getByRole("button", { name: "Valider" })).toHaveCount(0);
});

test("mauvaise proposition : push refusé sur la branche de la grille", async ({ page }) => {
  const g = loadGrid("git", 2);
  await open(page, g);
  await guessMystery(page, "ZZZZ");
  await expect(page.locator(".toast")).toContainText("ZZZZ : push refusé");
  await expect(page.locator(".toast .push-out")).toHaveText("! [rejected] feature/git/niveau-2 -> feature/git/niveau-2");
});

test("bonne proposition avec Entrée : push accepté, puis PR vers main", async ({ page }) => {
  const g = loadGrid("poo", 1);
  await open(page, g);
  await page.locator(".guess").fill(g.mystery.answer);
  await page.locator(".guess").press("Enter");
  await expect(page.locator(".toast")).toContainText(`${g.mystery.answer} : push accepté`);
  await expect(page.locator(".toast .push-out")).toHaveText("feature/poo/niveau-1 -> feature/poo/niveau-1");
  await expect(page.locator(".fx-prbranch")).toContainText("feature/poo/niveau-1 → main");
});
