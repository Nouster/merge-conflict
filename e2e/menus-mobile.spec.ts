import { expect, test } from "@playwright/test";

// #300 Téléphone : menu de l'avatar à 7 entrées au pouce, écrans courts sans débordement
const noOverflow = async (page: import("@playwright/test").Page) =>
  expect(await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)).toBeLessThanOrEqual(0);

test("menu de l'avatar : 7 entrées de 48 px dans l'écran, chaque écran sans débordement", async ({ page }) => {
  await page.addInitScript(() => sessionStorage.setItem("merge-conflict:intro-seen", "1"));
  await page.goto("./#/");
  await expect(page.locator(".helpbtn")).toHaveCount(0);
  await page.locator(".appnav .ab-me").tap();
  const menu = page.getByRole("menu");
  await expect(menu.getByRole("menuitem")).toHaveCount(7);
  await page.waitForTimeout(300);
  const m = (await menu.boundingBox())!;
  expect(m.y + m.height).toBeLessThanOrEqual(page.viewportSize()!.height);
  for (const it of await menu.getByRole("menuitem").all()) expect((await it.boundingBox())!.height).toBeGreaterThanOrEqual(48);
  await page.keyboard.press("Escape");
  for (const [name, title] of [["Mon profil", "Profil"], ["Stickers", "Stickers"], [/^Stats/, "Stats"], ["Réglages", "Réglages"]] as const) {
    await page.locator(".appnav .ab-av, .appnav .ab-me").first().tap();
    await page.getByRole("menuitem", { name }).tap();
    await expect(page.locator(".appnav .nav-t")).toHaveText(title);
    await noOverflow(page);
  }
  // Réglages : interrupteurs au pouce
  for (const b of await page.getByRole("switch").all()) {
    const r = (await b.boundingBox())!;
    expect(r.x + r.width).toBeLessThanOrEqual(page.viewportSize()!.width);
  }
});
