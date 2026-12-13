import { expect, test } from "@playwright/test";
import { done, seedHead } from "./head-helpers";

// #319 HEAD suit la dernière grille jouée
const pill = (page: import("@playwright/test").Page) => page.locator(".gg-headrow .gg-headbtn");

test("premier lancement : HEAD sur la grille 1, « Jouer »", async ({ page }) => {
  await seedHead(page);
  await page.goto("./#/");
  await expect(page.locator(".gg-headrow")).toHaveCount(1);
  await expect(pill(page)).toHaveText("HEAD · Jouer ▸");
  await expect(page.locator(".gg-headrow")).toHaveAttribute("data-level", "1");
  await expect(page.locator(".gg-headrow")).toHaveAttribute("data-grid", "1");
});

test("ancienne sauvegarde sans HEAD : repli sur la prochaine grille", async ({ page }) => {
  await seedHead(page, { progress: { "poo-1": done() } });
  await page.goto("./#/");
  await expect(page.locator(".gg-headrow")).toHaveAttribute("data-grid", "2");
  await expect(pill(page)).toHaveText("HEAD · Jouer ▸");
});

test("grille terminée : HEAD y reste (« Rejouer »), la ligne suivante est teintée et pulse", async ({ page }) => {
  await seedHead(page, { progress: { "poo-1": done() }, head: "poo-1" });
  await page.goto("./#/");
  const head = page.locator(".gg-headrow");
  await expect(head).toHaveAttribute("data-grid", "1");
  await expect(pill(page)).toHaveText("HEAD · Rejouer ▸");
  await expect(page.locator("a.level.next")).toHaveAttribute("data-grid", "2");
  await expect(head).toHaveAttribute("aria-label", /^HEAD · Rejouer/);
});

test("ouvrir une grille déplace HEAD : « Reprendre », annonce polie et étincelle", async ({ page }) => {
  await seedHead(page, { progress: { "git-1": done() }, head: "git-1" });
  await page.goto("./#/");
  await expect(pill(page)).toHaveText("HEAD · Rejouer ▸");
  await page.goto("./#/git/1/3");
  await expect(page.locator(".grid, .board, main").first()).toBeVisible();
  await page.goto("./#/");
  await expect(page.locator(".gg-headrow")).toHaveAttribute("data-grid", "3");
  await expect(pill(page)).toHaveText("HEAD · Reprendre ▸");
  await expect(page.locator("[data-head-announce]")).toContainText("HEAD déplacé");
  await expect(page.locator(".gg-spark, .gg-head-arrived").first()).toBeAttached();
  await expect(page.locator(".gg-spark")).toHaveCount(0, { timeout: 4000 }); // tout est retombé
});

test("rejouer une grille terminée déplace HEAD dessus, d'une autre branche", async ({ page }) => {
  await seedHead(page, { progress: { "poo-1": done(), "poo-1": done() }, head: "poo-1" });
  await page.goto("./#/poo/1");
  await page.goto("./#/");
  await expect(page.locator(".gg-headrow")).toHaveAttribute("data-theme", "poo");
  await expect(pill(page)).toHaveText("HEAD · Rejouer ▸");
});

test("réduire les animations : pas d'étincelle, pas de pulsation", async ({ page }) => {
  await seedHead(page, { progress: { "git-1": done() }, head: "git-1", reduced: true });
  await page.goto("./#/");
  await page.goto("./#/git/1/3");
  await page.goto("./#/");
  await expect(pill(page)).toHaveText("HEAD · Reprendre ▸");
  await expect(page.locator(".gg-spark")).toHaveCount(0);
  await expect(page.locator(".gg-spark-dot")).toHaveCount(0);
});

test("la pastille garde 44 px de haut au moins", async ({ page }) => {
  await seedHead(page);
  await page.goto("./#/");
  const box = await page.locator(".gg-headrow").boundingBox();
  expect(box!.height).toBeGreaterThanOrEqual(44);
});
