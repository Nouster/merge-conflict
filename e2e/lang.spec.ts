import { expect, test } from "@playwright/test";
import { loadGrid, open, ordered, selectWord } from "./helpers";

// #744 Badge « FR » sur les réponses françaises, et rappel unique à la première grille
test("badge FR pour une réponse française seulement, rappel une seule fois", async ({ page }) => {
  const g = loadGrid("iac", 1);
  await open(page, g);
  await expect(page.locator(".lang-hint")).toContainText("sauf badge FR");

  await selectWord(page, g, ordered(g).find((w) => w.answer === "HOTE")!);
  await expect(page.locator(".clue-text .lang-fr")).toHaveText("FR");
  await selectWord(page, g, ordered(g).find((w) => w.answer === "PLAY" || w.answer === "SSH" || w.answer === "AWS")!);
  await expect(page.locator(".clue-text .lang-fr")).toHaveCount(0);

  await page.reload();
  await expect(page.locator(".grid")).toBeVisible();
  await expect(page.locator(".lang-hint")).toHaveCount(0);
});
