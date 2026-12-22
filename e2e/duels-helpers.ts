import { expect, type Page } from "@playwright/test";
import { DUEL_DONE, DUEL_OPEN, fakeSupabase } from "./online-helpers";
import { grid } from "./classement-helpers";
import { guessMystery, ordered, solveWord } from "./helpers";

// #349 Scénarios des duels, partagés par le test ordinateur et le test téléphone
export const calls = (server: Awaited<ReturnType<typeof fakeSupabase>>, fn: string) => server.calls.filter((c) => c.path.endsWith(`/${fn}`));

/** Remplace la feuille de partage et le presse-papiers ; ce qui part est gardé dans `window.__shared` et `window.__copied`. */
export const stubShare = (page: Page, share: "ok" | "cancel" | "none", copy: "ok" | "refused" = "ok") =>
  page.addInitScript(([share, copy]) => {
    const w = window as unknown as { __shared: unknown[]; __copied: string[] };
    w.__shared = [];
    w.__copied = [];
    const fn = async (d: unknown) => {
      if (share === "cancel") throw new DOMException("fermée", "AbortError");
      w.__shared.push(d);
    };
    Object.defineProperty(navigator, "share", { configurable: true, value: share === "none" ? undefined : fn });
    const writeText = async (t: string) => {
      if (copy === "refused") throw new DOMException("refusé", "NotAllowedError");
      w.__copied.push(t);
    };
    Object.defineProperty(navigator, "clipboard", { configurable: true, value: { writeText } });
  }, [share, copy] as const);

export const sharedBy = (page: Page) => page.evaluate(() => {
  const w = window as unknown as { __shared: { text: string; url: string }[]; __copied: string[] };
  return { shared: w.__shared, copied: w.__copied };
});

export async function createLink(page: Page, opts: { label?: string } = {}) {
  if (!opts.label) await stubShare(page, "none");
  const server = await fakeSupabase(page, { runs: { duel: {} } });
  await page.goto(`./#/${grid.theme}/${grid.level}`);
  await expect(page.locator(".grid")).toBeVisible();
  await guessMystery(page, grid.mystery.answer);
  for (const w of ordered(grid)) await solveWord(page, grid, w);
  const end = page.locator("dialog.end").first();
  await expect(end).toBeVisible();
  await end.getByRole("button", { name: "Défier un ami" }).click();
  const card = end.locator(".end-challenge");
  await expect(card.locator(".ec-lab")).toHaveText(opts.label ?? "Lien copié ✓");
  await expect(card.locator(".ec-score small")).toHaveText("À BATTRE");
  await expect(card.locator(".ec-score")).toBeVisible();
  await expect(end.locator(".duel-link")).toHaveCount(0); // #382 plus d'URL à l'écran
  await expect(end).not.toContainText("7 jours");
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
