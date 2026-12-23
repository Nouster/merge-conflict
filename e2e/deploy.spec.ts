import { expect, test } from "@playwright/test";
import { guessMystery, loadGrid, open, ordered, solveWord } from "./helpers";

// #142 Fin de partie : « Deployed to production » quand la grille est complète et le merge final trouvé
const g = loadGrid("poo", 1);

test("grille d'abord, merge final ensuite : le bandeau arrive après le merge, avant l'écran de fin", async ({ page }) => {
  await open(page, g);
  for (const w of ordered(g)) await solveWord(page, g, w);
  await expect(page.locator(".mystery.pr-ready")).toBeVisible();
  await expect(page.locator(".deploy")).toHaveCount(0); // grille finie, mais pas le merge final
  await guessMystery(page, g.mystery.answer);
  const banner = page.locator(".mystery .deploy");
  await expect(banner).toBeVisible();
  await expect(banner).toContainText("Deployed to production");
  await expect(page.locator(".fact-title")).toContainText(`Merge final : ${g.mystery.answer}`);
  await expect(page.locator(".fact-title")).not.toContainText("+"); // #447 les points ne sont pas dans la carte
  await expect(banner.locator(".dp-pts")).toHaveText(/^\+\d+$/);
  await expect(page.locator("dialog.end")).toHaveCount(0); // le bandeau passe avant l'écran de fin
  await expect(page.locator("dialog.end")).toBeVisible();
  await expect(page.locator(".deploy-wait")).toHaveCount(0);
});

test("merge final d'abord : le déploiement attend la grille, puis le bandeau arrive au dernier mot", async ({ page }) => {
  await open(page, g);
  await guessMystery(page, g.mystery.answer);
  const wait = page.locator(".mystery .deploy-wait");
  await expect(wait).toHaveText("Merged. Déploiement en attente : termine la grille pour livrer en production");
  await expect(page.locator(".deploy")).toHaveCount(0);
  const words = ordered(g);
  for (const w of words.slice(0, -1)) await solveWord(page, g, w);
  await expect(page.locator(".deploy")).toHaveCount(0); // pas avant le dernier mot
  await solveWord(page, g, words[words.length - 1]);
  await expect(page.locator(".mystery .deploy")).toContainText("Deployed to production");
  await expect(wait).toHaveCount(0); // la note laisse place au bandeau
  await expect(page.locator("dialog.end")).toBeVisible();
});

test("animations réduites : bandeau puis écran de fin", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await open(page, g);
  await guessMystery(page, g.mystery.answer);
  await expect(page.locator(".deploy-wait")).toBeVisible({ timeout: 300 });
  for (const w of ordered(g)) await solveWord(page, g, w);
  await expect(page.locator(".deploy")).toBeVisible();
  await expect(page.locator("dialog.end")).toBeVisible();
});
