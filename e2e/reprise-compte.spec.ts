import { expect, test, type Browser } from "@playwright/test";
import { loadGrid, ordered, solveWord } from "./helpers";
import { fakeSupabase, type FakeSave } from "./online-helpers";
import { seed, stored } from "./sauvegarde-helpers";

// #538 Une grille en pause suit le compte d'un appareil à l'autre
const g = loadGrid("poo", 1);
const words = ordered(g);
type Doc = { pending: Record<string, { at: number; save: unknown }> };

/** Un appareil connecté au même compte (même faux serveur). */
async function device(browser: Browser, baseURL: string, save: FakeSave) {
  const context = await browser.newContext({ baseURL });
  const page = await context.newPage();
  await fakeSupabase(page, { save, runs: {} });
  await seed(page, 0, { linked: true, extra: { "onboarding:v1": { init: "skipped" } } });
  await page.goto("./");
  await expect(page.locator(".gitgraph")).toBeVisible();
  return page;
}
const paused = (save: FakeSave) => (save.data as Doc | undefined)?.pending["poo-1"];
const done = ".clue-list li.done";
/** La page repasse en arrière-plan puis revient : le jeu envoie, et plus tard va chercher. */
const visibility = (state: "hidden" | "visible") => {
  Object.defineProperty(document, "visibilityState", { configurable: true, get: () => state });
  document.dispatchEvent(new Event("visibilitychange"));
};

test("commencée sur un appareil, reprise et avancée sur l'autre, sans écraser la plus récente", async ({ browser, baseURL }) => {
  const save: FakeSave = { rev: 0 };
  const phone = await device(browser, baseURL!, save);
  await phone.goto("./#/poo/1");
  await solveWord(phone, g, words[0]);
  // appli mise en arrière-plan sur la grille : la partie part
  await phone.evaluate(visibility, "hidden");
  await expect.poll(() => paused(save)?.save).toBeTruthy();

  const desk = await device(browser, baseURL!, save);
  await expect.poll(async () => Object.keys((await stored(desk, "grid-saves:v1")) ?? {})).toEqual(["poo-1"]);
  await desk.goto("./#/poo/1");
  await expect(desk.locator(done)).toHaveCount(1);
  await solveWord(desk, g, words[1]);
  const rev = save.rev;
  await desk.goto("./#/");
  await expect.poll(() => save.rev).toBeGreaterThan(rev);

  // le téléphone, resté sur la grille sans rien jouer depuis, la rouvre à jour
  await phone.clock.install({ time: Date.now() + 60_000 });
  await phone.reload();
  await expect(phone.locator(done)).toHaveCount(2);

  // abandonnée sur l'ordinateur : elle ne revient pas
  await desk.goto("./#/poo/1");
  await desk.locator(".hud .abort").click({ delay: 1500 });
  await expect.poll(() => paused(save)?.save).toBe(null);
  await phone.goto("./#/");
  await phone.reload();
  await expect.poll(async () => await stored(phone, "grid-saves:v1")).toBeNull();
});
