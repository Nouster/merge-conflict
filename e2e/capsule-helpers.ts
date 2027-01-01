import { expect, type Page } from "@playwright/test";
import { loadGrid, open } from "./helpers";

// #304 Capsule son | profil : la même sur l'accueil, en partie et sur les autres écrans
const g1 = loadGrid("poo", 1);

export const screens: [string, (page: Page) => Promise<unknown>, string][] = [
  ["accueil", (page) => page.goto("./#/"), ".appnav"],
  ["partie", (page) => open(page, g1), ".topbar .nav-row"],
  ["notions", (page) => page.goto("./#/notions"), ".appnav"],
];

export const skipIntro = (page: Page) => page.addInitScript(() => sessionStorage.setItem("merge-conflict:intro-seen", "1"));

/** Une capsule de 48 px, à 12 px du bord droit, avec le son, un trait et le profil ; sur la ligne de carrière (#810), le son seul. */
export async function checkCapsule(page: Page, barSel: string) {
  const bar = page.locator(barSel);
  const cap = bar.locator(".ab-cap");
  await expect(cap).toHaveCount(1);
  await expect(cap.locator(":scope > .mutebtn")).toHaveCount(1);
  const line = barSel === ".appnav";
  await expect(cap.locator(":scope > .ab-sep")).toHaveCount(line ? 0 : 1);
  await expect(line ? bar.locator(".cb-line .cb-me > .ab-av") : cap.locator(":scope > .ab-av")).toHaveCount(1);
  await expect(bar.locator(".mutebtn")).toHaveCount(1);
  const c = (await cap.boundingBox())!;
  const b = (await bar.boundingBox())!;
  expect(Math.round(c.height)).toBe(48);
  expect(Math.round(b.x + b.width - (c.x + c.width))).toBe(12);
  const m = (await cap.locator(".mutebtn").boundingBox())!;
  expect(Math.round(m.width)).toBe(44);
  expect(Math.round(m.height)).toBe(44);
  const p = (await bar.locator(".ab-av").boundingBox())!;
  expect(p.height).toBeGreaterThanOrEqual(44);
  expect(await cap.evaluate((el) => getComputedStyle(el).borderTopLeftRadius)).not.toBe("0px");
  expect(await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)).toBeLessThanOrEqual(0);
}

/** Toucher le son : aria-pressed bascule, les ondes / la croix s'animent et la capsule brille en or. */
export async function checkToggle(page: Page, barSel: string, tap: boolean) {
  const cap = page.locator(`${barSel} .ab-cap`);
  const btn = cap.locator(".mutebtn");
  await expect(btn).toHaveAttribute("aria-pressed", "false");
  await (tap ? btn.tap() : btn.click());
  await expect(btn).toHaveAttribute("aria-pressed", "true");
  await expect(btn).toHaveAccessibleName("Remettre le son");
  await expect(btn.locator("path.x")).toHaveCount(1);
  await expect(cap).toHaveClass(/\btap\b/);
  expect(await btn.locator("path.x").evaluate((el) => getComputedStyle(el).animationName)).toBe("snd-x");
  expect(await cap.evaluate((el) => getComputedStyle(el).animationName)).toBe("cap-glow");
  await expect(cap).not.toHaveClass(/\btap\b/);
  await (tap ? btn.tap() : btn.click());
  await expect(btn).toHaveAttribute("aria-pressed", "false");
  await expect(btn.locator("path.w2")).toHaveCount(1);
  expect(await btn.locator("path.w2").evaluate((el) => getComputedStyle(el).animationDelay)).toBe("0.12s");
}

/** Mouvement réduit : la bascule marche, sans aucune animation. */
export async function checkReduced(page: Page, barSel: string, tap: boolean) {
  const cap = page.locator(`${barSel} .ab-cap`);
  const btn = cap.locator(".mutebtn");
  await (tap ? btn.tap() : btn.click());
  await expect(btn).toHaveAttribute("aria-pressed", "true");
  await expect(cap).not.toHaveClass(/\btap\b/);
  expect(await btn.locator("path.x").evaluate((el) => getComputedStyle(el).animationName)).toBe("none");
  expect(await btn.locator("path.x").evaluate((el) => getComputedStyle(el).opacity)).toBe("1");
}
