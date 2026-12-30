import { expect, test } from "@playwright/test";
import { animations, goldWord, grid, overflow, playUntil, spyAnimations } from "./dependances-helpers";
import { open, playable, solveWord } from "./helpers";

// #585 Sur un petit téléphone, la case servie peut être hors de l'écran : une pastille y mène
test.use({ viewport: { width: 360, height: 560 } });

test("360 px : pastille « +1 lettre » hors écran, qui mène au mot, sans défilement horizontal", async ({ page }) => {
  test.setTimeout(120_000);
  await playUntil(page, ".dep-chip", 1700);
  const chip = page.locator(".dep-chip");
  await expect(chip).toContainText("+1 lettre · ");
  expect((await chip.boundingBox())!.height).toBeGreaterThanOrEqual(48);
  expect(await overflow(page)).toBeLessThanOrEqual(0);
  await chip.click();
  await expect(chip).toHaveCount(0);
  await expect(page.locator(".cell.gift.selected")).toBeInViewport();
});

test("360 px : la goutte joue et le cadre apparaît sans élargir la page (#655)", async ({ page }) => {
  test.setTimeout(120_000);
  await spyAnimations(page);
  await playUntil(page, ".drop-mark", 1700);
  expect(await animations(page, "drop")).not.toEqual([]);
  expect(await overflow(page)).toBeLessThanOrEqual(0);
});

test("360 px : si la case vide est hors de l'écran, le signal attend qu'on y revienne (#655)", async ({ page }) => {
  test.setTimeout(150_000);
  const left = await playUntil(page, ".drop-mark", 1700);
  const words = playable(grid), last = words.length - left.length;
  await page.evaluate(() => localStorage.clear());
  await page.addInitScript((ob) => localStorage.setItem("merge-conflict:onboarding:v1", ob), JSON.stringify({ init: "done", hintsOff: true, tips: [], met: [], read: [] }));
  await page.goto("about:blank");
  await open(page, grid);
  for (const w of words.slice(0, last)) {
    await solveWord(page, grid, w);
    if (w !== words[last - 1]) await page.waitForTimeout(1700);
  }
  const box = page.locator(".game");
  const home = await box.evaluate((el) => el.scrollTop);
  const far = await box.evaluate((el, y) => (el.scrollTop = y > (el.scrollHeight - el.clientHeight) / 2 ? 0 : el.scrollHeight), home).then(() => box.evaluate((el) => el.scrollTop));
  expect(Math.abs(far - home)).toBeGreaterThan(100);
  await page.waitForTimeout(6000);
  await expect(page.locator(".drop-mark")).toHaveCount(0);
  expect(await box.evaluate((el) => el.scrollTop)).toBe(far); // la vue ne bouge jamais seule
  await box.evaluate((el, y) => (el.scrollTop = y), home);
  await expect(page.locator(".drop-mark")).not.toHaveCount(0);
});

test("360 px : la case dorée s'enfonce et la puce merge final répond (#638)", async ({ page }) => {
  await spyAnimations(page);
  await open(page, grid);
  await solveWord(page, grid, goldWord(grid));
  await expect.poll(() => animations(page)).toContain("gold-cell");
  await expect.poll(() => animations(page)).toContain("gold-target");
  await expect(page.locator("canvas.dep-fx")).toHaveCount(0);
});
