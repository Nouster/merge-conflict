import { expect, test } from "@playwright/test";
import { allGrids } from "./helpers";

// #80 Accueil en git graph
const seed = (page: import("@playwright/test").Page, progress: Record<string, unknown>) =>
  page.addInitScript((p) => {
    sessionStorage.setItem("merge-conflict:intro-seen", "1");
    localStorage.setItem("merge-conflict:progress:v1", JSON.stringify(p));
  }, progress);

test("un commit (lien) par grille jouable, tout à jouer pour un nouveau joueur", async ({ page }) => {
  await seed(page, {});
  await page.goto("./#/");
  const levels = page.locator(".gitgraph a.level");
  await expect(levels).toHaveCount(allGrids().length);
  await expect(page.locator(".gitgraph a.level.done")).toHaveCount(0);
  await expect(page.locator(".gg-merge")).toHaveCount(0);
  const first = page.locator(".gitgraph a.level.next");
  await expect(first).toHaveCount(1);
  await expect(first).toContainText("niveau 1 · ");
  await expect(first).toContainText("Commencer ici");
  await expect(first).toHaveAttribute("href", "#/poo/1");
  await expect(page.locator(".gg-lines")).toHaveAttribute("aria-hidden", "true");
});

test("niveaux finis, merge de la branche et prochain niveau à jouer", async ({ page }) => {
  await seed(page, {
    "poo-1": { best: 1615, stars: 3, plays: 1 },
    "poo-2": { best: 1340, stars: 2, plays: 1 },
    "poo-3": { best: 980, stars: 2, plays: 2 },
    "git-1": { best: 1120, stars: 2, plays: 1 },
  });
  await page.goto("./#/");
  await expect(page.locator(".gitgraph a.level.done")).toHaveCount(4);
  const poo1 = page.locator('.gitgraph a.level[href="#/poo/1"]');
  await expect(poo1).toContainText("record 1615");
  await expect(poo1.locator(".stars")).toHaveText("★★★");
  const merge = page.locator(".gg-merge");
  await expect(merge).toHaveCount(1);
  await expect(merge).toContainText("feature/poo");
  await expect(merge).toContainText("✓ merged");
  const next = page.locator(".gitgraph a.level.next");
  await expect(next).toHaveAttribute("href", "#/git/2");
  await expect(next).toContainText("À jouer");
  await next.click();
  await expect(page).toHaveURL(/#\/git\/2$/);
  await expect(page.locator(".grid")).toBeVisible();
});
