import { readFileSync } from "node:fs";
import { expect, type Page } from "@playwright/test";
import { guessMystery, loadGrid, open, solveWord } from "./helpers";

const json = (p: string) => JSON.parse(readFileSync(p, "utf8"));
export const maxima = json("src/maxscores.json") as Record<string, number>;
const orders = json("scripts/data/max-score-orders.json") as Record<string, { order: number[] }>;
export const spaced = (n: number) => new Intl.NumberFormat("fr-FR").format(n).replace(/\s/g, " ");

/** #826 La partie parfaite : 5 ◆ en main, merge final à vide, puis les mots dans le meilleur ordre trouvé. */
export async function playBest(page: Page, level: number) {
  const g = loadGrid("git", level);
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.addInitScript(() => localStorage.setItem("merge-conflict:defis:v1", JSON.stringify({ cards: {}, tested: 0, bonus: 4, hinted: false, failNoted: false })));
  await open(page, g);
  await guessMystery(page, g.mystery.answer);
  for (const i of orders[g.id].order) await solveWord(page, g, g.words[i]);
  const end = page.locator("dialog.end");
  await expect(end).toBeVisible({ timeout: 20_000 });
  return { g, end };
}
