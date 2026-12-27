// #699 Merge final trouvé, toutes les lettres posées : les mots remplis par leurs croisements se valident seuls et la grille se termine
import { expect, test, type Page } from "@playwright/test";
import { guessMystery, loadGrid, loadGridK, open, playable, solveWord } from "./helpers";
import type { Grid } from "../src/types";

const SAVES = "merge-conflict:grid-saves:v1";
const done = (page: Page) => page.locator(".clue-list li.done");
/** Les cascades des derniers mots, puis la fête de fin, passent avant l'écran de fin. */
const expectEnd = (page: Page) => expect(page.locator("dialog.end")).toBeVisible({ timeout: 40_000 });

/** Trouve tous les mots sauf ceux-ci, dont chaque lettre appartient aussi à un autre mot. */
async function solveAllBut(page: Page, g: Grid, last: string[]) {
  const rest = playable(g).filter((w) => !last.includes(w.answer));
  expect(rest).toHaveLength(g.words.length - last.length);
  for (const w of rest) await solveWord(page, g, w);
}

export function closeOutTests() {
  test("merge final déjà trouvé : FOR, rempli par ses croisements, se valide seul et la grille se termine", async ({ page }) => {
    const g = loadGrid("poo", 1);
    await open(page, g);
    await guessMystery(page, g.mystery.answer);
    await solveAllBut(page, g, ["FOR"]);
    await expect(done(page)).toHaveCount(g.words.length);
    await expectEnd(page);
  });

  test("merge final trouvé en dernier : les deux mots restants se valident l'un après l'autre", async ({ page }) => {
    const g = loadGridK("poo", 1, 5);
    await open(page, g);
    await solveAllBut(page, g, ["GET", "BYTE"]);
    // sans le merge final, le joueur garde la main : cascade à choisir, bonus du merge en avance
    await page.waitForTimeout(4000);
    await expect(done(page)).toHaveCount(g.words.length - 2);
    await guessMystery(page, g.mystery.answer, { wait: false });
    await expect(done(page)).toHaveCount(g.words.length, { timeout: 30_000 });
    await expectEnd(page);
  });

  test("partie gardée dans cet état : la reprise termine la grille", async ({ page }) => {
    const g = loadGrid("poo", 1);
    await open(page, g);
    await solveAllBut(page, g, ["FOR"]);
    await page.goto("./#/");
    await expect(page.locator(".gitgraph")).toBeVisible();
    await page.evaluate(([key, id]) => {
      const saves = JSON.parse(localStorage.getItem(key)!);
      saves[id].mysteryFound = true;
      localStorage.setItem(key, JSON.stringify(saves));
    }, [SAVES, g.id]);
    await open(page, g);
    await expectEnd(page);
  });
}
