import { expect, test } from "@playwright/test";
import { checkCodeClue } from "./code-clue-helpers";

test("#555 l'indice en code s'affiche sur plusieurs lignes, aussi dans la liste", async ({ page }) => {
  await checkCodeClue(page);
  await expect(page.locator(".clue-list li code.code-block")).toHaveCount(18);
});
