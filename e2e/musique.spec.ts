import { expect, test, type Page } from "@playwright/test";
import { loadGrid, open, ordered, solveWord } from "./helpers";

// #221 Musique par branche : une piste par branche, qui monte avec le combo, et un toast à la découverte

type MusicLog = { playing: boolean; level: number; track: string | null; bpm: number; mode: string | null };
const music = (page: Page) => page.evaluate(() => (window as unknown as { __mcSound: { music: MusicLog } }).__mcSound.music);
const toast = (page: Page) => page.locator(".track-toast");
const tests1 = loadGrid("tests", 1);
const sql2 = loadGrid("sql", 2);

test("première ouverture d'une branche : toast « Nouvelle piste », une seule fois", async ({ page }) => {
  await open(page, tests1);
  await expect(toast(page)).toHaveText("♪ Nouvelle piste : feature/tests");
  await expect(toast(page)).toHaveAttribute("aria-live", "polite");
  await expect(toast(page)).toHaveCSS("pointer-events", "none");
  // en haut de l'écran, entièrement visible
  const box = (await toast(page).boundingBox())!;
  const vp = page.viewportSize()!;
  expect(box.y).toBeLessThan(vp.height / 4);
  expect(box.x).toBeGreaterThanOrEqual(0);
  expect(box.x + box.width).toBeLessThanOrEqual(vp.width);
  // le jeu reste jouable sous le toast
  await solveWord(page, tests1, ordered(tests1)[0]);
  await expect(toast(page)).toHaveCount(0, { timeout: 5000 });
  await page.goto("./#/");
  await open(page, tests1);
  await page.waitForTimeout(400);
  await expect(toast(page)).toHaveCount(0);
  // une autre branche a sa propre découverte
  await open(page, sql2);
  await expect(toast(page)).toHaveText("♪ Nouvelle piste : feature/sql");
});

test("chaque branche joue sa piste ; le tempo suit le combo ; l'accueil a la sienne", async ({ page }) => {
  await open(page, sql2);
  const [a, b, c] = ordered(sql2);
  await solveWord(page, sql2, a);
  await expect.poll(async () => (await music(page)).track).toBe("sql");
  expect((await music(page)).mode).toBe("track");
  await expect.poll(async () => (await music(page)).bpm).toBe(84);
  await solveWord(page, sql2, b);
  await solveWord(page, sql2, c);
  // 3 mots d'affilée → palier 2 : sql monte vers 102 bpm
  await expect.poll(async () => (await music(page)).level).toBe(2);
  await expect.poll(async () => (await music(page)).bpm, { timeout: 8000 }).toBe(102);
  // montée brève : puis retour au tempo normal, le palier reste
  await expect.poll(async () => (await music(page)).bpm, { timeout: 12000 }).toBe(84);
  expect((await music(page)).level).toBe(2);
  await page.goto("./#/");
  await expect(page.locator("a.level").first()).toBeVisible();
  await expect.poll(async () => (await music(page)).track).toBe("home");
  await expect.poll(async () => (await music(page)).bpm).toBe(62);
});

test("git reset --hard : les pistes sont à redécouvrir", async ({ page }) => {
  await open(page, tests1);
  await expect(toast(page)).toBeVisible();
  await page.goto("./#/reglages");
  await page.getByRole("button", { name: "git reset --hard" }).click();
  await page.getByRole("button", { name: "Confirmer : tout effacer" }).click();
  await open(page, tests1);
  await expect(toast(page)).toHaveText("♪ Nouvelle piste : feature/tests");
});

// Les menus du profil gardent la musique de l'accueil, étouffée comme sur Notions et Setup
test("menus du profil : la musique de l'accueil continue, étouffée", async ({ page }) => {
  await open(page, tests1);
  await page.locator("body").click({ position: { x: 5, y: 5 } });
  const mood = () => page.evaluate(() => (window as unknown as { __mcSound: { music: { mood: string } } }).__mcSound.music.mood);
  for (const hash of ["profil", "stickers", "stats", "reglages", "patch-notes"]) {
    await page.goto(`./#/${hash}`);
    await expect.poll(async () => (await music(page)).track, { message: hash }).toBe("home");
    expect((await music(page)).playing, hash).toBe(true);
    expect(await mood(), hash).toBe("page");
  }
  await page.goto("./#/");
  await expect.poll(mood).toBe("home");
});
