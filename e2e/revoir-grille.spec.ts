import { expect, test } from "@playwright/test";
import { fakeSupabase } from "./online-helpers";
import { grid, playToEnd } from "./classement-helpers";

// #611 Revoir la grille terminée depuis l'écran de fin
for (const [name, viewport] of [["ordinateur", { width: 1280, height: 800 }], ["téléphone 360 px", { width: 360, height: 740 }]] as const) {
  test.describe(name, () => {
    test.use({ viewport });

    test("« ‹ » montre la grille remplie, « Voir le résultat » revient, « Accueil » sort", async ({ page }) => {
      await page.addInitScript(() => sessionStorage.setItem("merge-conflict:intro-seen", "1"));
      await fakeSupabase(page, { runs: {} });
      const end = await playToEnd(page);
      await end.getByRole("link", { name: "Revoir la grille" }).click();
      await expect(end).toHaveCount(0);
      await expect(page.locator(".grid")).toBeVisible();
      await expect(page.locator(".abort")).toBeHidden();
      await page.locator(".grid .cell:has(.letter)").first().click();
      await expect(page.locator(".factcard")).not.toHaveClass(/empty/);
      await expect(page.locator(".factcard .fact-text")).not.toBeEmpty();
      await page.getByRole("button", { name: "Voir le résultat" }).click();
      await expect(end.locator(".end-checks li.todo, .end-checks li.run")).toHaveCount(0);
      // La flèche du haut ramène aussi à l'écran de fin, pas à l'accueil
      await end.getByRole("link", { name: "Revoir la grille" }).click();
      await page.locator(".review-bar").screenshot({ path: `/tmp/revoir-${viewport.width}.png` });
      await page.getByRole("link", { name: "Retour au résultat" }).click();
      await expect(end).toBeVisible();
      await end.getByRole("link", { name: "Retour à l'accueil" }).click();
      await expect(page).toHaveURL(/#\/$/);
    });
  });
}
