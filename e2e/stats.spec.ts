import { expect, test } from "@playwright/test";
import { everyGrid, levelIds, openThemes } from "./helpers";

// #101 Statistiques du joueur dans le profil
const seed = (page: import("@playwright/test").Page, progress: unknown, notions: unknown) =>
  page.addInitScript(
    ([p, n]) => {
      sessionStorage.setItem("merge-conflict:intro-seen", "1");
      localStorage.setItem("merge-conflict:progress:v1", JSON.stringify(p));
      localStorage.setItem("merge-conflict:notions:v1", JSON.stringify(n));
    },
    [progress, notions],
  );

test("nouveau joueur : tout à zéro, une case vide par grille", async ({ page }) => {
  await seed(page, {}, {});
  await page.goto("./#/stats");
  const n = everyGrid().length;
  await expect(page.locator(".st-count")).toHaveText(`0/${n} grilles · 0/${n * 3} checks`);
  await expect(page.locator(".st-item")).toHaveCount(openThemes().length);
  await expect(page.locator(".pf-sq")).toHaveCount(n);
  await expect(page.locator(".pf-sq.done")).toHaveCount(0);
});

test("les chiffres suivent la progression sauvegardée", async ({ page }) => {
  await seed(
    page,
    { "poo-1": { best: 1240, stars: 3, plays: 2 }, "poo-2": { best: 800, stars: 1, plays: 1 }, "git-1": { best: 950, stars: 0, plays: 1 } },
    { poo: ["INHERITANCE", "CLASS"], git: ["COMMIT"] },
  );
  await page.goto("./#/stats");
  await expect(page.locator(".st-count")).toHaveText(`3/${everyGrid().length} grilles · 4/${everyGrid().length * 3} checks`);
  const poo = page.locator('.st-item[data-theme="poo"] .pf-sq');
  await expect(poo.nth(0)).toHaveClass(/s3/);
  const second = levelIds("poo", 1).length; // les cases suivent les niveaux, puis les grilles
  await expect(poo.nth(second)).toHaveClass(/s1/);
  await expect(poo.nth(second + 1)).not.toHaveClass(/done/);
  await expect(page.locator('.st-item[data-theme="git"] .pf-sq').first()).toHaveClass(/done s0|s0 done|s0.*done/);
});
