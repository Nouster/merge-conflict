import { expect, test, type Page } from "@playwright/test";
import { guessMystery, loadGrid, open, openMerge, ordered, pressMerge, score, solveWord } from "./helpers";

// #723 #732 La pull request attend le joueur, le merge final se devine à trous
const g = loadGrid("poo", 1);
const answer = g.mystery.answer;

/** Résout les mots qui allument des cases dorées, sans finir la grille. */
async function findSomeGolds(page: Page) {
  const golds = new Set(g.mystery.cells.map(([r, c]) => `${r},${c}`));
  const word = ordered(g).find((w) => [...w.answer].some((_, i) => golds.has(w.dir === "across" ? `${w.row},${w.col + i}` : `${w.row + i},${w.col}`)) && g.lock?.word !== g.words.indexOf(w))!;
  await solveWord(page, g, word);
}

test("aucune carte sous la grille ; les lettres trouvées sont posées, le gain baisse d'autant", async ({ page }) => {
  await open(page, g);
  await expect(page.locator(".mystery")).toHaveCount(0);
  await openMerge(page);
  await expect(page.locator(".merge-gain")).toHaveText("+3 000 pts".replace(" 000", "\u202f000"));
  await page.keyboard.press("Escape");
  await findSomeGolds(page);
  await openMerge(page);
  const given = page.locator(".merge-bar .slot.given");
  const n = await given.count();
  expect(n).toBeGreaterThan(0);
  const gain = Math.round((3000 * (answer.length - n)) / answer.length);
  await expect(page.locator(".merge-gain")).toContainText(new Intl.NumberFormat("fr-FR").format(gain));
  await expect(page.locator(".merge-chip")).toHaveAttribute("aria-label", new RegExp(`^merge final, ${n} cases? dorées? sur ${g.mystery.cells.length}$`));
});

test("rechargée avant l'appui : la carte revient, le gain n'est payé qu'une fois", async ({ page }) => {
  await open(page, g);
  await openMerge(page);
  await page.keyboard.type(answer);
  await page.keyboard.press("Enter");
  await page.locator(".pr-go").dispatchEvent("click"); // trop tôt : ignoré
  await expect(page.locator(".pr-go")).toBeEnabled();
  await page.reload();
  await expect(page.locator(".pr-card")).toBeVisible();
  await pressMerge(page);
  await expect(page.locator(".pr-card")).toHaveCount(0);
  await expect.poll(() => score(page)).toBe(3000);
});

test("deviné avant la fin : 3 000 + la grille, check « merge anticipé » donné", async ({ page }) => {
  await open(page, g);
  await guessMystery(page, answer);
  for (const w of ordered(g)) await solveWord(page, g, w);
  await expect(page.locator("dialog.end .end-count")).toHaveText("3/3", { timeout: 30_000 });
});
