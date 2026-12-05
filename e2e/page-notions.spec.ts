import { expect, test } from "@playwright/test";
import { ficheCount, guessMystery, loadGrid, open, ordered, solveWord } from "./helpers";

// #23 Page Notions : réviser toutes les fiches débloquées
const g1 = loadGrid("poo", 1);
const TOTAL = ficheCount();

test("page vide : compteur à zéro, tout verrouillé sans titre, lien vers la première grille", async ({ page }) => {
  await page.goto("./#/notions");
  await expect(page.locator(".intro")).toHaveCount(0); // l'intro ne se joue pas sur #/notions
  await expect(page.getByRole("heading", { name: "Notions", level: 1 })).toBeVisible();
  await expect(page.locator("#notion-count")).toHaveText(`0 / ${TOTAL} notions débloquées`);
  await expect(page.locator(".notion.locked")).toHaveCount(TOTAL);
  await expect(page.locator(".notion-theme")).not.toContainText(/Héritage|Classe|Polymorphisme/);
  await page.getByRole("link", { name: "Jouer la première grille →" }).click();
  await expect(page).toHaveURL(/#\/poo\/1$/);
  await expect(page.locator(".grid")).toBeVisible();
});

test("lien depuis l'accueil avec compteur", async ({ page }) => {
  await page.goto("./#/");
  const link = page.getByRole("link", { name: /Notions/ });
  await expect(link).toContainText(`0 / ${TOTAL}`);
  await link.click();
  await expect(page).toHaveURL(/#\/notions$/);
  await page.getByRole("link", { name: "← Accueil" }).click();
  await expect(page.locator(".theme-grid")).toBeVisible();
});

test("après une partie : notions débloquées, fiche ouverte depuis la page, lien de fin de partie", async ({ page }) => {
  await open(page, g1);
  for (const w of ordered(g1)) await solveWord(page, g1, w);
  await guessMystery(page, g1.mystery.answer);
  const end = page.locator("dialog.end");
  await expect(end).toBeVisible();
  await end.getByRole("link", { name: "Voir les notions débloquées" }).click();
  await expect(page).toHaveURL(/#\/notions$/);
  await expect(end).toHaveCount(0);

  const unlocked = g1.words.length + 1; // les mots + le merge final
  await expect(page.locator("#notion-count")).toHaveText(`${unlocked} / ${TOTAL} notions débloquées`);
  await expect(page.locator("button.notion")).toHaveCount(unlocked);
  await expect(page.locator(".notion.locked")).toHaveCount(TOTAL - unlocked);
  await expect(page.locator(".notions-empty")).toHaveCount(0);

  await page.getByRole("button", { name: "Héritage" }).click();
  await expect(page.locator(".fiche-panel h2")).toHaveText("Héritage");
  await page.getByRole("button", { name: "Fermer la fiche" }).click();
  await expect(page.locator(".fiche-overlay")).toHaveCount(0);
  await expect(page.getByRole("button", { name: "Héritage" })).toBeFocused();

  // l'accueil reflète le même compteur
  await page.goto("./#/");
  await expect(page.getByRole("link", { name: /Notions/ })).toContainText(`${unlocked} / ${TOTAL}`);
});
