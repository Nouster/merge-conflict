import { expect, test } from "@playwright/test";
import { allGrids, guessMystery, open, ordered, solveWord } from "./helpers";

test("l'accueil liste les niveaux de chaque grille", async ({ page }) => {
  await page.goto("./");
  await expect(page.getByRole("heading", { name: /Merge\s+Conflict/ })).toBeVisible();
  await expect(page.locator("a.level")).toHaveCount(allGrids().length);
});

// Chaque grille doit pouvoir se jouer jusqu'au bout : si une grille ou une règle casse le jeu, la CI échoue.
for (const g of allGrids()) {
  test(`grille ${g.id} (${g.title}) jouable jusqu'à « Branch merged »`, async ({ page }) => {
    const errors: string[] = [];
    page.on("pageerror", (e) => errors.push(e.message));
    await open(page, g);
    for (const w of ordered(g)) await solveWord(page, g, w);
    await expect(page.locator(".clue-list li.done")).toHaveCount(g.words.length);
    // Le merge final n'est pas donné : il faut le proposer
    await expect(page.locator("dialog.end")).toHaveCount(0);
    await guessMystery(page, g.mystery.answer);
    const end = page.locator("dialog.end");
    await expect(end).toBeVisible();
    await expect(end).toContainText("Branch merged");
    await expect(end).toContainText(g.mystery.answer);
    expect(errors).toEqual([]);
  });
}

test("production : pas de bandeau de test", async ({ page }) => {
  await page.goto("./");
  await expect(page.locator(".envbar, .envtag")).toHaveCount(0);
  await expect(page).not.toHaveTitle(/develop/);
});
