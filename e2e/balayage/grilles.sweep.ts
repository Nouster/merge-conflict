import { allGrids, guessMystery, open, ordered, selectWord } from "../helpers";
import { checkScreen, expect, isPhone, quiet, safeAreas, submit, test, typeText } from "./sweep-helpers";

// #200 Balayage : chaque grille jouée jusqu'au bout sur chaque taille d'écran, avec les contrôles de mise en page
for (const g of allGrids()) {
  test(`grille ${g.id} jouée jusqu'au bout`, async ({ page }, info) => {
    // #615 une grille de 32 mots dépasse les 60 s par défaut sur un runner chargé
    test.setTimeout(Math.max(60_000, g.words.length * 3_000));
    const errors: string[] = [];
    page.on("pageerror", (e) => errors.push(e.message));
    await quiet(page);
    await safeAreas(page, info);
    await open(page, g);
    await checkScreen(page, info, `${g.id}-debut`, { shot: true });

    const words = ordered(g);
    for (const [i, w] of words.entries()) {
      await selectWord(page, g, w);
      await typeText(page, info, w.answer);
      await submit(page, info);
      if (i === Math.floor(words.length / 2)) await checkScreen(page, info, `${g.id}-milieu`);
    }
    await expect(page.locator(".clue-list li.done")).toHaveCount(g.words.length);
    await checkScreen(page, info, `${g.id}-grille-finie`, { shot: true });

    // Chaque mot trouvé a son lien vers sa fiche
    await expect(page.locator(".log .gitshow")).toHaveCount(g.words.length);
    if (!isPhone(info)) {
      for (const w of g.words) {
        await page.locator(`.log .gitshow[aria-label="git show : ouvrir la fiche ${w.answer}"]`).dispatchEvent("click");
        await expect(page.locator(".fiche-panel h2"), `fiche de ${w.answer}`).toBeVisible();
        await page.keyboard.press("Escape");
        await expect(page.locator(".fiche-overlay")).toHaveCount(0);
      }
    }

    await guessMystery(page, g.mystery.answer);
    await expect(page.locator("dialog.end")).toBeVisible({ timeout: 20_000 }); // fête et carte du merge final avant la fin
    await checkScreen(page, info, `${g.id}-fin`, { shot: true });
    expect(errors).toEqual([]);
  });
}
