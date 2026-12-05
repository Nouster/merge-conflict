import { expect, test } from "@playwright/test";
import { cell, guessMystery, loadGrid, open, ordered, selectWord, solveWord, stat, typeWord } from "./helpers";

test.describe("#1 Merge final jamais révélé", () => {
  const g = loadGrid("poo", 1);

  test("les emplacements restent vides, le jeu demande le mot en fin de grille", async ({ page }) => {
    await open(page, g);
    for (const w of ordered(g)) {
      await solveWord(page, g, w);
      await expect(page.locator(".slots")).not.toContainText(/[A-Z]/);
    }
    await expect(page.locator(".mystery")).toHaveClass(/pending/);
    await expect(page.locator("dialog.end")).toHaveCount(0);

    const before = await stat(page, "score");
    await guessMystery(page, "MAUVAIS");
    expect(await stat(page, "score")).toBe(before - 100);

    await guessMystery(page, g.mystery.answer.toLowerCase());
    await expect(page.locator(".slots")).toContainText(g.mystery.answer.split("").join(""));
    const end = page.locator("dialog.end");
    await expect(end).toBeVisible();
    await expect(end.locator(".stars")).toHaveText("★★☆"); // pas trouvé avant la fin
  });

  test("trouvé tôt : bonus et 3e étoile", async ({ page }) => {
    await open(page, g);
    await guessMystery(page, g.mystery.answer);
    expect(await stat(page, "score")).toBeGreaterThan(900);
    for (const w of ordered(g)) await solveWord(page, g, w);
    await expect(page.locator("dialog.end .stars")).toHaveText("★★★");
  });
});

test.describe("#2 « Le savais-tu ? » relisible", () => {
  const g = loadGrid("poo", 1);

  test("l'anecdote reste affichée et se rouvre depuis la grille et la liste", async ({ page }) => {
    await open(page, g);
    const [w1, w2] = ordered(g);
    const card = page.locator(".factcard");
    await solveWord(page, g, w1);
    await expect(card).toContainText(w1.fact);
    await page.waitForTimeout(7000); // l'ancienne notification disparaissait au bout de 6 s
    await expect(card).toContainText(w1.fact);

    await solveWord(page, g, w2);
    await expect(card).toContainText(w2.fact);
    await card.getByRole("button", { name: "Fermer l'anecdote" }).click();
    await expect(card).not.toContainText(w2.fact);

    await cell(page, w1.row, w1.col).click();
    await expect(card).toContainText(w1.fact);
    await page.locator(".clue-list li").nth(1).click();
    await expect(card).toContainText(w2.fact);
    await expect(page.locator(".logbtn")).toContainText("2");
  });

  test("toutes les anecdotes se relisent en fin de partie", async ({ page }) => {
    await open(page, g);
    await guessMystery(page, g.mystery.answer);
    for (const w of ordered(g)) await solveWord(page, g, w);
    const facts = page.locator("dialog.end .facts");
    await facts.locator("summary").click();
    await expect(facts.locator("dt")).toHaveCount(g.words.length + 1);
  });
});

test.describe("#3 Validation par bouton", () => {
  test("niveau 1 : une faute corrigée avant validation ne compte pas", async ({ page }) => {
    const g = loadGrid("poo", 1);
    const w = ordered(g)[0];
    await open(page, g);
    await selectWord(page, g, w);
    await page.keyboard.type("XQ");
    await page.keyboard.press("Backspace");
    await page.keyboard.press("Backspace");
    expect(await stat(page, "erreurs")).toBe(0);

    // Mot incomplet : refusé sans erreur
    await typeWord(page, g, w, w.answer.slice(0, -1));
    await page.getByRole("button", { name: /Valider le mot/ }).click();
    expect(await stat(page, "erreurs")).toBe(0);

    // Mot faux validé : 1 erreur, la lettre fausse en rouge ; revalidé tel quel : pas de 2e erreur
    await page.keyboard.type("Z");
    await page.keyboard.press("Enter");
    expect(await stat(page, "erreurs")).toBe(1);
    await expect(page.locator(".cell.wrong")).toHaveCount(1);
    await page.keyboard.press("Enter");
    expect(await stat(page, "erreurs")).toBe(1);

    await solveWord(page, g, w);
    await expect(page.locator(".clue-list li").first()).toHaveClass(/done/);
  });

  test("niveau 2 : un mot faux validé coûte 20 points, sans détail des lettres", async ({ page }) => {
    const g = loadGrid("poo", 2);
    const w = ordered(g)[0];
    await open(page, g);
    await typeWord(page, g, w, "X".repeat(w.answer.length));
    expect(await stat(page, "erreurs")).toBe(0);
    await page.keyboard.press("Enter");
    expect(await stat(page, "erreurs")).toBe(1);
    expect(await stat(page, "score")).toBe(-20);
    await expect(page.locator(".cell.wrong")).toHaveCount(0);
  });

  test("niveau 3 : Entrée lance le git merge et pénalise les conflits", async ({ page }) => {
    const g = loadGrid("poo", 3);
    const [ok, bad] = ordered(g);
    await open(page, g);
    await typeWord(page, g, ok);
    await typeWord(page, g, bad, "X".repeat(bad.answer.length));
    expect(await stat(page, "erreurs")).toBe(0);
    await page.keyboard.press("Enter");
    expect(await stat(page, "erreurs")).toBe(1);
    await expect(page.locator(".clue-list li").first()).toHaveClass(/done/);
  });
});
