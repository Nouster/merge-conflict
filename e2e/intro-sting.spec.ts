import { expect, test, type Page } from "@playwright/test";

// #247 Sting d'ouverture : « Jouer → » fait un vrai merge, en son et en image, puis l'accueil
type Log = { events: string[]; music: { track: string | null }; sting: { bells: number[]; trackAt: number } | null };
const log = (page: Page) => page.evaluate(() => (window as unknown as { __mcSound: Log }).__mcSound);
const seedSound = (page: Page, v: object) =>
  page.addInitScript((val) => localStorage.setItem("merge-conflict:sound:v1", val), JSON.stringify({ ambiance: true, effets: true, asked: true, hinted: true, ...v }));

async function toPlay(page: Page) {
  await page.goto("./");
  await expect(page.locator(".iplay")).toHaveClass(/show/, { timeout: 9000 });
}

test("« Jouer → » : clochettes puis la piste de l'accueil à 0,45 s, les cases convergent, l'icône de merge, l'accueil vers 1,2 s", async ({ page }) => {
  await seedSound(page, {});
  await toPlay(page);
  expect((await log(page)).music.track).toBeNull(); // la musique attend la fin de l'intro
  await page.locator(".iplay").click();
  const t0 = Date.now();
  const intro = page.locator(".intro");
  await expect(intro).toHaveClass(/\bgo\b/);
  await expect(page.locator(".imerge svg")).toBeAttached();
  await expect(page.getByRole("button", { name: "Aller à l'accueil" })).toBeFocused();
  const l = await log(page);
  expect(l.events).toContain("sting");
  expect(l.sting).toEqual({ bells: [0, 0.15, 0.3], trackAt: 0.45 });
  expect(l.music.track).toBe("home");
  await expect(intro).toHaveCount(0, { timeout: 2000 });
  const dt = Date.now() - t0;
  expect(dt).toBeGreaterThan(1000);
  expect(dt).toBeLessThan(1900);
  await expect(page.locator(".gitgraph")).toBeVisible();
  expect((await log(page)).music.track).toBe("home"); // la musique continue sur l'accueil
});

test("« Jouer → » au clavier (Entrée) joue aussi le merge", async ({ page }) => {
  await seedSound(page, {});
  await toPlay(page);
  await expect(page.locator(".iplay")).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(page.locator(".intro")).toHaveClass(/\bgo\b/);
  expect((await log(page)).events).toContain("sting");
});

test("un tap pendant l'animation mène à l'accueil tout de suite, la musique continue", async ({ page }) => {
  await seedSound(page, {});
  await toPlay(page);
  await page.locator(".iplay").click();
  await page.waitForTimeout(200);
  const t0 = Date.now();
  await page.getByRole("button", { name: "Aller à l'accueil" }).click();
  await expect(page.locator(".intro")).toHaveCount(0);
  expect(Date.now() - t0).toBeLessThan(700);
  expect((await log(page)).music.track).toBe("home");
});

test("« Passer › » : pas de clochettes, la piste de l'accueil monte en fondu", async ({ page }) => {
  await seedSound(page, {});
  await page.goto("./");
  await page.locator(".iskip").click();
  await expect(page.locator(".intro")).toHaveCount(0);
  await expect.poll(async () => (await log(page)).music.track).toBe("home");
  const l = await log(page);
  expect(l.events).not.toContain("sting");
  expect(l.sting).toBeNull();
});

test("son coupé : l'animation reste, aucun son", async ({ page }) => {
  await seedSound(page, { muted: true });
  await toPlay(page);
  await page.locator(".iplay").click();
  await expect(page.locator(".intro")).toHaveClass(/\bgo\b/);
  const l = await log(page);
  expect(l.events).toEqual([]);
  expect(l.sting).toBeNull();
  await expect(page.locator(".intro")).toHaveCount(0, { timeout: 2000 });
});
