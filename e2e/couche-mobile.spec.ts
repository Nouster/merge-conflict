import { expect, test, type Page } from "@playwright/test";
import { loadGrid, open, openMerge } from "./helpers";

// #38 #41 Écran couché : grille à gauche, définition et clavier à droite

const box = async (page: Page, sel: string) => (await page.locator(sel).first().boundingBox())!;

for (const [width, height] of [[667, 330], [844, 390], [1180, 820]])
  test(`${width} × ${height} couché : le panneau est à côté de la grille, le merge final tient`, async ({ page }) => {
    await page.setViewportSize({ width, height });
    await open(page, loadGrid("git", 1));
    const grid = await box(page, ".board-wrap");
    const panel = await box(page, ".typing");
    expect(grid.x + grid.width).toBeLessThanOrEqual(panel.x);
    await expect(page.locator(".cell.selected").first()).toBeInViewport();
    await openMerge(page);
    for (const sel of [".merge-head .icon", ".merge-bar .slots", ".push-bar", ".key.enter"]) {
      const b = await box(page, `.typing ${sel}`);
      expect(b.x + b.width, sel).toBeLessThanOrEqual(width);
      expect(b.y + b.height, sel).toBeLessThanOrEqual(height);
    }
    await expect(page.locator(".merge-head .icon")).toBeInViewport({ ratio: 1 });
    // ni l'en-tête ni les cases à remplir ne sont rognés
    const bar = await box(page, ".merge-bar"), slots = await box(page, ".merge-bar .slots");
    expect(slots.y + slots.height).toBeLessThanOrEqual(bar.y + bar.height);
    expect((await box(page, ".merge-clue")).height).toBeGreaterThanOrEqual(24);
    // même avec une police plus large, qui replie la définition sur plus de lignes
    await page.addStyleTag({ content: ".merge-clue { letter-spacing: .06em }" });
    const wide = await box(page, ".merge-bar .slots");
    expect(wide.y + wide.height).toBeLessThanOrEqual(bar.y + bar.height);
  });

test("pivoter garde les lettres ; en portrait rien ne change", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await open(page, loadGrid("git", 1));
  await page.keyboard.type("AB");
  const letters = () => page.locator(".cell .letter").allInnerTexts().then((t) => t.join(""));
  const typed = await letters();
  expect((await box(page, ".typing")).width).toBe(390);
  await page.locator(".kb-fold").click();
  await page.setViewportSize({ width: 844, height: 390 });
  await expect(page.locator(".keyboard")).toBeVisible();
  await expect(page.locator(".kb-fold")).toBeHidden();
  expect(await letters()).toBe(typed);
});
