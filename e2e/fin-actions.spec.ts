import { expect, test } from "@playwright/test";
import { fakeSupabase } from "./online-helpers";
import { grid, playToEnd } from "./classement-helpers";
import { guessMystery, open, ordered, selectWord, solveWord } from "./helpers";

// #362 Écran de fin : 4 zones en bas + ⌂ dans l'en-tête, sur ordinateur et sur téléphone (360 px)
for (const [name, viewport] of [["ordinateur", { width: 1280, height: 800 }], ["téléphone 360 px", { width: 360, height: 740 }]] as const) {
  test.describe(name, () => {
    test.use({ viewport });
    test.slow(); // #615 la partie jouée fait 32 mots : plus de 60 s sur une machine de CI chargée
    test.beforeEach(async ({ page }) => {
      await page.addInitScript(() => sessionStorage.setItem("merge-conflict:intro-seen", "1"));
    });

    test("seulement les 4 zones et ⌂, les anciens boutons ont disparu", async ({ page }) => {
      await fakeSupabase(page, { runs: {} });
      const end = await playToEnd(page);
      await expect(end.locator(".end-next")).toContainText("git switch");
      await expect(end.getByRole("button", { name: "Défier un ami" })).toBeVisible();
      await expect(end.getByRole("button", { name: "Classement" })).toBeVisible();
      await expect(end.getByRole("button", { name: "Rejouer" })).toBeVisible();
      await expect(end.locator(".end-tile")).toHaveCount(2); // #679 plus de tuile Notions
      await expect(end.locator('a[href="#/notions"]')).toHaveCount(0);
      await expect(end.getByRole("link", { name: "Retour aux branches" })).toHaveCount(1); // #718 la tuile de retour
      // tailles tactiles
      const h = async (sel: string) => Math.round((await end.locator(sel).first().boundingBox())!.height * 100) / 100;
      expect(await h(".end-next")).toBeGreaterThanOrEqual(68);
      expect(await h(".end-challenge")).toBeGreaterThanOrEqual(72);
      expect(await h(".end-rank")).toBeGreaterThanOrEqual(64);
      expect(await h(".end-replay")).toBeGreaterThanOrEqual(64);
    });

    test("Défier un ami affiche le score à battre ; « ‹ » ramène à l'accueil", async ({ page }) => {
      await fakeSupabase(page, { runs: { duel: {} } });
      const end = await playToEnd(page);
      const card = end.locator(".end-challenge");
      const total = await end.locator(".ci-score").getAttribute("data-target");
      await expect(card.locator(".sub")).toHaveText(new RegExp(`^${String(total).replace(/\B(?=(\d{3})+$)/g, "\\s")} à battre$`));
      await end.getByRole("link", { name: "Retour aux branches" }).click();
      await expect(page).toHaveURL(/#\/$/);
    });

    test("Rejouer : la grille repart tout de suite, double tap ignoré", async ({ page }) => {
      await fakeSupabase(page, { runs: {} });
      await open(page, grid);
      await guessMystery(page, grid.mystery.answer);
      const [first, ...rest] = ordered(grid);
      for (const wrong of ["Q", "W", "X"]) {
        await selectWord(page, grid, first);
        await page.keyboard.type(wrong.repeat(first.answer.length));
        await page.keyboard.press("Enter");
      }
      await solveWord(page, grid, first);
      for (const w of rest) await solveWord(page, grid, w);
      const end = page.locator("dialog.end");
      await expect(end).toBeVisible();
      const replay = end.getByRole("button", { name: "Rejouer" });
      await replay.evaluate((b: HTMLButtonElement) => (b.click(), b.click()));
      await expect(end).toBeHidden({ timeout: 500 });
      await expect(page.locator(".grid")).toBeVisible();
    });

    test("Rejouer avec mouvement réduit : la grille repart tout de suite", async ({ page }) => {
      await page.emulateMedia({ reducedMotion: "reduce" });
      await fakeSupabase(page, { runs: {} });
      const end = await playToEnd(page);
      await end.getByRole("button", { name: /^Rejouer/ }).click();
      await expect(end).toBeHidden({ timeout: 500 });
    });

    test("Classement masqué quand les données en ligne sont supprimées", async ({ page }) => {
      await page.addInitScript(() => localStorage.setItem("merge-conflict:online:v1", JSON.stringify({ deleted: true })));
      await fakeSupabase(page, { runs: {} });
      const end = await playToEnd(page);
      await expect(end.locator(".end-rank")).toHaveCount(0);
      await expect(end.getByRole("button", { name: /^Rejouer/ })).toBeVisible();
      await expect(end.locator(".end-challenge")).toHaveCount(0);
    });
  });
}
