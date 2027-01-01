import { expect, test, type Page } from "@playwright/test";
import { fakeSupabase, type FakeServer } from "./online-helpers";
import { guessMystery, loadGrid, open, ordered, solveWord } from "./helpers";

// #805 Mesures anonymes : ce qu'une partie envoie, et rien si le navigateur refuse le suivi
const grid = loadGrid("poo", 1);
const calls = (s: FakeServer, fn: string) => s.calls.filter((c) => c.path.endsWith(`/rpc/${fn}`)).map((c) => c.body as Record<string, unknown>);
const quiet = (page: Page) =>
  page.addInitScript(() => {
    (window as { __MC_ONLINE__?: boolean }).__MC_ONLINE__ = true;
    sessionStorage.setItem("merge-conflict:intro-seen", "1");
    localStorage.setItem("merge-conflict:sound:v1", JSON.stringify({ ambiance: false, effets: false, asked: true }));
  });

async function finish(page: Page) {
  await open(page, grid);
  for (const w of ordered(grid)) await solveWord(page, grid, w);
  await guessMystery(page, grid.mystery.answer);
}

test("une grille entière envoie ses quarts et ses mots, puis la suivante compte l'élan", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  const server = await fakeSupabase(page);
  await quiet(page);
  await finish(page);
  await expect.poll(() => calls(server, "count_momentum")).toEqual([{ p_level: 1, p_step: "finished" }]);
  const sent = calls(server, "count_grid");
  expect(sent.every((b) => b.p_grid === grid.id)).toBe(true);
  await expect.poll(() => calls(server, "count_grid").flatMap((b) => b.p_steps as number[])).toEqual([0, 25, 50, 75, 100]);
  const words = calls(server, "count_grid").flatMap((b) => b.p_words as { i: number; r?: string }[]);
  expect(words.filter((w) => w.r).map((w) => w.i).sort((a, b) => a - b)).toEqual(grid.words.map((_, i) => i));

  await open(page, loadGrid("poo", 2));
  await expect.poll(() => calls(server, "count_momentum").length).toBe(2);
  expect(calls(server, "count_momentum")[1]).toEqual({ p_level: 1, p_step: "next" });
});

test("quitter avant un quart envoie les mots trouvés, une reprise ne recompte rien", async ({ page }) => {
  const server = await fakeSupabase(page);
  await quiet(page);
  await open(page, grid);
  await solveWord(page, grid, ordered(grid)[0]);
  await page.goto("./#/");
  await expect.poll(() => calls(server, "count_grid").length).toBe(2);
  await open(page, grid);
  await page.goto("./#/");
  await page.waitForTimeout(500);
  expect(calls(server, "count_grid").flatMap((b) => b.p_steps as number[])).toEqual([0]);
  expect(calls(server, "count_grid")[1].p_words).toHaveLength(1);
});

for (const [signal, prop, value] of [["Global Privacy Control", "globalPrivacyControl", true], ["Do Not Track", "doNotTrack", "1"]] as const)
  test(`${signal} : ni envoi ni repère`, async ({ page }) => {
    const server = await fakeSupabase(page);
    await quiet(page);
    await page.addInitScript(([p, v]) => Object.defineProperty(navigator, p as string, { get: () => v }), [prop, value] as const);
    await open(page, grid);
    await solveWord(page, grid, ordered(grid)[0]);
    await page.evaluate(() => setTimeout(() => { throw new TypeError("essai"); }));
    await page.goto("./#/");
    await page.waitForTimeout(500);
    expect(server.calls.filter((c) => /\/rpc\/count_/.test(c.path))).toEqual([]);
    expect(await page.evaluate(() => Object.keys(localStorage).filter((k) => /metrics|momentum/.test(k)))).toEqual([]);
  });

test("une erreur non rattrapée part une seule fois, sans son message", async ({ page }) => {
  const server = await fakeSupabase(page);
  await quiet(page);
  await page.goto("./");
  for (let i = 0; i < 2; i++) await page.evaluate(() => setTimeout(() => { throw new TypeError("secret"); }));
  await expect.poll(() => calls(server, "count_error").length).toBe(1);
  await page.waitForTimeout(300);
  const [body] = calls(server, "count_error");
  expect(calls(server, "count_error")).toHaveLength(1);
  expect(body.p_name).toBe("TypeError");
  expect(JSON.stringify(body)).not.toContain("secret");
});
