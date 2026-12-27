// #449 Les points volent vers le score (mot juste) ; au merge final, les lettres remplissent les cases jaunes.
import { expect, test } from "@playwright/test";
import { cell, guessMystery, loadGrid, open, ordered, score, solveWord, stat } from "./helpers";

const g = loadGrid("poo", 1);
const ptsOf = (answer: string) => 25 + 5 * answer.length; // #633 niveau 1

test("mot juste : 10 icônes Git volent vers le score, qui ne monte qu'à leur arrivée", async ({ page }) => {
  const w = ordered(g)[0];
  await open(page, g);
  await solveWord(page, g, w);
  await expect(page.locator(".pfx-tag")).toContainText(`+${ptsOf(w.answer)}`);
  await expect(page.locator(".pfx-sq")).toHaveCount(10);
  expect(await stat(page, "score")).toBe(0);
  expect(await score(page)).toBe(ptsOf(w.answer));
  await expect(page.locator(".pfx")).toHaveCount(0);
});

test("merge final : les lettres remplissent les cases jaunes, sans pénalité sur les mots", async ({ page }) => {
  const [r, c] = g.mystery.cells[0];
  const answer = g.mystery.answer;
  await open(page, g);
  // une lettre fausse déjà tapée dans une case jaune : elle est remplacée
  await cell(page, r, c).click();
  await page.keyboard.type(answer[0] === "Z" ? "Y" : "Z");
  await guessMystery(page, answer, { wait: false }); // la fête se joue avant la carte du merge final
  for (const [i, [y, x]] of g.mystery.cells.entries()) {
    await expect(cell(page, y, x)).toContainText(answer[i]);
    await expect(cell(page, y, x)).toHaveClass(/locked/);
  }
  await expect(page.locator(".pfx-br")).toHaveCount(answer.length + 1);
  await expect(page.locator(".pfx-tag.gold")).toContainText("merged +");
  const bonus = await score(page);
  expect(bonus).toBeGreaterThan(900);
  // les mots ne sont pas validés tout seuls, et gardent leurs points entiers
  await expect(page.locator(".clue-list li.done")).toHaveCount(0);
  await expect(page.locator("html")).not.toHaveClass(/merge-cine/, { timeout: 15_000 }); // carte refermée : retour à la grille
  const crossed = g.words.find((w) => [...w.answer].some((_, i) => (w.dir === "across" ? w.row === r && w.col + i === c : w.col === c && w.row + i === r)))!;
  await solveWord(page, g, crossed);
  await expect(page.locator(".clue-list li.done")).toHaveCount(1);
  expect(await score(page)).toBe(bonus + ptsOf(crossed.answer));
  await expect(page.locator(".stats .hc-err strong")).toHaveText("0");
});

test.describe("animations réduites", () => {
  test.use({ reducedMotion: "reduce" });

  test("ni icônes ni branches : le score change directement, les cases jaunes sont remplies", async ({ page }) => {
    const w = ordered(g)[0];
    await open(page, g);
    await solveWord(page, g, w);
    await expect(page.locator(".stats .stat strong").first()).toHaveText(String(ptsOf(w.answer)), { timeout: 300 });
    await guessMystery(page, g.mystery.answer);
    await expect(page.locator(".pfx")).toHaveCount(0);
    const [r, c] = g.mystery.cells[0];
    await expect(cell(page, r, c)).toContainText(g.mystery.answer[0]);
  });
});
