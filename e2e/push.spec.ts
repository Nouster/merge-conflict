import { expect, test } from "@playwright/test";
import { loadGrid, open, openMerge, score } from "./helpers";

// #97 Le merge final s'envoie avec « git push » sur la branche de la grille
test("le bouton du merge final s'appelle git push", async ({ page }) => {
  const g = loadGrid("poo", 1);
  await open(page, g);
  await openMerge(page);
  await expect(page.locator(".push-bar")).toHaveText("⇧ git push origin feat/fondations");
});

test("#143 mauvaise proposition : push refusé dans la saisie, pénalité, les lettres restent", async ({ page }) => {
  const g = loadGrid("git", 2);
  const n = g.mystery.answer.length;
  await open(page, g);
  await openMerge(page);
  await page.keyboard.type("Z".repeat(n));
  await page.keyboard.press("Enter");
  await expect(page.locator(".merge-err")).toHaveText(`! [rejected] (${"Z".repeat(n)}) · −200`);
  await expect(page.locator(".merge-bar .slot").first()).toHaveText("Z");
  await expect(page.locator(".push-bar")).toHaveAttribute("aria-disabled", "true"); // tant que rien ne change
  expect(await score(page)).toBe(0); // jamais sous 0
  await page.keyboard.type("Y"); // la correction repart du premier trou
  await expect(page.locator(".merge-bar .slot").first()).toHaveText("Y");
  await expect(page.locator(".push-bar")).toHaveAttribute("aria-disabled", "false");
  await page.keyboard.press("Enter");
  expect(await score(page)).toBe(0);
});

test("bonne proposition avec Entrée : pull request vers main, en attente du joueur", async ({ page }) => {
  const g = loadGrid("poo", 1);
  await open(page, g);
  await openMerge(page);
  await page.keyboard.type(g.mystery.answer);
  await page.keyboard.press("Enter");
  await expect(page.locator(".pr-card .pr-branch")).toHaveText("feat/fondations → main");
  await expect(page.locator(".pr-card .fx-pill")).toHaveText("Open");
});
