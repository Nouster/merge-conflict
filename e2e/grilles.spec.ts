import { readFileSync } from "node:fs";
import { expect, test } from "@playwright/test";
import { allGrids, guessMystery, open, ordered, solveWord } from "./helpers";

test("l'accueil liste les niveaux de chaque grille", async ({ page }) => {
  await page.goto("./");
  await expect(page.getByRole("heading", { name: /Merge\s+Conflict/ })).toBeVisible();
  await expect(page.locator(".gitgraph .gg-row[data-level]:not([data-grid])")).toHaveCount(allGrids().length);
});

// Chaque grille doit pouvoir se jouer jusqu'au bout : si une grille ou une règle casse le jeu, la CI échoue.
for (const g of allGrids()) {
  test(`grille ${g.id} (${g.title}) jouable jusqu'au run de CI de fin`, async ({ page }) => {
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
    await expect(end.locator(".end-count")).toHaveText(/\d\/3/);
    await expect(end.locator(".end-checks li").nth(2)).toContainText("après la fin"); // merge final proposé après la grille
    expect(errors).toEqual([]);
  });
}

// Une branche encore fermée (s'il en reste) : son contenu peut être mergé, il reste invisible
const closed = (JSON.parse(readFileSync("src/branches.json", "utf8")) as { id: string; short: string; name: string; available: boolean }[]).find((t) => !t.available);
test("#31 une branche pas encore ouverte n'est ni jouable ni listée", async ({ page }) => {
  test.skip(!closed, "toutes les branches sont ouvertes");
  await page.goto(`./#/${closed!.id}/1`);
  await expect(page.locator(".gitgraph")).toBeVisible(); // retour à l'accueil
  await expect(page.locator(".grid")).toHaveCount(0);
  await expect(page.locator(".gg-branch.locked", { hasText: closed!.name })).toContainText("bientôt");
  await page.goto("./#/notions");
  await expect(page.locator(`.np-branch[data-theme="${closed!.id}"]`)).toHaveCount(0);
});

test("production : pas de bandeau de test", async ({ page }) => {
  await page.goto("./");
  await expect(page.locator(".envbar, .envtag")).toHaveCount(0);
  await expect(page).not.toHaveTitle(/develop/);
});
