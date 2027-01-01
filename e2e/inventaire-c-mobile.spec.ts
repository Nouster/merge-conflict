import { expect, test } from "@playwright/test";
import { loadGrid, open } from "./helpers";
import { solderFills } from "./inventaire-c-helpers";

test("Setup : le bouton « Souder » se remplit pendant l'appui", async ({ page }) => solderFills(page));

test("accueil : les noms de branche ne sont pas coupés", async ({ page }) => {
  await page.addInitScript(() => sessionStorage.setItem("merge-conflict:intro-seen", "1"));
  await page.goto("./#/");
  const cut = await page.locator(".gg-bhead b").evaluateAll((els) => els.filter((e) => e.scrollHeight > e.clientHeight + 1 || e.scrollWidth > e.clientWidth + 1).map((e) => e.textContent));
  expect(cut).toEqual([]);
});

for (const [width, height] of [[768, 1024]]) // couché, le chevron disparaît (voir couche-mobile.spec)
  test(`tablette debout ${width} × ${height} : le chevron ne recouvre pas « merge final »`, async ({ page }) => {
    await page.setViewportSize({ width, height });
    await open(page, loadGrid("git", 1));
    const chip = (await page.locator(".merge-chip").boundingBox())!;
    const fold = (await page.locator(".kb-fold").boundingBox())!;
    expect(chip.x + chip.width).toBeLessThanOrEqual(fold.x);
  });
