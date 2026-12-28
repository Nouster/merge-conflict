import { expect, test } from "@playwright/test";
import { carte, done, seedMap } from "./carte-parcours";
import { levelIds } from "./helpers";

// #692 La carte de l'accueil, sur téléphone
carte();

for (const width of [320, 360])
  test(`${width} px : rien ne déborde, chaque grille garde une zone de 44 px au moins`, async ({ page }) => {
    await page.setViewportSize({ width, height: 740 });
    await seedMap(page, { progress: done([...levelIds("git", 1), ...levelIds("poo", 1).slice(0, 2)]) });
    await page.goto("./#/");
    await expect(page.locator(".gg-dot.head")).toBeInViewport();
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
    const sizes = await page.locator(".gg-dot, .gg-go").evaluateAll((els) => els.filter((e) => e.checkVisibility()).map((e) => e.getBoundingClientRect()).map((r) => Math.min(r.width, r.height)));
    expect(Math.min(...sizes)).toBeGreaterThanOrEqual(44);
  });
