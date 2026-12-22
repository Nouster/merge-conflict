import { expect, test } from "@playwright/test";
import { fakeSupabase } from "./online-helpers";
import { grid, playToEnd } from "./classement-helpers";
import { guessMystery, open, ordered, selectWord, solveWord } from "./helpers";

// #362 Écran de fin : 4 zones en bas + ⌂ dans l'en-tête, sur ordinateur et sur téléphone (360 px)
for (const [name, viewport] of [["ordinateur", { width: 1280, height: 800 }], ["téléphone 360 px", { width: 360, height: 740 }]] as const) {
  test.describe(name, () => {
    test.use({ viewport });
    test.beforeEach(async ({ page }) => {
      await page.addInitScript(() => sessionStorage.setItem("merge-conflict:intro-seen", "1"));
    });

    test("seulement les 4 zones et ⌂, les anciens boutons ont disparu", async ({ page }) => {
      await fakeSupabase(page, { runs: {} });
      const end = await playToEnd(page);
      const a = end.locator(".end-actions");
      await expect(a.locator(".end-primary")).toContainText("Grille 2 →");
      await expect(a.getByRole("button", { name: "Défier un ami" })).toBeVisible();
      await expect(a.getByRole("button", { name: /Classement/ })).toBeVisible();
      await expect(a.getByRole("button", { name: /^Rejouer/ })).toBeVisible();
      await expect(a.locator(".end-notions")).toContainText(`${grid.words.length + 1} nouvelles notions ›`);
      await expect(end.getByText("Voir les notions débloquées")).toHaveCount(0);
      await expect(end.getByText("Relire les anecdotes")).toHaveCount(0);
      await expect(end.getByText(/fiches? à tester/)).toHaveCount(0);
      await expect(a.getByRole("link", { name: "Accueil" })).toHaveCount(0);
      // tailles tactiles
      // arrondi : le navigateur peut mesurer 53,99997 px pour 54
      const h = async (sel: string) => Math.round((await a.locator(sel).first().boundingBox())!.height * 100) / 100;
      expect(await h(".end-primary")).toBeGreaterThanOrEqual(54);
      expect(await h(".end-challenge")).toBeGreaterThanOrEqual(72);
      expect(await h(".end-rank")).toBeGreaterThanOrEqual(68);
      expect(await h(".end-notions")).toBeGreaterThanOrEqual(48);
      const home = (await end.locator(".end-home").boundingBox())!;
      expect(home.width).toBeGreaterThanOrEqual(44);
      expect(home.height).toBeGreaterThanOrEqual(44);
      expect(Math.round(home.y)).toBeLessThan(Math.round((await end.locator(".ci-checks").boundingBox())!.y)); // dans l'en-tête
    });

    test("Défier un ami affiche TON SCORE et le score ; ⌂ ramène à l'accueil", async ({ page }) => {
      await fakeSupabase(page, { runs: { duel: {} } });
      const end = await playToEnd(page);
      const card = end.locator(".end-challenge");
      await expect(card.locator(".ec-score small")).toHaveText("TON SCORE");
      const total = await page.locator(".stats .stat strong").first().getAttribute("data-target");
      await expect(card.locator(".ec-score b")).toHaveText(String(total));
      await end.getByRole("link", { name: "Accueil" }).click();
      await expect(page).toHaveURL(/#\/$/);
    });

    test("Rejouer : les pastilles montrent le résultat, la grille repart après l'animation, double tap ignoré", async ({ page }) => {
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
      const replay = end.getByRole("button", { name: /^Rejouer/ });
      await expect(replay).toHaveAttribute("aria-label", "Rejouer · 2 checks sur 3");
      await expect(replay.locator(".end-dot")).toHaveText(["✓", "✗", "✓"]); // 3 erreurs : le check « max-2-erreurs » échoue, le merge a été trouvé avant la fin
            await replay.click();
      await replay.click({ force: true }).catch(() => undefined);
      await expect(replay).toHaveClass(/restart/);
      await expect(end).toBeHidden({ timeout: 4000 });
      await expect(page.locator(".grid")).toBeVisible();
    });

    test("Rejouer avec mouvement réduit : la grille repart tout de suite", async ({ page }) => {
      await page.emulateMedia({ reducedMotion: "reduce" });
      await fakeSupabase(page, { runs: {} });
      const end = await playToEnd(page);
      await expect(end.locator(".end-challenge")).not.toHaveClass(/fx/);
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

    test("le lien des notions ouvre l'écran des notions", async ({ page }) => {
      await fakeSupabase(page, { runs: {} });
      const end = await playToEnd(page);
      await end.locator(".end-notions").click();
      await expect(page).toHaveURL(/#\/notions$/);
    });
  });
}
