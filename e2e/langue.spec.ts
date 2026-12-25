import { expect, test, type Page } from "@playwright/test";
import { everyGrid } from "./helpers";

// #526 Socle multilingue : un joueur français d'avant les langues retrouve tout, à l'octet près
const P = "merge-conflict:";
const rec = (best: number, stars = 3, plays = 1) => ({ best, stars, plays });
const word = (how: string | null) => ({ last: "2026-12-20T10:00:00.000Z", how, seen: 2, errors: 1 });

/** La progression telle que la v2.4.0 l'écrit. */
const SAVE: Record<string, unknown> = {
  "progress:v1": { "git-1": rec(3000), "git-1-2": rec(4100, 2, 3), "poo-1": rec(2000, 1) },
  "points-history:v1": [
    { id: "b", at: 2000, grid: "git-1-2", pts: 1100, from: 3000 },
    { id: "a", at: 1000, grid: "git-1", pts: 3000 },
  ],
  "points-seen:v1": { "git-1": 3000, "git-1-2": 4100, "poo-1": 2000 },
  "notions:v1": { git: ["COMMIT", "BRANCHE", "DEPOT", "PUSH", "PULL"], poo: ["CLASSE"] },
  "notions-read:v1": { git: ["COMMIT", "BRANCHE"] },
  "word-history:v1": { "git:COMMIT": word("solo"), "git:BRANCHE": word("token"), "poo:CLASSE": word(null) },
  "defis:v1": { cards: { "git/COMMIT": { seen: [0], tested: true } }, tested: 1, bonus: 0, hinted: true, failNoted: false },
};
const KEPT = Object.keys(SAVE);

const seed = (page: Page, extra: Record<string, string> = {}) =>
  page.addInitScript(
    ([p, save, raw]) => {
      sessionStorage.setItem("merge-conflict:intro-seen", "1");
      if (localStorage.getItem("test-seeded")) return;
      localStorage.setItem("test-seeded", "1");
      for (const [k, v] of Object.entries(save)) localStorage.setItem(p + k, JSON.stringify(v));
      for (const [k, v] of Object.entries(raw)) localStorage.setItem(p + k, v);
    },
    [P, SAVE, { "head:v1": "git-1-2", "grade-seen:v2": "0", ...extra }] as const,
  );
const stored = (page: Page) => page.evaluate(([p, keys]) => Object.fromEntries(keys.map((k) => [k, JSON.parse(localStorage.getItem(p + k)!)])), [P, KEPT] as const);

/** Fait le tour des écrans qui lisent la progression. */
async function tour(page: Page) {
  await page.goto("./#/");
  await expect(page.locator("html")).toHaveAttribute("lang", "fr");
  await expect(page.locator(".ab-rank")).toHaveText("Stagiaire · v1.0.1");
  await page.locator(".ab-me").click();
  await expect(page.locator(".ab-menu")).toContainText(`3/${everyGrid().length}`);
  await page.goto("./#/stats");
  await expect(page.locator(".st-num")).toHaveText(/^9\s100$/);
  await expect(page.locator(".st-count")).toHaveText(`3/${everyGrid().length} grilles · 6/${everyGrid().length * 3} checks`);
  await expect(page.locator(".st-plus")).toHaveCount(0);
  await page.getByRole("tab", { name: "Historique" }).click();
  await expect(page.locator(".st-hist .st-row")).toHaveCount(2);
  await page.goto("./#/notions");
  await expect(page.locator(".np-boardbox")).toBeVisible();
  expect(await stored(page)).toEqual(SAVE);
}

test("la progression française d'avant est intacte, et rien n'annonce une autre langue", async ({ page }) => {
  await seed(page);
  await tour(page);
  expect(await page.evaluate((k) => localStorage.getItem(k), `${P}lang:v1`)).toBeNull();
});

test("une langue fermée enregistrée sur l'appareil est ignorée : le jeu reste en français", async ({ page }) => {
  await seed(page, { "lang:v1": "en" });
  await tour(page);
});
