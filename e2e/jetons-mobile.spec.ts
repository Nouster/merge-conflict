import { expect, test } from "@playwright/test";
import { cell, gems, loadGrid, open, ordered, solveWord, langSeen } from "./helpers";

// #671 Téléphone : la bulle des debugs est sous la jauge, dans l'écran, et la toucher ne touche pas la grille
for (const width of [360, 390])
  test(`bulle et jauge des debugs sur ${width} px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 740 });
    const g = loadGrid("poo", 1);
    await langSeen(page);
    await open(page, g);
    for (const w of ordered(g).slice(0, 3)) await solveWord(page, g, w);
    const bubble = page.locator(".dbg-bub");
    await expect(bubble).toContainText("Encore 2 mots pour un");
    await expect(page.locator(".hud-msg")).toBeHidden(); // elle remplace le message du combo
    await bubble.evaluate((el) => new Promise((r) => setTimeout(r, 300, el)));
    const chip = (await page.locator(".hc-tok").boundingBox())!, box = (await bubble.boundingBox())!;
    expect(box.y).toBeGreaterThanOrEqual(chip.y + chip.height - 4);
    expect(box.x).toBeGreaterThanOrEqual(0);
    expect(box.x + box.width).toBeLessThanOrEqual(width);
    const at = () => page.locator(".cell.selected").evaluate((e) => (e as HTMLElement).dataset.r + "," + (e as HTMLElement).dataset.c);
    const before = await at();
    await page.touchscreen.tap(box.x + box.width / 2, box.y + box.height + 4); // la zone tactile dépasse de 7 px
    await expect(bubble).toHaveCount(0, { timeout: 600 });
    expect(await at()).toBe(before);
    for (const w of ordered(g).slice(3, 5)) await solveWord(page, g, w);
    await expect(gems(page)).toHaveCount(4);
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
  });

test("rappel du niveau 3 : dans l'écran à 360 px, et on peut jouer pendant qu'il est là", async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 740 });
  const g = loadGrid("poo", 3), w = ordered(g)[0];
  await langSeen(page);
  await open(page, g);
  const bubble = page.locator(".dbg-bub");
  // #818 le rappel attend que la réserve tombe à 0
  while (await gems(page).count()) {
    await page.keyboard.type("Z");
    await page.getByRole("button", { name: "Debug ◆ : les aides" }).tap();
    await page.locator(".dbg-item", { hasText: "Linter" }).tap();
    await page.waitForTimeout(700);
    await page.locator(".typing .key", { hasText: "⌫" }).tap();
  }
  await expect(bubble).toContainText("Lance le pipeline");
  await bubble.evaluate((el) => new Promise((r) => setTimeout(r, 300, el)));
  const box = (await bubble.boundingBox())!;
  expect(box.x).toBeGreaterThanOrEqual(0);
  expect(box.x + box.width).toBeLessThanOrEqual(360);
  await page.locator(".typing .key", { hasText: new RegExp(`^${w.answer[0]}$`) }).tap();
  await expect(cell(page, w.row, w.col).locator(".letter")).toHaveText(w.answer[0]);
  await expect(bubble).toBeVisible();
});
