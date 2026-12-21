import { expect, test, type Page } from "@playwright/test";
import { loadGrid, openThemes } from "./helpers";

// #374 Branches pliables : départ d'un joueur sans état de pliage enregistré
const done = JSON.stringify({ init: "done", hintsOff: true, tips: [], met: [], read: [] });
export function pliage() {
test.use({ storageState: { cookies: [], origins: [{ origin: "http://localhost:4173", localStorage: [{ name: "merge-conflict:onboarding:v1", value: done }] }] } });

// l'intro d'ouverture (dialogue plein écran) est déjà vue
test.beforeEach(({ page }) => page.addInitScript(() => sessionStorage.setItem("merge-conflict:intro-seen", "1")));

const head = (page: Page, id: string) => page.locator(`.gg-bhead[data-head="${id}"] button`);
const rows = (page: Page, id: string) => page.locator(`.gitgraph [data-theme="${id}"][data-level]`);
const first = openThemes()[0];
const other = openThemes()[1];

test("seule la branche de HEAD est dépliée ; chaque branche se plie et garde son état", async ({ page }) => {
  await page.goto("./");
  await expect(head(page, first)).toHaveAttribute("aria-expanded", "true");
  await expect(head(page, other)).toHaveAttribute("aria-expanded", "false");
  await expect(head(page, other)).toContainText("niveaux");
  await expect(rows(page, other)).toHaveCount(0);
  await head(page, other).click();
  await expect(head(page, other)).toHaveAttribute("aria-expanded", "true");
  await expect(head(page, other)).toContainText("notions");
  await expect(rows(page, other).first()).toBeVisible();
  await page.reload();
  await expect(head(page, other)).toHaveAttribute("aria-expanded", "true");
  await head(page, other).click();
  await expect(rows(page, other)).toHaveCount(0);
});

test("tout plier puis tout déplier, avec le message git stash", async ({ page }) => {
  await page.goto("./");
  await page.getByRole("button", { name: "Tout plier" }).click();
  await expect(page.locator(".stash-toast")).toHaveText("git stash");
  await expect(page.locator(".gg-bhead button[aria-expanded='true']")).toHaveCount(0);
  await page.getByRole("button", { name: "Tout déplier" }).click();
  await expect(page.locator(".stash-toast")).toHaveText("git stash pop");
  await expect(page.locator(".gg-bhead button[aria-expanded='false']")).toHaveCount(0);
});

test("une grille gagnée dans une branche pliée la déplie toute seule", async ({ page }) => {
  await page.goto("./");
  await expect(head(page, other)).toHaveAttribute("aria-expanded", "false");
  const id = loadGrid(other, 1).id;
  await page.evaluate((g) => localStorage.setItem("merge-conflict:progress:v1", JSON.stringify({ [g]: { stars: 3, best: 100, plays: 1 } })), id);
  await page.reload();
  await expect(head(page, other)).toHaveAttribute("aria-expanded", "true");
});

test("animations réduites et petit écran : on plie sans défilement horizontal", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.setViewportSize({ width: 360, height: 740 });
  await page.goto("./");
  await head(page, other).click();
  await expect(head(page, other)).toHaveAttribute("aria-expanded", "true");
  expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(0);
  await head(page, other).click();
  await expect(rows(page, other)).toHaveCount(0);
});
}
