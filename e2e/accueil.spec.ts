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

// #81 HEAD et panneau de détail
test("ordinateur : le prochain niveau est sélectionné, un clic montre le détail, un second clic lance", async ({ page }) => {
  await seed(page, {});
  await page.goto("./#/");
  const detail = page.locator(".gg-detail");
  await expect(detail).toBeVisible();
  await expect(detail.locator("h3")).toHaveText("Niveau 1 · Les fondations");
  await expect(detail.getByRole("link", { name: "git checkout → Jouer" })).toHaveAttribute("href", "#/poo/1");

  const sql2 = page.locator('.gitgraph a.level[href="#/sql/2"]');
  await sql2.click();
  await expect(page).toHaveURL(/#\/$/);                      // pas de navigation au premier clic
  await expect(sql2).toHaveClass(/sel/);
  await expect(sql2).toHaveAttribute("aria-current", "true");
  await expect(detail.locator("h3")).toHaveText("Niveau 2 · Relier les tables");
  await expect(detail).toContainText("feature/sql");
  await sql2.click();                                          // second clic : on joue
  await expect(page).toHaveURL(/#\/sql\/2$/);
  await expect(page.locator(".grid")).toBeVisible();
});

test("ordinateur : bouton du panneau et clavier (Entrée pour choisir, Entrée pour jouer)", async ({ page }) => {
  await seed(page, {});
  await page.goto("./#/");
  const git3 = page.locator('.gitgraph a.level[href="#/git/3"]');
  await git3.focus();
  await page.keyboard.press("Enter");
  await expect(page.locator(".gg-detail h3")).toHaveText("Niveau 3 · Réparer l'histoire");
  await expect(page).toHaveURL(/#\/$/);
  await page.keyboard.press("Enter");
  await expect(page).toHaveURL(/#\/git\/3$/);

  await page.goto("./#/");
  await page.locator('.gitgraph a.level[href="#/tests/1"]').click();
  await page.locator(".gg-detail .gg-play").click();
  await expect(page).toHaveURL(/#\/tests\/1$/);
});

test("HEAD marque le dernier niveau lancé", async ({ page }) => {
  await seed(page, {});
  await page.goto("./#/patterns/2");
  await expect(page.locator(".grid")).toBeVisible();
  await page.goto("./#/");
  await expect(page.locator(".gg-head")).toHaveCount(1);
  await expect(page.locator('.gitgraph a.level[href="#/patterns/2"] .gg-head')).toHaveText("HEAD");
});
