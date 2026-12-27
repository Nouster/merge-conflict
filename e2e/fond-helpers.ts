import { expect, type Page } from "@playwright/test";
import { loadGrid, open, ordered, solveWord } from "./helpers";

// #463 Fond teinté par branche : mêmes vérifications sur ordinateur et téléphone
export async function checkTintedGrid(page: Page) {
  const g = loadGrid("git", 1);
  await open(page, g);
  const panel = page.locator(".grid-wrap.tinted");
  await expect(panel).toHaveAttribute("style", "--br: #ff7a33");
  await expect(panel.locator(".circuit")).toHaveAttribute("aria-hidden", "true");
  await expect(panel.locator(".cz")).toHaveCount(8);
  await expect(panel.locator(".cz.on")).toHaveCount(0);
  // Les cases ne changent pas
  await expect(page.locator(".cell:not(.selected):not(.given):not(.in-word):not(.is-mystery)").first()).toHaveCSS("background-color", "rgb(246, 248, 250)");
  await solveWord(page, g, ordered(g)[0]);
  await expect(panel.locator(".cz.on")).toHaveCount(1);
  expect(await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)).toBeLessThanOrEqual(0);
}
