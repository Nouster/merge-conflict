import { everyGrid, open, ordered } from "../helpers";
import { checkScreen, expect, quiet, safeAreas, test } from "./sweep-helpers";

// #601 Balayage : le mot verrouillé de chaque grille, sélectionné, avec les boutons de ses mots clés
test("mot verrouillé : la barre et les boutons tiennent sur chaque grille", async ({ page }, info) => {
  await quiet(page);
  await safeAreas(page, info);
  const grids = everyGrid().filter((g) => g.lock);
  expect(grids.length).toBeGreaterThan(0);
  for (const g of grids) {
    await open(page, g);
    await expect(page.locator(".lw-plate")).toBeVisible();
    await page.locator(".clue-list li").nth(ordered(g).indexOf(g.words[g.lock!.word])).dispatchEvent("click");
    await expect(page.locator(".lw-key")).toHaveCount(g.lock!.keys.length);
    await checkScreen(page, info, `${g.id}-mot-verrouille`, { shot: g.grid === 5 });
  }
});
