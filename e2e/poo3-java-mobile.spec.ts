import { expect, test } from "@playwright/test";
import { loadGrid, open, selectWord } from "./helpers";

// #178 La plus longue définition de POO 3 (FABRIQUE, code Java) reste lisible sur un téléphone de 360 px
test.use({ viewport: { width: 360, height: 740 } });

test("POO 3 : la définition en Java de FABRIQUE tient dans la barre sur 360 px", async ({ page }) => {
  const g = loadGrid("poo", 3);
  await open(page, g);
  const w = g.words.find((x) => x.answer === "FABRIQUE")!;
  await selectWord(page, g, w);
  const clue = page.locator(".cluebar .clue-text");
  await expect(clue).toContainText('t.equals("rond")');
  const box = (await clue.boundingBox())!;
  expect(box.x).toBeGreaterThanOrEqual(0);
  expect(box.x + box.width).toBeLessThanOrEqual(360);
  // Aucun débordement horizontal, ni de la page ni de la définition
  expect(await clue.evaluate((el) => el.scrollWidth <= el.clientWidth + 1)).toBe(true);
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(360);
});
