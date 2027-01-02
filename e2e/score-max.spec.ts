import { expect, test } from "@playwright/test";
import { maxima, playBest, spaced } from "./score-max-helpers";

// #826 Le maximum annoncé est bien atteint dans le vrai jeu, un ordre par niveau
for (const level of [1, 2, 3])
  test(`niveau ${level} : la partie parfaite fait exactement le maximum affiché`, async ({ page }) => {
    const { g, end } = await playBest(page, level);
    await expect(end.locator(".ci-score")).toHaveAttribute("data-target", String(maxima[g.id]));
    await expect(end.locator(".end-score .pts > span")).toHaveText(`sur ${spaced(maxima[g.id])} points`);
    await expect(end.locator(".end-said")).toContainText(`sur ${spaced(maxima[g.id])} points`);
  });
