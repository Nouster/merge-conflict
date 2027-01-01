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

const clear = async (page: Page, sel: string) => {
  const a = await box(page, sel);
  for (const other of [".typing", ".typing .clue-text", ".cell.selected"]) {
    const b = await box(page, other);
    const over = Math.max(0, Math.min(a.x + a.width, b.x + b.width) - Math.max(a.x, b.x)) * Math.max(0, Math.min(a.y + a.height, b.y + b.height) - Math.max(a.y, b.y));
    expect(over, `${sel} recouvre ${other}`).toBe(0);
  }
};

for (const [width, height] of [[667, 330], [844, 390]]) {
  test(`${width} × ${height} couché : les bulles de git init ne cachent ni la définition ni la case active`, async ({ page }) => {
    await page.setViewportSize({ width, height });
    await page.addInitScript(() => sessionStorage.setItem("merge-conflict:intro-seen", "1"));
    await page.goto("./#/init");
    await expect(page.locator(".tip-bubble")).toBeVisible();
    await page.waitForTimeout(600);
    await clear(page, ".tip-bubble");
  });

  test(`${width} × ${height} couché : l'indice du son et celui de l'anglais restent du côté de la grille`, async ({ page }) => {
    await page.setViewportSize({ width, height });
    await open(page, loadGrid("git", 1));
    await page.locator(".key").first().click();
    for (const sel of [".lang-hint", ".snd-hint"]) {
      await expect(page.locator(sel)).toBeVisible();
      await clear(page, sel);
    }
  });
}

for (const [width, height] of [[667, 330], [844, 390]])
  test(`${width} × ${height} couché : les 9 bulles de git init restent du côté de la grille`, async ({ page }) => {
    await page.setViewportSize({ width, height });
    await page.addInitScript(() => {
      sessionStorage.setItem("merge-conflict:intro-seen", "1");
      localStorage.setItem("merge-conflict:sound:v1", JSON.stringify({ ambiance: false, effets: false, asked: true }));
    });
    await page.goto("./#/init");
    const tip = page.locator(".tip-bubble");
    const seen = new Set<string>();
    const check = async (n: number) => {
      await expect(tip).toContainText(`${n}/9`, { timeout: 20_000 });
      await page.waitForTimeout(500);
      await clear(page, ".tip-bubble");
      // La bulle du debug n'a pas de bouton : c'est la bulle entière qui doit tenir à l'écran
      const end = (await (n === 5 ? tip : tip.locator(".tp-ok")).boundingBox())!;
      expect(end.y + end.height, `bulle ${n}`).toBeLessThanOrEqual(height);
      seen.add(String(n));
    };
    const word = async (w: string) => {
      await page.keyboard.type(w);
      await page.keyboard.press("Enter");
    };
    const next = () => tip.locator(".tp-ok").tap();
    await check(1); await next(); await word("COMMIT");
    await check(2); await next(); await word("GIT");
    await check(3); await next();
    await check(4); await next(); await word("BRANCH");
    await expect(tip).toContainText("5/9");
    await check(5); await word("HEAD");
    await check(6); await next();
    await check(7);
    console.log("vues", [...seen].join(","));
  });
