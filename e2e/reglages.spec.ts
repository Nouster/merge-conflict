import { expect, test, type Page } from "@playwright/test";
import { loadGrid, open, ordered, solveWord, typeWord } from "./helpers";

// #100 Réglages dans le profil : son, vibrations, animations réduites
test.beforeEach(async ({ page }) => {
  await page.addInitScript(() => {
    sessionStorage.setItem("merge-conflict:intro-seen", "1");
    const calls: unknown[] = [];
    (window as unknown as { vibrations: unknown[] }).vibrations = calls;
    Object.defineProperty(navigator, "vibrate", { configurable: true, value: (p: unknown) => (calls.push(p), true) });
  });
});

const sw = (page: Page, name: string) => page.getByRole("switch", { name });

test("les quatre réglages sont là, avec leurs valeurs par défaut", async ({ page }) => {
  await page.goto("./#/profil");
  await expect(sw(page, "Ambiance")).toHaveAttribute("aria-checked", "false");
  await expect(sw(page, "Effets sonores")).toHaveAttribute("aria-checked", "false");
  await expect(sw(page, "Vibrations")).toHaveAttribute("aria-checked", "true");
  await expect(sw(page, "Animations réduites")).toHaveAttribute("aria-checked", "false");
});

test("le son réglé dans le profil est celui du jeu, et ne repose plus la question", async ({ page }) => {
  await page.goto("./#/profil");
  await sw(page, "Effets sonores").click();
  await expect(sw(page, "Effets sonores")).toHaveAttribute("aria-checked", "true");
  const saved = JSON.parse((await page.evaluate(() => localStorage.getItem("merge-conflict:sound:v1")))!);
  expect(saved).toMatchObject({ effets: true, ambiance: false, asked: true });
  await page.reload();
  await expect(sw(page, "Effets sonores")).toHaveAttribute("aria-checked", "true");
  const g = loadGrid("poo", 1);
  await open(page, g);
  await expect(page.locator(".soundask")).toHaveCount(0);
});

test("vibrations coupées : plus aucune vibration en jeu", async ({ page }) => {
  const g = loadGrid("poo", 2);
  const w = ordered(g)[0];
  await open(page, g);
  await solveWord(page, g, w);
  await expect.poll(() => page.evaluate(() => (window as unknown as { vibrations: unknown[] }).vibrations.length)).toBeGreaterThan(0);

  await page.goto("./#/profil");
  await sw(page, "Vibrations").click();
  await page.reload();
  await open(page, g);
  await solveWord(page, g, w);
  await expect(page.locator(".clue-list li.done")).toHaveCount(1);
  expect(await page.evaluate(() => (window as unknown as { vibrations: unknown[] }).vibrations.length)).toBe(0);
});

test("animations réduites : appliquées partout et gardées", async ({ page }) => {
  await page.goto("./#/profil");
  await sw(page, "Animations réduites").click();
  await expect(page.locator("html")).toHaveClass(/reduce-motion/);
  const g = loadGrid("poo", 2);
  const w = ordered(g)[0];
  await open(page, g);
  await expect(page.locator("html")).toHaveClass(/reduce-motion/);
  // le conflit résolu disparaît sans bulle animée
  await typeWord(page, g, w, w.answer.slice(0, -1) + (w.answer.endsWith("Z") ? "Y" : "Z"));
  await page.keyboard.press("Enter");
  await solveWord(page, g, w);
  await expect(page.locator(".cf-frame")).toHaveCount(0);
  await expect(page.locator(".cf-resolved")).toHaveCount(0);
  const anim = await page.locator(".clue-list li").first().evaluate((el) => getComputedStyle(el).transitionDuration);
  expect(anim).toBe("0s");
});
