import { expect, test, type Locator } from "@playwright/test";
import { seed } from "./defis-helpers";

// #677 tous les chevrons du git graph sont au bord droit de leur ligne
for (const width of [360, 1280]) {
  test(`chevrons alignés à droite (${width}px)`, async ({ page }) => {
    await page.setViewportSize({ width, height: 800 });
    await page.goto("./");
    const rows = page.locator(".gg-branch");
    await expect(rows.first()).toBeVisible();
    const gaps = await rows.evaluateAll((els) => els.map((el) => Math.round(el.getBoundingClientRect().right - el.querySelector(":scope > .chev")!.getBoundingClientRect().right)));
    expect(gaps.length).toBeGreaterThan(1);
    expect(new Set(gaps)).toHaveProperty("size", 1);
  });
}

// Chevron commun : vers le bas fermé, vers le haut ouvert (b de la matrice : 1 en bas, -1 en haut)
const dir = (chev: Locator) => chev.locator("svg").evaluate((el) => Math.round(new DOMMatrix(getComputedStyle(el).transform).b));
const toggles = async (row: Locator) => {
  const chev = row.locator(":scope > .chev");
  const start = (await row.getAttribute("aria-expanded")) ?? String((await row.locator("xpath=..").getAttribute("open")) !== null);
  await expect.poll(() => dir(chev)).toBe(start === "true" ? -1 : 1);
  await row.click();
  await expect.poll(() => dir(chev)).toBe(start === "true" ? 1 : -1);
};

for (const reduced of [false, true]) {
  test(`chevrons des écrans, 360 px${reduced ? ", animations réduites" : ""}`, async ({ page }) => {
    await page.setViewportSize({ width: 360, height: 780 });
    if (reduced) await page.emulateMedia({ reducedMotion: "reduce" });
    await seed(page, { git: ["REVERT", "COMMIT"] });
    const noOverflow = () => expect.poll(() => page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(360);
    const check = async (row: Locator) => {
      await expect(row).toBeVisible();
      if (reduced) await expect(row.locator(":scope > .chev svg")).toHaveCSS("transition-duration", "0s");
      await toggles(row);
      await noOverflow();
    };
    await page.goto("./#/");
    await check(page.locator(".gg-branch").first());
    await page.goto("./#/stats");
    await check(page.locator(".st-br").first());
    await page.goto("./#/patch-notes");
    await check(page.locator(".pn-card > summary").first());
    await page.goto("./#/");
    await page.locator(".ab-me:visible, .ab-av:visible").first().click();
    await page.getByRole("menuitem", { name: /git help/ }).click();
    await check(page.getByRole("dialog", { name: "git help" }).getByRole("button", { name: /^Progresser/ }));
    await page.goto("./#/notions");
    await page.reload();
    await page.locator('button.notion[data-mot="REVERT"]').click();
    await check(page.getByRole("button", { name: /voir pas à pas/ }));
  });
}
