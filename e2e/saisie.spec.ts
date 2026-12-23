import { expect, test } from "@playwright/test";
import { cell, loadGrid, open, selectWord, solveWord, stat } from "./helpers";

// Finitions interface (#47 à #50) : saisie et validation
const g1 = loadGrid("poo", 1);
const cellsOf = (w: { row: number; col: number; dir: string; answer: string }) =>
  [...w.answer].map((_, i) => (w.dir === "across" ? [w.row, w.col + i] : [w.row + i, w.col]) as [number, number]);

/** Un mot B qui croise un mot A au milieu (ni première ni dernière lettre de B). */
function crossing() {
  for (const a of g1.words)
    for (const b of g1.words) {
      if (a === b || a.dir === b.dir) continue;
      const ca = cellsOf(a).map(String);
      const i = cellsOf(b).findIndex((c) => ca.includes(String(c)));
      if (i > 0 && i < b.answer.length - 1) return { a, b, i };
    }
  throw new Error("pas de croisement au milieu d'un mot");
}

test("#48 effacer saute la lettre déjà validée en un seul appui", async ({ page }) => {
  const { a, b, i } = crossing();
  await open(page, g1);
  await solveWord(page, g1, a);
  await selectWord(page, g1, b);
  await page.keyboard.type(b.answer.slice(0, i + 1)); // jusqu'à la lettre verrouillée comprise
  const cells = cellsOf(b);
  await expect(cell(page, ...cells[i - 1]).locator(".letter")).toHaveText(b.answer[i - 1]);
  await page.keyboard.press("Backspace");
  await expect(cell(page, ...cells[i - 1]).locator(".letter")).toHaveText("");
  await expect(cell(page, ...cells[i]).locator(".letter")).toHaveText(b.answer[i]); // la lettre validée reste
  await expect(cell(page, ...cells[i - 1])).toHaveClass(/selected/);
});

test("#49 sur ordinateur, le bouton s'appelle « commit » à tous les niveaux", async ({ page }) => {
  for (const level of [1, 2, 3]) {
    await open(page, loadGrid("poo", level));
    await expect(page.getByRole("button", { name: "commit ⏎" })).toBeVisible();
  }
  await expect(page.locator(".keyboard")).toBeHidden();
});

test("#24 juste après un message d'erreur, les jokers restent cliquables", async ({ page }) => {
  await open(page, g1);
  const w = g1.words[0];
  await selectWord(page, g1, w);
  await page.keyboard.type(w.answer[0]);
  await page.keyboard.press("Enter"); // mot incomplet → message
  await expect(page.locator(".toast")).toBeVisible();
  await page.locator(".dbg-btn").click({ timeout: 1000 }); // pas besoin d'attendre 6 s
  await page.locator(".dbg-item", { hasText: "Lettre" }).click({ timeout: 1000 });
  await expect(cell(page, ...cellsOf(w)[1]).locator(".letter")).toHaveText(w.answer[1]);
});
