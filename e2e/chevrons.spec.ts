import { expect, test } from "@playwright/test";

// #677 tous les chevrons du git graph sont au bord droit de leur ligne
for (const width of [360, 1280]) {
  test(`chevrons alignés à droite (${width}px)`, async ({ page }) => {
    await page.setViewportSize({ width, height: 800 });
    await page.goto("./");
    const rows = page.locator(".gitgraph button.gg-row[aria-expanded]");
    await expect(rows.first()).toBeVisible();
    const gaps = await rows.evaluateAll((els) => els.map((el) => Math.round(el.getBoundingClientRect().right - el.querySelector(":scope > .gg-caret")!.getBoundingClientRect().right)));
    expect(gaps.length).toBeGreaterThan(1);
    expect(new Set(gaps)).toEqual(new Set([12]));
  });
}
