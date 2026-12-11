import { expect, test } from "@playwright/test";
import { loadGrid, open, ordered, solveWord } from "./helpers";

// #239 Téléphone : barre de 52 px, « niv. N », avatar et menu au pouce, rien ne déborde
const g1 = loadGrid("poo", 1);
const noOverflow = async (page: import("@playwright/test").Page) =>
  expect(await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)).toBeLessThanOrEqual(0);

test("partie : barre de 52 px, titre court, HUD sous la barre, menu de l'avatar", async ({ page }) => {
  await open(page, g1);
  const nav = page.locator(".topbar .nav-row");
  const box = (await nav.boundingBox())!;
  expect(Math.round(box.height)).toBe(52);
  await expect(nav.locator(".nav-t")).toHaveText("poo · niv. 1", { useInnerText: true });
  for (const sel of [".nav-b", ".mutebtn", ".ab-av"]) {
    const b = (await nav.locator(sel).boundingBox())!;
    expect(b.width).toBeGreaterThanOrEqual(44);
    expect(b.x + b.width).toBeLessThanOrEqual(page.viewportSize()!.width);
  }
  await expect(page.locator(".helpbtn")).toHaveCount(0); // #300
  const hud = (await page.locator(".topbar .hud").boundingBox())!;
  expect(hud.y).toBeGreaterThanOrEqual(box.y + box.height - 1);
  await solveWord(page, g1, ordered(g1)[0]);
  await nav.locator(".ab-av").tap();
  const menu = page.getByRole("menu");
  await expect(menu.getByRole("menuitem")).toHaveCount(5);
  await page.waitForTimeout(300); // fin de l'ouverture (mise à l'échelle)
  const m = (await menu.boundingBox())!;
  expect(m.x).toBeGreaterThanOrEqual(0);
  expect(m.x + m.width).toBeLessThanOrEqual(page.viewportSize()!.width);
  for (const it of await menu.getByRole("menuitem").all()) expect((await it.boundingBox())!.height).toBeGreaterThanOrEqual(48);
  await menu.getByRole("menuitem", { name: /Mon profil/ }).tap();
  await expect(page).toHaveURL(/#\/profil$/);
  await expect(page.locator(".appnav .nav-t")).toHaveText("Profil");
  await noOverflow(page);
});

test("accueil : sans logo (#252), son et pastille utilisables, pastille sans pseudo, grade écrit, sans débordement", async ({ page }) => {
  await page.addInitScript(() => sessionStorage.setItem("merge-conflict:intro-seen", "1"));
  await page.goto("./#/");
  const bar = page.locator(".appnav");
  expect(Math.round((await bar.boundingBox())!.height)).toBe(52);
  await expect(bar.locator(".logo")).toHaveCount(0);
  for (const sel of [".mutebtn", ".ab-me"]) {
    const b = (await bar.locator(sel).boundingBox())!;
    expect(b.height).toBeGreaterThanOrEqual(44);
    expect(b.x + b.width).toBeLessThanOrEqual(page.viewportSize()!.width);
  }
  await bar.locator(".mutebtn").tap();
  await expect(bar.locator(".mutebtn")).toHaveAttribute("aria-pressed", "true");
  await expect(bar.locator(".ab-name")).toBeHidden();
  await expect(bar.locator(".ab-rank")).toBeVisible();
  await noOverflow(page);
  await bar.locator(".ab-me").tap();
  const menu = page.getByRole("menu");
  await expect(menu).toBeVisible();
  // #254 Octicons de 16 px dans la colonne de 22 px, puis chaque entrée mène à son écran
  await expect(menu.locator(".ab-ic svg")).toHaveCount(7);
  await page.waitForTimeout(300); // fin de l'ouverture (mise à l'échelle)
  const ic = (await menu.locator(".ab-ic svg").first().boundingBox())!;
  expect(Math.round(ic.width)).toBe(16);
  await page.keyboard.press("Escape");
  for (const [name, url] of [["Notions", /#\/notions$/], ["Patch notes", /#\/patch-notes$/], ["Réglages", /#\/reglages$/], ["Stickers", /#\/stickers$/], ["Stats", /#\/stats$/], ["Mon profil", /#\/profil$/]] as const) {
    await page.locator(".appnav .ab-av, .appnav .ab-me").first().tap();
    await page.getByRole("menuitem", { name }).tap();
    await expect(page).toHaveURL(url);
  }
});
