// #585 #655 Cherry-pick : parcours communs à l'ordinateur et au téléphone
import { expect, type Page } from "@playwright/test";
import { loadGrid, open, playable, solveWord } from "./helpers";
import type { Grid, Word } from "../src/types";

export const grid = loadGrid("git", 1);
const cellsOf = (w: Word) => [...w.answer].map((_, i) => (w.dir === "across" ? `${w.row},${w.col + i}` : `${w.row + i},${w.col}`));

export const sounds = (page: Page) => page.evaluate(() => (window as unknown as { __mcSound: { events: string[] } }).__mcSound.events);
export const gifts = (page: Page) => page.locator(".cell.gift");
export const overflow = (page: Page) => page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);

/** Trouve des mots dans l'ordre de la liste jusqu'à ce que `seen` apparaisse ; rend ceux qui restent. */
export async function playUntil(page: Page, seen: string, settle = 0): Promise<Word[]> {
  await open(page, grid);
  const words = [...playable(grid)];
  while (words.length > 1) {
    await solveWord(page, grid, words.shift()!);
    if (settle) await page.waitForTimeout(settle);
    if (await page.locator(seen).count()) return words;
  }
  throw new Error(`${seen} n'est jamais apparu`);
}

/** Le mot entouré par le cadre « plus qu'une lettre ». */
export async function framed(page: Page): Promise<Word> {
  const area = await page.locator(".drop-mark:not(.off)").first().evaluate((el) => [(el as HTMLElement).style.gridRowStart, (el as HTMLElement).style.gridColumnStart, (el as HTMLElement).style.gridRowEnd].map((v) => parseInt(v.replace("span ", ""))));
  const [row, col, tall] = area;
  return grid.words.find((w) => w.row === row - 1 && w.col === col - 1 && (w.dir === "down") === tall > 1)!;
}
export const emptyCells = async (page: Page, w: Word) => {
  let n = 0;
  for (const k of cellsOf(w)) {
    const [r, c] = k.split(",");
    if (!(await page.locator(`.cell[data-r="${r}"][data-c="${c}"] .letter`).textContent())) n++;
  }
  return n;
};

// #638 La case dorée réagit sur place
/** Le premier mot de la grille qui passe par la première case dorée. */
export function goldWord(g: Grid): Word {
  const [r, c] = g.mystery.cells[0]!;
  return g.words.find((w) => cellsOf(w).includes(`${r},${c}`))!;
}
/** Note les animations nommées jouées dans la page. */
export const spyAnimations = (page: Page) =>
  page.addInitScript(() => {
    const ids: string[] = ((window as unknown as { anims: string[] }).anims = []);
    const animate = Element.prototype.animate;
    Element.prototype.animate = function (k, o) {
      if (typeof o === "object" && o.id) ids.push(o.id);
      return animate.call(this, k, o);
    };
  });
export const animations = (page: Page, prefix = "gold") => page.evaluate((p) => (window as unknown as { anims: string[] }).anims.filter((id) => id.startsWith(p)), prefix);
