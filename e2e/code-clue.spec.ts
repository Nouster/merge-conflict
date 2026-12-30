import { expect, test } from "@playwright/test";
import { checkCodeClue } from "./code-clue-helpers";
import { loadGrid } from "./helpers";

test("#555 l'indice en code s'affiche sur plusieurs lignes, aussi dans la liste", async ({ page }) => {
  await checkCodeClue(page);
  // au niveau 3 de Git, toutes les définitions sont en code
  await expect(page.locator(".clue-list li code.code-block")).toHaveCount(loadGrid("git", 3).words.length);
});
