import { expect, test } from "@playwright/test";
import { guessMystery, loadGrid, open, playable, solveWord } from "./helpers";

// #661 Sur téléphone : la séquence passe d'un appui et la carte tient sans faire défiler l'écran de fin
const g = loadGrid("poo", 1);

test("écran d'XP puis carte, dépliée et repliée au doigt", async ({ page }) => {
  await page.addInitScript(() => localStorage.removeItem("merge-conflict:xp-screen:v1"));
  await page.setViewportSize({ width: 390, height: 844 });
  await open(page, g);
  await guessMystery(page, g.mystery.answer);
  for (const w of playable(g)) await solveWord(page, g, w);
  await page.locator(".xp-screen").getByRole("button", { name: "Passer" }).tap({ timeout: 20_000 });
  const card = page.locator("dialog.end .xp-card");
  await expect(card).toContainText("notions");
  expect(await page.evaluate(() => document.documentElement.scrollHeight)).toBeLessThanOrEqual(844);
  await card.getByRole("button", { name: "Déplier la carrière" }).tap();
  await page.getByRole("button", { name: "Replier", exact: true }).tap();
  await expect(page.locator(".xp-screen")).toHaveCount(0);
});
