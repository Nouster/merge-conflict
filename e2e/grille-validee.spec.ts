import { expect, test } from "@playwright/test";
import { guessMystery, loadGrid, open, ordered, solveWord } from "./helpers";

// #57 Grille validée sans le merge final : « All checks have passed », cases dorées, PR qui attend
for (const level of [1, 3]) {
  const g = loadGrid("poo", level);
  test(`niveau ${level} : bandeau, cases dorées, PR Open puis Merged dans la carte`, async ({ page }) => {
    await open(page, g);
    for (const w of ordered(g)) await solveWord(page, g, w);
    const n = g.words.length;
    await expect(page.locator(".checks-banner")).toHaveText(`✓ All checks have passed · ${n}/${n} mots`);
    const golds = await page.locator(".cell.is-mystery").count();
    await expect(page.locator(".cell.gold-ready")).toHaveCount(golds);
    const box = page.locator(".mystery");
    await expect(box).toHaveClass(/pr-ready/);
    await expect(box.locator(".fx-pill")).toHaveText("Open");
    await expect(box).toContainText(`lint · test · build : ${n}/${n} mots validés`);
    await expect(box).toContainText("merge final : en attente de ta proposition");
    await expect(box).not.toContainText(g.mystery.answer); // jamais la réponse
    await expect(page.locator(".merge-bar")).toBeFocused(); // la saisie du merge final s'ouvre seule

    await guessMystery(page, g.mystery.answer);
    await expect(box.locator(".fx-pill")).toHaveText("Merged");
    await expect(box).toContainText(`✓ merge final : ${g.mystery.answer}`);
    await expect(page.locator(".fx-pr")).toHaveCount(0); // pas de seconde carte PR flottante
    await expect(page.locator(".cell.gold-ready")).toHaveCount(0);
    await expect(page.locator("dialog.end")).toBeVisible();
  });
}

test("animations réduites : bandeau et PR tout de suite, sans mouvement", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  const g = loadGrid("poo", 1);
  await open(page, g);
  for (const w of ordered(g)) await solveWord(page, g, w);
  await expect(page.locator(".checks-banner")).toBeVisible({ timeout: 500 });
  await expect(page.locator(".mystery .fx-pill")).toHaveText("Open", { timeout: 500 });
  await expect(page.locator(".cell.fx-wave")).toHaveCount(0);
});

test("merge final trouvé tôt : la PR s'ouvre dans la carte, et l'effet de fin de grille est joué", async ({ page }) => {
  const g = loadGrid("poo", 1);
  await open(page, g);
  await guessMystery(page, g.mystery.answer);
  await expect(page.locator(".mystery .pr-head .fx-pill")).toHaveText("Merged");
  await expect(page.locator(".fx-pr")).toHaveCount(0); // plus de carte flottante
  for (const w of ordered(g)) await solveWord(page, g, w);
  await expect(page.locator(".checks-banner")).toBeVisible();
  await expect(page.locator("dialog.end")).toBeVisible({ timeout: 10000 });
});
