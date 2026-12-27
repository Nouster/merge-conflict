import { expect, test } from "@playwright/test";
import { allGrids, open } from "./helpers";

// #509 Sur téléphone, les cases ne grossissent pas quand la grille a peu de colonnes
test.use({ viewport: { width: 390, height: 750 } });

test("grille la plus étroite : cases à la taille d'une grille de 12, grille centrée et bas atteignable", async ({ page }) => {
  const cellWidth = async (cols: number) => {
    await open(page, allGrids().find((x) => x.width === cols)!);
    return (await page.locator(".game .cell").first().boundingBox())!.width;
  };
  const narrow = Math.min(...allGrids().map((g) => g.width));
  expect(narrow).toBeLessThanOrEqual(12);
  const wide = await cellWidth(12);
  expect(Math.abs((await cellWidth(narrow)) - wide)).toBeLessThan(1);
  const grid = (await page.locator(".game .grid").boundingBox())!;
  expect(Math.abs(grid.x - (390 - grid.x - grid.width))).toBeLessThan(2);

  await page.evaluate(() => document.querySelector("#app .game")!.scrollTo(0, 9999));
  const bottom = await page.locator(".game .grid").evaluate((el) => el.getBoundingClientRect().bottom);
  const typing = (await page.locator(".typing").boundingBox())!;
  expect(bottom).toBeLessThanOrEqual(typing.y);
});
