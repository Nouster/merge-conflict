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

test("#49 sur ordinateur, le bouton s'appelle « commit » aux niveaux 1-2 et « git merge » au niveau 3", async ({ page }) => {
  await open(page, g1);
  await expect(page.getByRole("button", { name: "commit ⏎" })).toBeVisible();
  await open(page, loadGrid("poo", 2));
  await expect(page.getByRole("button", { name: "commit ⏎" })).toBeVisible();
  await open(page, loadGrid("poo", 3));
  await expect(page.getByRole("button", { name: "git merge" })).toBeVisible();
  await expect(page.locator(".keyboard")).toBeHidden();
});

test("#50 « Linter le mot » : absent au niveau 1, présent et utile aux niveaux 2 et 3", async ({ page }) => {
  await open(page, g1);
  await expect(page.locator(".tools")).not.toContainText(/Vérifier|Linter/);
  for (const level of [2, 3]) {
    const g = loadGrid("poo", level);
    await open(page, g);
    const w = g.words[0];
    await selectWord(page, g, w);
    await page.keyboard.type(w.answer[0] + (w.answer[1] === "Z" ? "Y" : "Z")); // 1 juste, 1 fausse
    const lint = page.getByRole("button", { name: /^Linter le mot/ });
    await lint.click();
    const cs = cellsOf(w);
    await expect(cell(page, ...cs[0])).toHaveClass(/correct/);
    await expect(cell(page, ...cs[1])).toHaveClass(/wrong/);
    expect(await stat(page, "erreurs")).toBe(0);
  }
});

test("#24 juste après un message d'erreur, les jetons restent cliquables", async ({ page }) => {
  await open(page, g1);
  const w = g1.words[0];
  await selectWord(page, g1, w);
  await page.keyboard.type(w.answer[0]);
  await page.keyboard.press("Enter");                        // mot incomplet → message
  const toast = page.locator(".toast");
  await expect(toast).toBeVisible();
  const reveal = page.getByRole("button", { name: /^Révéler la lettre/ });
  // le message ne recouvre pas le bouton
  const [t, b] = [(await toast.boundingBox())!, (await reveal.boundingBox())!];
  expect(t.y + t.height <= b.y || b.y + b.height <= t.y).toBe(true);
  await reveal.click({ timeout: 1000 });                     // pas besoin d'attendre 6 s
  await expect(cell(page, ...cellsOf(w)[1]).locator(".letter")).toHaveText(w.answer[1]);
});
