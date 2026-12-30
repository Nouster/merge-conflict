import { expect, test } from "@playwright/test";
import { loadGrid, open, ordered, pressMerge, solveWord } from "./helpers";

// #57 Grille validée sans le merge final : « All checks have passed », cases dorées, PR qui attend
for (const level of [1, 3]) {
  const g = loadGrid("poo", level);
  test(`niveau ${level} : bandeau, cases dorées, pull request qui s'ouvre seule puis fusion sans points`, async ({ page }) => {
    await open(page, g);
    for (const w of ordered(g)) await solveWord(page, g, w);
    const n = g.words.length;
    await expect(page.locator(".checks-banner")).toHaveText(`✓ All checks have passed · ${n}/${n} mots`, { timeout: 30_000 });
    const golds = await page.locator(".cell.is-mystery").count();
    await expect(page.locator(".cell.gold-ready")).toHaveCount(golds, { timeout: 30_000 });
    const card = page.locator(".pr-card");
    await expect(card.locator(".fx-pill")).toHaveText("Open");
    await expect(card).toContainText(g.mystery.answer);
    await pressMerge(page);
    await expect(page.locator(".pfx-tag.gold")).toHaveText("merged");
    await expect(page.locator(".cell.gold-ready")).toHaveCount(0);
    await expect(page.locator("dialog.end")).toBeVisible();
    await expect(page.locator("dialog.end .end-count")).toHaveText("2/3"); // #732 aucune lettre devinée
  });
}

test("animations réduites : bandeau et pull request tout de suite, sans mouvement", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  const g = loadGrid("poo", 1);
  await open(page, g);
  for (const w of ordered(g)) await solveWord(page, g, w);
  await expect(page.locator(".checks-banner")).toBeVisible({ timeout: 500 });
  await expect(page.locator(".pr-card .fx-pill")).toHaveText("Open", { timeout: 500 });
  await expect(page.locator(".cell.fx-wave")).toHaveCount(0);
});
