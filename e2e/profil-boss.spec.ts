import { readdirSync } from "node:fs";
import { expect, test } from "@playwright/test";

// #661 Profil : les boss sur la ligne, les 5 dernières notions et leur fiche courte
const words = ["ABSTRACTION", "CLASS", "STATIC", "INTERFACE", "RETURN", "PUBLIC"];

test("5 dernières notions, feuille ouverte puis fermée, fiche, compteur avec unité", async ({ page }) => {
  await page.addInitScript((list) => {
    sessionStorage.setItem("merge-conflict:intro-seen", "1");
    localStorage.setItem("merge-conflict:notions:v1", JSON.stringify({ poo: list }));
    localStorage.setItem("merge-conflict:word-history:v1", JSON.stringify(Object.fromEntries(list.map((w, i) => [`poo:${w}`, { last: `2026-01-0${i + 1}T00:00:00.000Z`, how: "solo", seen: 1, errors: 0 }]))));
  }, words);
  await page.goto("./#/profil");
  const rows = page.locator(".cl-commit");
  await expect(rows).toHaveCount(5);
  await expect(rows.first()).toContainText("PUBLIC");
  await expect(rows.first().locator(".gitshow")).toHaveText("git show");
  await expect(page.locator(".cl-boss.next")).toContainText("notions");
  const sheet = page.locator(".word-sheet");
  await rows.first().click();
  await expect(sheet).toContainText("niveau");
  await sheet.getByRole("button", { name: "Fermer" }).click();
  await expect(sheet).toHaveCount(0);
  await rows.first().click();
  await page.keyboard.press("Escape");
  await expect(sheet).toHaveCount(0);
  await rows.first().click();
  await sheet.getByRole("button", { name: "Ouvrir la fiche" }).click();
  await expect(page.locator(".fiche-body")).toBeVisible();
});

test("seuil atteint : le bouton d'examen est à côté du boss", async ({ page }) => {
  await page.addInitScript(() => {
    sessionStorage.setItem("merge-conflict:intro-seen", "1");
    localStorage.setItem("merge-conflict:grade-seen:v2", "0");
    localStorage.setItem("merge-conflict:exams:v1", "{}");
  });
  await page.addInitScript((list) => localStorage.setItem("merge-conflict:notions:v1", JSON.stringify({ git: list })), readdirSync("content/fiches/git").slice(0, 60).map((f) => f.replace(/\.md$/, "").toUpperCase()));
  await page.goto("./#/profil");
  await expect(page.locator(".career-step.cur button.exam-pill")).toHaveAccessibleName(/^Tenter l'examen Alternant·e/);
});
