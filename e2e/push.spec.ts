import { expect, test } from "@playwright/test";
import { guessMystery, loadGrid, open, score } from "./helpers";

// #97 Le merge final s'envoie avec « git push » sur la branche de la grille
test("le bouton du merge final s'appelle git push", async ({ page }) => {
  const g = loadGrid("poo", 1);
  await open(page, g);
  await expect(page.locator(".guess-form").getByRole("button", { name: "git push" })).toBeVisible();
  await expect(page.locator(".guess-form").getByRole("button", { name: "Valider" })).toHaveCount(0);
});

test("#143 mauvaise proposition : push refusé dans le terminal, pénalité et carte qui tremble", async ({ page }) => {
  const g = loadGrid("git", 2);
  await open(page, g);
  await guessMystery(page, "ZZZZ");
  const term = page.locator(".mystery .push-term");
  await expect(term.locator(".pt-line").first()).toHaveText("$ git push origin feature/git/niveau-2");
  await expect(term).toContainText("To github.com:dev/merge-conflict.git");
  const ko = term.locator(".pt-line.ko");
  await expect(ko).toHaveCount(2);
  await expect(ko.nth(0)).toHaveText(/^ ! \[rejected\]\s+feature\/git\/niveau-2 -> feature\/git\/niveau-2 \(ZZZZ\)$/);
  await expect(ko.nth(1)).toHaveText(/^error: failed to push some refs\s+·\s+−100$/);
  expect(await ko.nth(0).evaluate((el) => getComputedStyle(el).color)).toBe("rgb(255, 123, 114)"); // rouge
  await expect(page.locator(".mystery")).toHaveClass(/shake/);
  expect(await score(page)).toBe(-100);
  await expect(page.locator(".toast")).toBeHidden(); // le terminal remplace le message
  // un nouveau push remplace la sortie du précédent
  await guessMystery(page, "YYYY");
  await expect(page.locator(".mystery .push-term")).toHaveCount(1);
  await expect(page.locator(".mystery .push-term")).toContainText("(YYYY)");
  await expect(page.locator(".mystery .push-term")).not.toContainText("(ZZZZ)");
  expect(await score(page)).toBe(-200);
});

test("bonne proposition avec Entrée : sortie du git push dans le terminal, puis PR vers main", async ({ page }) => {
  const g = loadGrid("poo", 1);
  await open(page, g);
  await page.locator(".guess").fill(g.mystery.answer);
  await page.locator(".guess").press("Enter");
  const term = page.locator(".mystery .push-term");
  await expect(term).toContainText("$ git push origin feature/poo/niveau-1");
  await expect(term).toContainText("feature/poo/niveau-1 -> feature/poo/niveau-1");
  await expect(page.locator(".mystery .pr-branch")).toHaveText("feature/poo/niveau-1 → main · 1 commit");
});
