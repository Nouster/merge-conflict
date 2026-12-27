// #652 Mots à trous : parcours communs à l'ordinateur et au téléphone
import { expect, type Page } from "@playwright/test";
import { cell, loadGrid, open, solveWord } from "./helpers";
import { pickHoles } from "../src/holecore";
import type { Grid } from "../src/types";

const cellsOf = (g: Grid, i: number) => {
  const w = g.words[i];
  return [...w.answer].map((_, k) => (w.dir === "across" ? `${w.row},${w.col + k}` : `${w.row + k},${w.col}`));
};
const at = (page: Page, key: string) => {
  const [r, c] = key.split(",").map(Number);
  return cell(page, r, c);
};
const filled = (page: Page) => page.locator(".cell .letter").evaluateAll((els) => els.filter((e) => e.textContent).length);

/** Les lettres prévues, et elles seules, sont posées à chaque niveau. */
export async function startsWithLetters(page: Page) {
  for (const level of [1, 2, 3]) {
    const g = loadGrid("git", level);
    const { cells } = pickHoles(g);
    await open(page, g);
    await expect(page.locator(".cell.locked")).toHaveCount(cells.length);
    expect(await filled(page)).toBe(cells.length);
    for (const key of cells) await expect(at(page, key)).toHaveClass(/locked/);
  }
}

/** Une lettre de départ ne s'efface pas, le mot se trouve normalement et le combo monte ; tout revient après un rechargement. */
export async function playAndResume(page: Page) {
  const g = loadGrid("git", 1);
  const { words, cells } = pickHoles(g);
  const w = g.words[words[0]];
  await open(page, g);
  const key = cellsOf(g, words[0]).find((k) => cells.includes(k))!;
  const letter = await at(page, key).locator(".letter").textContent();
  await at(page, key).click();
  await page.keyboard.press("Backspace");
  await expect(at(page, key).locator(".letter")).toHaveText(letter!);

  await solveWord(page, g, w);
  const second = g.words[words[1]];
  await solveWord(page, g, second);
  const done = new Set([...cells, ...cellsOf(g, words[0]), ...cellsOf(g, words[1])]);
  await expect(page.locator(".cell.gift")).toHaveCount(2); // un cherry-pick par mot (#655)
  for (const k of done) await expect(at(page, k)).toHaveClass(/locked/);
  const locked = await page.locator(".cell.locked").count();
  await expect(page.locator(".cell.revealed")).toHaveCount(0);
  // Deux mots d'affilée, aidés d'une lettre de départ : le combo n'est pas cassé
  const save = () => page.evaluate(() => Object.entries(localStorage).filter(([, v]) => v.includes('"streak"')).map(([, v]) => v).join());
  await page.reload();
  await expect(page.locator(".grid")).toBeVisible();
  await expect(page.locator(".cell.locked")).toHaveCount(locked);
  expect(await save()).toContain('"streak":2');
}
