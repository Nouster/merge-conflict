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

// #348 Données des classements Branche et Général
const row = (rank: number, hash: string, pseudo: string, tag: string, value: number, me = false, total = 412, played = 5, grids = 5) => ({ rank, hash, pseudo, tag, value, is_me: me, total, played, grids_total: grids });
export const BRANCH_BOARD = [row(1, "a3f9c1e", "segfault", "1111", 12_015), row(2, "7be2d04", "rebase_queen", "2222", 11_240), row(5, "5d2a6f1", "ghost", "4821", 8395, true)];
export const OVERALL_BOARD = [row(1, "b88c0e2", "segfault", "1111", 41_200, false, 1306, 15, 15), row(4, "5d2a6f1", "ghost", "4821", 22_110, true, 1306, 9, 15)];
export const SCOPE_RUNS = {
  board: {},
  scope: {
    branch: { score: BRANCH_BOARD, time: [row(1, "1f7a9c3", "kernel_panic", "5555", 610_000)] },
    overall: { score: OVERALL_BOARD },
  },
};
