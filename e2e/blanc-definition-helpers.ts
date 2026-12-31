import { expect, type Page } from "@playwright/test";
import { loadGrid, open, ordered, selectWord, typeWord } from "./helpers";

// Le trou « ___ » d'une définition se remplit avec les lettres de la grille
const g = loadGrid("git", 1);
const w = ordered(g).find((x) => x.clue.includes("___"))!;

export async function fillingBlank(page: Page) {
  await open(page, g);
  await selectWord(page, g, w);
  const dashes = page.locator(".cluebar .trou i");
  await expect(dashes).toHaveCount(w.answer.length);
  const letters = async () => (await dashes.allTextContents()).join("").replace(/\s/g, "");
  const before = await letters();
  await page.keyboard.type(w.answer.slice(0, 2));
  await expect.poll(letters).not.toBe(before);
  await typeWord(page, g, w);
  await expect.poll(letters).toBe(w.answer);
  await page.keyboard.press("Enter");
  // la barre reste sur le mot validé
  const trou = page.locator(".cluebar .trou");
  await expect(trou).toHaveClass(/\bok\b/);
  await expect(trou).toHaveAccessibleName(w.answer);
}
