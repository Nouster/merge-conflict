import { expect, test, type Page } from "@playwright/test";
import { exam as ui, examGrid, playable, seedExam, solveAll, commit, wrong } from "./examen-helpers";

// #800 Musique des examens : les mêmes parcours sur ordinateur et sur téléphone
type Music = { playing: boolean; level: number; mode: string | null };
const music = (page: Page) => page.evaluate(() => (window as unknown as { __mcSound: { music: Music } }).__mcSound.music);
const playing = (page: Page) => expect.poll(async () => (await music(page)).mode).toBe("exam");
/** La musique d'examen s'est tue (celle de l'accueil peut reprendre). */
const silent = (page: Page) => expect.poll(async () => (await music(page)).mode, { timeout: 30_000 }).not.toBe("exam");

/** Ouvre l'examen par un geste, pour que le son soit autorisé. */
async function open(page: Page, i: number) {
  await seedExam(page, { exam: i });
  await page.goto("./#/");
  await ui.star(page, i).click();
  await ui.card(page).getByRole("button", { name: /^Commencer l'examen/ }).click();
  await playable(page);
  return examGrid(page, i);
}

export function examMusicJourneys() {
  test.use({ serviceWorkers: "block" }); // sinon le cache du jeu sert le chœur à la place du réseau

  test("examen sans chrono : la musique joue, sa couche suit l'avancée, et elle se tait à la réussite", async ({ page }) => {
    const g = await open(page, 1);
    await playing(page);
    expect((await music(page)).level).toBe(0);
    for (const w of g.words.slice(0, Math.ceil(g.words.length / 2))) {
      await commit(page, w);
    }
    await expect.poll(async () => (await music(page)).level).toBeGreaterThanOrEqual(1);
    await solveAll(page, g);
    await silent(page);
  });

  test("examen chronométré : la musique joue ; le bouton 🔊 la coupe, quitter l'arrête", async ({ page }) => {
    await open(page, 3);
    await playing(page);
    await page.getByRole("button", { name: "Couper le son" }).click();
    expect(await page.evaluate(() => (window as unknown as { __mcSound: { muted: boolean } }).__mcSound.muted)).toBe(true);
    await page.getByRole("button", { name: "Remettre le son" }).click();
    await page.goto("./#/");
    await silent(page);
    await page.goto("./#/examen");
    await playable(page);
    await playing(page);
  });

  test("refusé : arrêt de la musique", async ({ page }) => {
    const g = await open(page, 7); // « Zéro erreur »
    await playing(page);
    await commit(page, g.words[0], wrong(g.words[0]));
    await silent(page);
  });

  test("sans le chœur, l'examen se joue quand même", async ({ page }) => {
    await page.route(/examchoir/, (r) => r.abort());
    const g = await open(page, 1);
    await commit(page, g.words[0]);
    await expect(page.locator(".hf-count")).toHaveText(`1/${g.words.length}`);
    expect((await music(page)).mode).not.toBe("exam");
  });
}
