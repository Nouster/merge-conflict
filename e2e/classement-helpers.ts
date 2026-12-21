import { expect, type Page } from "@playwright/test";
import { guessMystery, loadGrid, open, ordered, solveWord } from "./helpers";

// #347 Jouer une grille jusqu'à l'écran de fin (les runs partent au serveur factice)
export const grid = loadGrid("poo", 1);

export async function playToEnd(page: Page) {
  await open(page, grid);
  await guessMystery(page, grid.mystery.answer);
  for (const w of ordered(grid)) await solveWord(page, grid, w);
  const end = page.locator("dialog.end").first();
  await expect(end).toBeVisible();
  return end;
}

export const RUN_KEYS = ["p_grid_id", "p_grid_version", "p_score", "p_duration_ms", "p_mystery_ms", "p_checks", "p_word_times_ms", "p_app_version", "p_client_id"];
