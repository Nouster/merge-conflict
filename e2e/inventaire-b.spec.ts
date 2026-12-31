import { expect, test, type Page } from "@playwright/test";
import { loadGrid, open, ordered, score, solveWord } from "./helpers";
import { playToEnd } from "./classement-helpers";

// Inventaire des incohérences, lot b

const seed = (page: Page, entries: Record<string, unknown>) =>
  page.addInitScript((e) => {
    sessionStorage.setItem("merge-conflict:intro-seen", "1");
    for (const [k, v] of Object.entries(e)) localStorage.setItem(`merge-conflict:${k}`, JSON.stringify(v));
  }, entries);

test("un ancien record à 0 n'est pas un record battu", async ({ page }) => {
  await seed(page, { "points-history:v1": [{ id: "a", at: 1, grid: "git-1", pts: 4000, from: 0 }], "progress:v1": { "git-1": { best: 4000, plays: 2 } } });
  await page.goto("./#/stats");
  await page.getByRole("tab", { name: "Historique" }).click();
  await expect(page.locator(".st-hist .st-row small").first()).toHaveText("première partie");
});

test("première partie d'une grille : pas de badge record", async ({ page }) => {
  const g = loadGrid("poo", 1);
  await open(page, g);
  await playToEnd(page, g);
  await expect(page.locator(".end-record")).toHaveCount(0);
});

test("la flèche ‹ d'un écran ramène à l'onglet d'où l'on vient", async ({ page }) => {
  await seed(page, {});
  await page.goto("./#/notions");
  await page.evaluate(() => (location.hash = "#/reglages"));
  await page.locator(".appnav .back").click();
  await expect(page).toHaveURL(/#\/notions$/);
});

test("Réglages : la remise à zéro dit aussi le grade et le Daily", async ({ page }) => {
  await seed(page, {});
  await page.goto("./#/reglages");
  await expect(page.locator(".pf-danger small")).toContainText("Records, checks, notions, grade, semaines Daily et puces du Setup");
});

test("git log : les points des commits font le score, cascade comprise", async ({ page }) => {
  const g = loadGrid("poo", 1);
  await open(page, g);
  for (const w of ordered(g).slice(0, 10)) await solveWord(page, g, w);
  const points = await page.locator(".log .commit .pts").allTextContents();
  expect(points).toHaveLength(10);
  expect(points.reduce((n, t) => n + Number(t.replace(/\D/g, "")), 0)).toBe(await score(page));
});

test("la nouvelle piste ne touche ni la définition ni les pastilles, et part avec la grille", async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 800 });
  await open(page, loadGrid("sql", 1));
  const toast = page.locator(".track-toast");
  await expect(toast).toBeVisible({ timeout: 20_000 });
  const a = (await toast.boundingBox())!;
  for (const other of await page.locator(".cluebar, .topbar .hc").all()) {
    const b = (await other.boundingBox())!;
    expect(a.x + a.width <= b.x || b.x + b.width <= a.x || a.y + a.height <= b.y || b.y + b.height <= a.y).toBe(true);
  }
  await page.evaluate(() => (location.hash = "#/"));
  await expect(toast).toHaveCount(0);
});
