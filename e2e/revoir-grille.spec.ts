import { expect, test } from "@playwright/test";
import { fakeSupabase } from "./online-helpers";
import { grid, playToEnd } from "./classement-helpers";

// #611 Revoir la grille terminée depuis l'écran de fin
for (const [name, viewport] of [["ordinateur", { width: 1280, height: 800 }], ["téléphone 360 px", { width: 360, height: 740 }]] as const) {
  test.describe(name, () => {
    test.use({ viewport });

    test("« ‹ » montre la grille remplie, « Voir le résultat » revient, « Branches » sort", async ({ page }) => {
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
      await page.getByRole("link", { name: "Retour au résultat" }).click();
      await expect(end).toBeVisible();
      await end.getByRole("link", { name: "Retour aux branches" }).click();
      await expect(page).toHaveURL(/#\/$/);
    });
  });
}

// Les boutons de la relecture sont toujours à l'écran : petit et grand iPhone, Android, tablette, ordinateur
for (const [name, width, height, touch] of [["iPhone SE", 375, 667, true], ["grand iPhone", 430, 932, true], ["Android", 360, 800, true], ["tablette", 820, 1180, true], ["ordinateur", 1280, 720, false]] as const) {
  test.describe(`${name} ${width}×${height}`, () => {
    test.use({ viewport: { width, height }, hasTouch: touch, isMobile: touch });

    test("en relecture, les boutons sont en bas de l'écran sans défiler", async ({ page }) => {
      await page.addInitScript(() => sessionStorage.setItem("merge-conflict:intro-seen", "1"));
      await fakeSupabase(page, { runs: {} });
      const end = await playToEnd(page);
      await end.getByRole("link", { name: "Revoir la grille" }).click();
      const buttons = page.locator(".review-bar button");
      await expect(buttons.first()).toBeVisible();
      for (const b of await buttons.all()) await expect(b).toBeInViewport({ ratio: 1 });
      await page.screenshot({ path: `/tmp/revue-${width}x${height}.png` });
    });
  });
}
