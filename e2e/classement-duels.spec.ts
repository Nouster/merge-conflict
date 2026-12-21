import { test } from "@playwright/test";
import { detailAndRematch, emptyFromEnd, offlineThenRetry, paging, reducedMotion, summaryAndRows } from "./classement-duels-helpers";

// #370 Classement face-à-face (ordinateur) : un écran, sans onglets
test.beforeEach(async ({ page }) => {
  await page.addInitScript(() => sessionStorage.setItem("merge-conflict:intro-seen", "1"));
});

test("pas d'onglets : bilan diffstat et une ligne par adversaire, les plus serrés d'abord", async ({ page }) => {
  await summaryAndRows(page);
});
test("détail : toi ⇄ adversaire, log des duels, Revanche ouvre le partage, retour", async ({ page }) => {
  await detailAndRematch(page);
});
test("détail : 10 duels puis « Voir les … duels précédents » (10 de plus)", async ({ page }) => {
  await paging(page);
});
test("aucun duel depuis l'écran de fin : « Défier un ami » avec le score", async ({ page }) => {
  await emptyFromEnd(page);
});
test("hors ligne : message et « Réessayer »", async ({ page }) => {
  await offlineThenRetry(page);
});
test("mouvement réduit : tout est déjà à sa place", async ({ page }) => {
  await reducedMotion(page);
});
