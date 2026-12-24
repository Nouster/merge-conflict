import { expect, test } from "@playwright/test";
import { guessMystery, loadGrid, open, openMerge, score } from "./helpers";

// #97 Le merge final s'envoie avec « git push » sur la branche de la grille
test("le bouton du merge final s'appelle git push", async ({ page }) => {
  const g = loadGrid("poo", 1);
  await open(page, g);
  await openMerge(page);
  await expect(page.locator(".push-bar")).toHaveText("⇧ git push origin feat/fondations");
});

test("#143 mauvaise proposition : push refusé dans le terminal, pénalité et carte qui tremble", async ({ page }) => {
  const g = loadGrid("git", 2);
  const n = g.mystery.answer.length;
  await open(page, g);
  await guessMystery(page, "Z".repeat(n));
  const term = page.locator(".mystery .push-term");
  await expect(term.locator(".pt-line").first()).toHaveText("$ git push origin feat/equipe");
  await expect(term).toContainText("To github.com:dev/merge-conflict.git");
  const ko = term.locator(".pt-line.ko");
  await expect(ko).toHaveCount(2);
  await expect(ko.nth(0)).toHaveText(/^ ! \[rejected\]\s+feat\/equipe -> feat\/equipe \(Z+\)$/);
  await expect(ko.nth(1)).toHaveText(/^error: failed to push some refs\s+·\s+−200$/);
  expect(await ko.nth(0).evaluate((el) => getComputedStyle(el).color)).toBe("rgb(255, 123, 114)"); // rouge
  await expect(page.locator(".mystery")).toHaveClass(/shake/);
  expect(await score(page)).toBe(-200);
  await expect(page.locator(".toast")).toBeHidden(); // le terminal remplace le message
  // un nouveau push remplace la sortie du précédent
  await guessMystery(page, "Y".repeat(n));
  await expect(page.locator(".mystery .push-term")).toHaveCount(1);
  await expect(page.locator(".mystery .push-term")).toContainText(`(${"Y".repeat(n)})`);
  await expect(page.locator(".mystery .push-term")).not.toContainText("(Z");
  expect(await score(page)).toBe(-400);
});

test("bonne proposition avec Entrée : sortie du git push dans le terminal, puis PR vers main", async ({ page }) => {
  const g = loadGrid("poo", 1);
  await open(page, g);
  await openMerge(page);
  await page.keyboard.type(g.mystery.answer);
  await page.keyboard.press("Enter");
  const term = page.locator(".mystery .push-term");
  await expect(term).toContainText("$ git push origin feat/fondations");
  await expect(term).toContainText("feat/fondations -> feat/fondations");
  await expect(page.locator(".mystery .pr-branch")).toHaveText("feat/fondations → main · 1 commit");
});
