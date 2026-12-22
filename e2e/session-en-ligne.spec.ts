import { expect, test, type Page } from "@playwright/test";
import { fakeSupabase } from "./online-helpers";

// #403 Session expirée : un nouveau compte anonyme seulement si le serveur refuse le rafraîchissement (400, 401)
const KEY = "merge-conflict:online:v1";
const RUNS = "merge-conflict:runs-queue:v1";
const RUN = { gridId: "poo-1", version: 1, score: 900, durationMs: 90_000, mysteryMs: null, checks: 2, wordTimesMs: [], appVersion: "dev", clientId: "11111111-1111-4111-8111-111111111111" };

test.beforeEach(async ({ page }) => {
  await page.addInitScript(
    ([key, runs, run]) => {
      sessionStorage.setItem("merge-conflict:intro-seen", "1");
      if (localStorage.getItem(key as string)) return;
      localStorage.setItem(key as string, JSON.stringify({ session: { access: "old", refresh: "r-old", exp: Date.now() - 1000 }, pseudo: "kira", tag: "4242" }));
      localStorage.setItem(runs as string, JSON.stringify([run]));
    },
    [KEY, RUNS, RUN] as const,
  );
});

const stored = (page: Page) => page.evaluate((k) => JSON.parse(localStorage.getItem(k) ?? "{}"), KEY);
const queued = (page: Page) => page.evaluate((k) => JSON.parse(localStorage.getItem(k) ?? "[]").length as number, RUNS);

for (const status of [400, 401])
  test(`rafraîchissement refusé (${status}) : nouveau compte anonyme`, async ({ page }) => {
    const server = await fakeSupabase(page, { refresh: status, runs: {} });
    await page.goto("./");
    await expect.poll(() => queued(page)).toBe(0);
    expect(server.calls.filter((c) => c.path === "/auth/v1/signup")).toHaveLength(1);
    expect((await stored(page)).session.access).toBe("jwt-1");
  });

for (const failure of [500, 429, "abort"] as const)
  test(`rafraîchissement en échec (${failure}) : session, pseudo et run gardés, aucun nouveau compte`, async ({ page }) => {
    const server = await fakeSupabase(page, { refresh: failure, runs: {} });
    await page.goto("./");
    await expect.poll(() => server.calls.filter((c) => c.path === "/auth/v1/token").length).toBeGreaterThan(0);
    await page.waitForTimeout(300);
    expect(server.calls.some((c) => c.path === "/auth/v1/signup")).toBe(false);
    expect(await stored(page)).toMatchObject({ session: { access: "old", refresh: "r-old" }, pseudo: "kira", tag: "4242" });
    expect(await queued(page)).toBe(1);
  });

test("panne puis retour du serveur : la même session est rafraîchie et le run part", async ({ page }) => {
  const opts: Parameters<typeof fakeSupabase>[1] = { refresh: 500, runs: {} };
  const server = await fakeSupabase(page, opts);
  await page.goto("./");
  await expect.poll(() => server.calls.filter((c) => c.path === "/auth/v1/token").length).toBeGreaterThan(0);
  opts.refresh = 200;
  await page.reload();
  await expect.poll(() => queued(page)).toBe(0);
  expect(await stored(page)).toMatchObject({ session: { access: "jwt-2", refresh: "r-2" }, pseudo: "kira", tag: "4242" });
  expect(server.calls.some((c) => c.path === "/auth/v1/signup")).toBe(false);
});
