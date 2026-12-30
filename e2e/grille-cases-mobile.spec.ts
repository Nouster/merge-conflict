import { expect, test } from "@playwright/test";
import { allGrids, open } from "./helpers";

// #509 Sur téléphone, les cases ne grossissent pas quand la grille a peu de colonnes
test.use({ viewport: { width: 390, height: 750 } });

// #615 Toutes les grilles de contenu font 13 colonnes : la règle se vérifie en annonçant moins de colonnes au plateau
test("grille étroite : plateau à la taille d'une grille de 12, centré, et bas de grille atteignable", async ({ page }) => {
  await open(page, allGrids()[0]);
  const share = (cols: number) =>
    page.locator(".game .board-wrap").evaluate((el: HTMLElement, n) => {
      el.style.setProperty("--cols", String(n));
      const box = el.getBoundingClientRect();
      const around = el.parentElement!.getBoundingClientRect();
      return { width: box.width / around.width, offset: box.x - around.x - (around.right - box.right) };
    }, cols);
  const full = await share(12);
  const narrow = await share(9);
  expect(narrow.width).toBeCloseTo(full.width * (9 / 12), 2);
  expect(Math.abs(narrow.offset)).toBeLessThan(2);

  await share(allGrids()[0].width);
  await page.evaluate(() => document.querySelector("#app .game")!.scrollTo(0, 9999));
  const bottom = await page.locator(".game .grid").evaluate((el) => el.getBoundingClientRect().bottom);
  const typing = (await page.locator(".typing").boundingBox())!;
  expect(bottom).toBeLessThanOrEqual(typing.y);
});
