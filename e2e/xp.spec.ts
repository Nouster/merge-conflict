import { readdirSync } from "node:fs";
import { expect, test, type Page } from "@playwright/test";
import { guessMystery, loadGrid, open, playable, solveWord } from "./helpers";
import { AT } from "./examen-helpers";

// #661 Écran d'XP après une grille, puis la carrière repliée en carte sur l'écran de fin
const g = loadGrid("poo", 1);

// La séquence est coupée pour les autres tests : ici on la remet
test.beforeEach(({ page }) => page.addInitScript(() => localStorage.removeItem("merge-conflict:xp-screen:v1")));

async function finish(page: Page) {
  await open(page, g);
  await guessMystery(page, g.mystery.answer);
  for (const w of playable(g)) await solveWord(page, g, w);
}

test("des notions gagnées : l'écran passe d'un appui, la carte se déplie et se replie", async ({ page }) => {
  await finish(page);
  const xp = page.locator(".xp-screen");
  await expect(xp).toBeVisible({ timeout: 20_000 });
  await xp.getByRole("button", { name: "Passer" }).click();
  const card = page.locator("dialog.end .xp-card");
  await expect(card).toBeVisible();
  await expect(card.locator(".xp-chips li").last()).toHaveText(/^\+\d+ notions$/);
  await expect(card.locator(".xp-open > .chev:not(.up)")).toHaveCount(1);
  await card.getByRole("button", { name: "Déplier la carrière" }).click();
  await expect(page.locator(".xp-fold > .chev.up")).toHaveCount(1);
  await expect(page.locator(".xp-screen.open .xp-name")).toHaveCount(13);
  await page.getByRole("button", { name: "Replier", exact: true }).click();
  await expect(page.locator(".xp-screen")).toHaveCount(0);
});

test("la séquence se termine seule", async ({ page }) => {
  await finish(page);
  await expect(page.locator(".xp-screen .xp-gain")).toContainText("notions", { timeout: 20_000 });
  await expect(page.locator("dialog.end .xp-card")).toBeVisible({ timeout: 15_000 });
});

test("examen déjà annoncé (#690) : le bouton d'examen est dans la carte en or, une seule fois", async ({ page }) => {
  const known = readdirSync("content/fiches/git").map((f) => f.replace(/\.md$/, "").toUpperCase()).slice(0, AT[1] - 5);
  await page.addInitScript((words) => {
    localStorage.setItem("merge-conflict:grade-seen:v2", "0");
    localStorage.setItem("merge-conflict:exams:v1", "{}");
    localStorage.setItem("merge-conflict:notions:v1", JSON.stringify({ git: words }));
    const help = JSON.parse(localStorage.getItem("merge-conflict:onboarding:v1")!);
    localStorage.setItem("merge-conflict:onboarding:v1", JSON.stringify({ ...help, met: ["exam:1.0"] }));
  }, known);
  await finish(page);
  await page.getByRole("button", { name: "Passer" }).click({ timeout: 20_000 });
  const end = page.locator("dialog.end");
  await expect(end.locator(".xp-card button.exam-pill")).toHaveAccessibleName(/^Tenter l'examen Alternant·e/);
  await expect(end.locator(".xp-card")).toHaveClass(/ready/);
  await expect(end.locator(".end-next")).toContainText("git switch");
  await expect(end.locator("button.exam-pill")).toHaveCount(1);
});

test("animations réduites : pas de séquence, la carte tout de suite", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await finish(page);
  await expect(page.locator("dialog.end .xp-card")).toBeVisible({ timeout: 20_000 });
  await expect(page.locator(".xp-screen")).toHaveCount(0);
});

test("rien de nouveau : pas de séquence, la carte montre quand même où on en est", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.addInitScript((words) => localStorage.setItem("merge-conflict:notions:v1", JSON.stringify({ poo: words })), [...g.words.map((w) => w.answer), g.mystery.answer]);
  await finish(page);
  await expect(page.locator("dialog.end")).toBeVisible({ timeout: 20_000 });
  await expect(page.locator("dialog.end .xp-card")).toContainText("notions");
  await expect(page.locator(".xp-chips")).toHaveCount(0);
});
