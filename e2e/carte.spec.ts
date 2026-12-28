import { expect, test } from "@playwright/test";
import { carte, lv, seedMap } from "./carte-parcours";
import { guessMystery, loadGridK, open, ordered, solveWord } from "./helpers";

// #692 La carte de l'accueil, sur ordinateur
carte();

test("une partie gagnée se retrouve sur la carte, une seule fois, avec les checks de la partie", async ({ page }) => {
  await seedMap(page, { seen: {} });
  const g = loadGridK("git", 1, 1);
  await open(page, g);
  await guessMystery(page, g.mystery.answer);
  for (const w of ordered(g)) await solveWord(page, g, w);
  await page.locator("dialog.end").getByRole("link", { name: "Retour aux branches" }).click();
  const won = page.locator('.gg-dot[data-key="git:1:1"]');
  await expect(page.locator(".gitgraph")).toHaveClass(/gg-won/);
  await expect(won).toHaveClass(/full/);
  await expect(won).toHaveAccessibleName(/3 checks sur 3/);
  await expect(page.locator('.gg-dot[data-key="git:1:2"]')).toHaveClass(/head/);
  const saved = await page.evaluate(() => JSON.parse(localStorage.getItem("merge-conflict:progress:v1")!));
  expect(saved[g.id]).toMatchObject({ stars: 3, won: 7 });
  await page.goto("./#/notions");
  await page.goto("./#/");
  await expect(lv(page, 1)).toBeVisible();
  await expect(page.locator(".gitgraph")).not.toHaveClass(/gg-won/);
});

test("au clavier : une grille se choisit puis se lance avec Entrée", async ({ page }) => {
  await seedMap(page, {});
  await page.goto("./#/");
  const dot = page.locator('.gg-dot[data-key="git:1:3"]');
  await dot.focus();
  await page.keyboard.press("Enter");
  await expect(dot).toHaveAttribute("aria-current", "true");
  await expect(page).toHaveURL(/#\/$/);
  await page.keyboard.press("Enter");
  await expect(page).toHaveURL(/#\/git\/1\/3$/);
});

test("adresse d'une grille qui n'existe pas : retour à l'accueil", async ({ page }) => {
  await seedMap(page, {});
  await page.goto("./#/git/1/9");
  await expect(page.locator(".gitgraph")).toBeVisible();
});

// #166 #244
test("l'accueil n'a pas de lien vers le dépôt, ni de pied de page avec le nombre de grilles", async ({ page }) => {
  await seedMap(page, {});
  await page.goto("./#/");
  await expect(page.locator(".gitgraph")).toBeVisible();
  await expect(page.locator("footer")).toHaveCount(0);
  await expect(page.locator(".hero")).not.toContainText(/\d+ grilles/);
  await expect(page.locator('a[href*="github.com"]')).toHaveCount(0);
});
