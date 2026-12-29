import { expect, test } from "@playwright/test";
import { loadGrid, open, selectWord, unaided } from "./helpers";

// #443 Téléphone : « Debug ◆ » reste à l'écran au-dessus du clavier, son panneau aussi
for (const width of [320, 360, 390])
  test(`Debug ◆ et son panneau tiennent sur ${width} px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 740 });
    const g = loadGrid("poo", 2);
    await open(page, g);
    const w = unaided(g); // aucune lettre donnée au départ
    await selectWord(page, g, w);
    await page.locator(".typing .key", { hasText: new RegExp(`^${w.answer[0]}$`) }).tap();
    const btn = page.locator(".dbg-btn");
    const next = (await page.locator(".clue-next").boundingBox())!;
    const b = (await btn.boundingBox())!;
    expect(b.x + b.width).toBeLessThanOrEqual(width);
    expect(b.y).toBeGreaterThanOrEqual(next.y + next.height); // la flèche reste libre
    await btn.tap();
    await page.locator(".dbg-menu").evaluate((el) => Promise.all(el.getAnimations().map((a) => a.finished))); // taille finale, après l'ouverture animée
    const keyboard = (await page.locator(".keyboard").boundingBox())!;
    for (const it of await page.locator(".dbg-item").all()) {
      const r = (await it.boundingBox())!;
      expect(r.height).toBeGreaterThanOrEqual(48);
      expect(r.x).toBeGreaterThanOrEqual(0);
      expect(r.x + r.width).toBeLessThanOrEqual(width);
      expect(r.y + r.height).toBeLessThanOrEqual(keyboard.y);
    }
    await page.locator(".dbg-item", { hasText: "Linter" }).tap();
    await expect(page.locator(".lint-stamp")).toBeVisible();
    await expect(page.locator(".dbg-menu")).toBeHidden();
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
  });
