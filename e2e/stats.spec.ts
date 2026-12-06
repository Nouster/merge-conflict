import { expect, test } from "@playwright/test";
import { allGrids, ficheCount, openThemes } from "./helpers";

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

const tile = (page: import("@playwright/test").Page, cls: string) => page.locator(`.pf-tile.${cls} strong`);

test("nouveau joueur : tout à zéro, une case vide par niveau", async ({ page }) => {
  await seed(page, {}, {});
  await page.goto("./#/profil");
  const n = allGrids().length;
  await expect(tile(page, "t-grids")).toHaveText(`0/${n}`);
  await expect(tile(page, "t-stars")).toHaveText(`0/${n * 3}`);
  await expect(tile(page, "t-notions")).toHaveText(`0/${ficheCount()}`);
  await expect(tile(page, "t-best")).toHaveText("0");
  await expect(page.locator(".pf-crow")).toHaveCount(openThemes().length);
  await expect(page.locator(".pf-sq")).toHaveCount(n);
  await expect(page.locator(".pf-sq.done")).toHaveCount(0);
});

test("les chiffres suivent la progression sauvegardée", async ({ page }) => {
  await seed(
    page,
    { "poo-1": { best: 1240, stars: 3, plays: 2 }, "poo-2": { best: 800, stars: 1, plays: 1 }, "git-1": { best: 950, stars: 0, plays: 1 } },
    { poo: ["HERITAGE", "CLASSE"], git: ["COMMIT"] },
  );
  await page.goto("./#/profil");
  await expect(tile(page, "t-grids")).toHaveText(`3/${allGrids().length}`);
  await expect(tile(page, "t-stars")).toHaveText(`4/${allGrids().length * 3}`);
  await expect(tile(page, "t-notions")).toHaveText(`3/${ficheCount()}`);
  await expect(tile(page, "t-best")).toContainText("240");
  const poo = page.locator('.pf-crow[data-theme="poo"] .pf-sq');
  await expect(poo.nth(0)).toHaveClass(/s3/);
  await expect(poo.nth(1)).toHaveClass(/s1/);
  await expect(poo.nth(2)).not.toHaveClass(/done/);
  await expect(page.locator('.pf-crow[data-theme="git"] .pf-sq').first()).toHaveClass(/done s0|s0 done|s0.*done/);
});
