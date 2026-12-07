import { expect, test, type Page } from "@playwright/test";
import { commitWord, incident, inside, seedHotfix, startHotfix, wrong } from "./hotfix-helpers";

// #204 Hotfix : gyrophares qui suivent le chrono, musique d'incident, jamais par-dessus la grille, la définition ou le clavier

type BeaconLog = { pulses: number[]; level: number; mode: string };
type SoundLog = { events: string[]; music: { playing: boolean; mode: string | null; bpm: number; cutoff: number } };
const beacon = (page: Page) => page.evaluate(() => (window as unknown as { __mcBeacon: BeaconLog }).__mcBeacon);
const music = (page: Page) => page.evaluate(() => (window as unknown as { __mcSound: SoundLog }).__mcSound.music);
const glow = (page: Page) => page.locator(".hf-glow");

/** Avance le chrono jusqu'à `sec` secondes restantes. */
async function remainAt(page: Page, sec: number) {
  const { deadline } = await incident(page);
  const now = await page.evaluate(() => Date.now());
  await page.clock.fastForward(Math.max(0, deadline! - sec * 1000 - now));
}

test("intensité 0,3 → 0,6 → 1 quand le chrono baisse, une pulsation par seconde sans musique", async ({ page }) => {
  await seedHotfix(page);
  await page.goto("./#/");
  await startHotfix(page);
  await expect(glow(page)).toHaveCount(1);
  await expect.poll(async () => (await beacon(page)).level).toBe(0.3);
  expect((await beacon(page)).mode).toBe("beams");
  await remainAt(page, 20);
  await expect.poll(async () => (await beacon(page)).level).toBe(0.6);
  await remainAt(page, 6);
  await expect.poll(async () => (await beacon(page)).level).toBe(1);
  // Sans musique : une pulsation par seconde (la même seconde ne pulse pas deux fois)
  const before = (await beacon(page)).pulses.length;
  await page.waitForTimeout(2100);
  const n = (await beacon(page)).pulses.length - before;
  expect(n).toBeGreaterThanOrEqual(1);
  expect(n).toBeLessThanOrEqual(3);
});

test("musique d'incident à la place du lo-fi, tempo et filtre qui suivent le chrono ; au plus 3 pulsations par seconde", async ({ page }) => {
  await seedHotfix(page, { music: true });
  await page.goto("./#/");
  await startHotfix(page);
  await expect.poll(async () => (await music(page)).mode).toBe("incident");
  expect((await music(page)).bpm).toBe(112);
  await remainAt(page, 20);
  await expect.poll(async () => (await music(page)).bpm).toBeGreaterThan(112);
  await remainAt(page, 5);
  await expect.poll(async () => (await music(page)).bpm).toBe(140);
  expect((await music(page)).cutoff).toBeGreaterThan(3500);
  await page.waitForTimeout(3000);
  const p = (await beacon(page)).pulses;
  expect(p.length).toBeGreaterThan(3);
  for (let i = 1; i < p.length; i++) expect(p[i] - p[i - 1]).toBeGreaterThanOrEqual(333);
});

test("coupé par le bouton 🔊 : la musique tourne en silence, les gyrophares restent sur le temps", async ({ page }) => {
  await seedHotfix(page, { music: true });
  await page.goto("./#/");
  await startHotfix(page);
  await page.locator(".topbar .mutebtn").click();
  await expect(page.locator(".topbar .mutebtn")).toHaveAttribute("aria-pressed", "true");
  expect((await music(page)).mode).toBe("incident");
  const n0 = (await beacon(page)).pulses.length;
  await page.waitForTimeout(2500);
  expect((await beacon(page)).pulses.length).toBeGreaterThan(n0);
});

test("la lueur reste derrière la grille, la définition et les boutons, et se voit sur les bords", async ({ page }) => {
  await seedHotfix(page);
  await page.goto("./#/");
  await startHotfix(page);
  const g = glow(page);
  expect(await g.evaluate((e) => [getComputedStyle(e).position, getComputedStyle(e).zIndex, getComputedStyle(e).pointerEvents])).toEqual(["fixed", "-1", "none"]);
  const vp = page.viewportSize()!;
  const targets = [page.locator(".grid"), page.locator(".cluebar"), page.locator(".clue-list").first()];
  const edge = { x: 0, y: Math.round(vp.height / 2), width: 24, height: 60 };
  const shots = async () => [...(await Promise.all(targets.map(async (t) => page.screenshot({ clip: inside((await t.boundingBox())!) })))), await page.screenshot({ clip: edge })];
  // Lueur figée (éteinte, puis à fond) : la grille, la définition et la liste ne changent pas d'un pixel ; le bord, si
  // L'anneau du chrono bat tout seul : figé pour comparer
  const still = ".hf-ring, .hf-ring * { animation: none !important; transition: none !important; } .hf-beam { display: none !important; }";
  await page.clock.pauseAt((await page.evaluate(() => Date.now())) + 500);
  const style = await page.addStyleTag({ content: `${still} .hf-glow { opacity: 0 !important; }` });
  const off = await shots();
  const again = await shots();
  await style.evaluate((e, still) => (e.textContent = `${still} .hf-glow { opacity: 1 !important; }`), still);
  const on = await shots();
  off.slice(0, 3).forEach((b, i) => expect(again[i].equals(b), `cible ${i} stable`).toBe(true));
  off.slice(0, 3).forEach((b, i) => expect(on[i].equals(b), `cible ${i} recouverte par la lueur`).toBe(true));
  expect(on[3].equals(off[3]), "la lueur se voit sur le bord").toBe(false);
});

test("mot trouvé : la lueur se calme ; erreur : une pulsation sèche ; victoire : verte puis éteinte", async ({ page }) => {
  await seedHotfix(page);
  await page.goto("./#/");
  const inc = await startHotfix(page);
  const n0 = (await beacon(page)).pulses.length;
  await commitWord(page, inc, 0, wrong(inc.words[0]));
  await expect.poll(async () => (await beacon(page)).pulses.length).toBeGreaterThan(n0);
  for (let i = 0; i < 6; i++) await commitWord(page, inc, i);
  await expect(page.locator(".hf-pr.merged")).toBeVisible();
  expect((await beacon(page)).mode).toBe("win");
  await expect(glow(page)).toHaveClass(/calm/);
  await expect.poll(() => glow(page).evaluate((e) => Number(getComputedStyle(e).opacity)), { timeout: 4000 }).toBe(0);
});

test("rollback : la lueur se fige puis s'éteint ; plus de flash « Ça chauffe ! » à 30 s", async ({ page }) => {
  await seedHotfix(page);
  await page.goto("./#/");
  await startHotfix(page);
  await remainAt(page, 29);
  await expect(page.locator(".sr-only[aria-live='assertive']")).toHaveText("Plus que 30 secondes.");
  await expect(page.locator(".hf-flash")).toHaveCount(0);
  await remainAt(page, 0);
  await expect(page.locator(".hf-pr.reverted")).toBeVisible();
  expect((await beacon(page)).mode).toBe("lose");
  await expect.poll(() => glow(page).evaluate((e) => Number(getComputedStyle(e).opacity)), { timeout: 4000 }).toBe(0);
});

test("animations réduites : pas de faisceaux, un bord fixe 0,25 → 0,5 → 0,8", async ({ page }) => {
  await seedHotfix(page, { prefs: { reducedMotion: true, vibrations: true } });
  await page.goto("./#/");
  await startHotfix(page);
  await expect(page.locator(".hf-beam").first()).toBeHidden();
  const op = () => glow(page).evaluate((e) => Number(e.style.opacity));
  await expect.poll(op).toBe(0.25);
  expect((await beacon(page)).mode).toBe("static");
  await remainAt(page, 20);
  await expect.poll(op).toBe(0.5);
  await remainAt(page, 6);
  await expect.poll(op).toBe(0.8);
});
