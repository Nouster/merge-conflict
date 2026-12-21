import { expect, type Page } from "@playwright/test";
import { DUEL_DONE, DUEL_OPEN, fakeSupabase } from "./online-helpers";
import { grid } from "./classement-helpers";
import { guessMystery, ordered, solveWord } from "./helpers";

// #349 Scénarios des duels, partagés par le test ordinateur et le test téléphone
export const calls = (server: Awaited<ReturnType<typeof fakeSupabase>>, fn: string) => server.calls.filter((c) => c.path.endsWith(`/${fn}`));

export async function createLink(page: Page) {
  const server = await fakeSupabase(page, { runs: { duel: {} } });
  await page.context().grantPermissions(["clipboard-read", "clipboard-write"]).catch(() => undefined);
  await page.goto(`./#/${grid.theme}/${grid.level}`);
  await expect(page.locator(".grid")).toBeVisible();
  await guessMystery(page, grid.mystery.answer);
  for (const w of ordered(grid)) await solveWord(page, grid, w);
  const end = page.locator("dialog.end").first();
  await expect(end).toBeVisible();
  await end.getByRole("button", { name: "Défier un ami" }).click();
  await expect(end.locator(".duel-out")).toContainText("valable 7 jours");
  await expect(end.locator(".duel-link")).toHaveAttribute("href", /#\/pr\/K7Q2M$/);
  return { server, end };
}

export async function playDuel(page: Page, opts: { get?: object } = {}) {
  const server = await fakeSupabase(page, { runs: { duel: { get: opts.get ?? DUEL_OPEN } } });
  await page.goto("./#/pr/K7Q2M");
  return server;
}

export async function finishGrid(page: Page) {
  await guessMystery(page, grid.mystery.answer);
  for (const w of ordered(grid)) await solveWord(page, grid, w);
  const end = page.locator("dialog.end").first();
  await expect(end).toBeVisible();
  return end;
}

export { DUEL_DONE, DUEL_OPEN };
