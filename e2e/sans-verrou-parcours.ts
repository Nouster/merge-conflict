// Les anciens mots verrouillés du niveau 1 sont des mots comme les autres : parcours communs à l'ordinateur et au téléphone
import { expect, test } from "@playwright/test";
import { loadGridK, open, ordered, selectWord, solveWord } from "./helpers";

/** Grille → [ancien mot verrouillé, un mot qui le croise]. */
const WAS_LOCKED = [[3, 1, 15], [4, 2, 19], [5, 1, 18]] as const;

export function unlockedTests() {
  test.beforeEach(({ page }) => page.addInitScript(() => sessionStorage.setItem("merge-conflict:intro-seen", "1")));

  for (const [k, index, crossing] of WAS_LOCKED)
    test(`grille ${k} : l'ancien mot verrouillé se lit, s'écrit, entre en cascade et la partie se rouvre`, async ({ page }) => {
      const g = loadGridK("git", 1, k), word = g.words[index];
      await open(page, g);
      const clue = page.locator(".clue-list li").nth(ordered(g).indexOf(word));
      await selectWord(page, g, word);
      await expect(clue).not.toContainText("verrouillé");
      await expect(page.locator(".clue-text")).not.toContainText("Conflit");
      await solveWord(page, g, g.words[crossing]);
      await solveWord(page, g, word);
      await expect(clue).toHaveClass(/done/);
      await expect(page.locator(".game > .sr-only[aria-live]")).toContainText("Merge de 1 commit");
      await page.reload();
      await expect(clue).toHaveClass(/done/);
    });
}
