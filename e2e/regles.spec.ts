import { expect, test } from "@playwright/test";
import { cell, guessMystery, loadGrid, open, ordered, score, selectWord, solveWord, stat, typeWord } from "./helpers";

test.describe("#1 Merge final jamais révélé", () => {
  const g = loadGrid("poo", 1);

  test("le mot n'est montré qu'en fin de grille, sur la pull request", async ({ page }) => {
    await open(page, g);
    for (const w of ordered(g)) {
      await expect(page.locator(".pr-card")).toHaveCount(0);
      await solveWord(page, g, w);
    }
    await expect(page.locator(".pr-word")).toHaveText(g.mystery.answer);
    await guessMystery(page, g.mystery.answer);
    const end = page.locator("dialog.end");
    await expect(end).toBeVisible();
    await expect(end.locator(".end-count")).toHaveText("2/3"); // pas trouvé avant la fin
  });

  test("trouvé tôt : bonus et 3e check", async ({ page }) => {
    await open(page, g);
    await guessMystery(page, g.mystery.answer);
    expect(await score(page)).toBeGreaterThan(900);
    for (const w of ordered(g)) await solveWord(page, g, w);
    await expect(page.locator("dialog.end")).toBeVisible(); // #481 après la cascade du dernier mot
    await expect(page.locator("dialog.end .end-count")).toHaveText("3/3");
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

    // Une case propre à ce mot : sur une case partagée, le clic peut choisir l'autre mot
    const cases = (w: typeof w1) => [...w.answer].map((_, i) => `${w.row + (w.dir === "down" ? i : 0)},${w.col + (w.dir === "across" ? i : 0)}`);
    const shared = new Set(g.words.filter((w) => w !== w1).flatMap(cases));
    const [row, col] = cases(w1).find((c) => !shared.has(c))!.split(",").map(Number);
    await cell(page, row, col).click();
    await expect(card).toContainText(w1.fact);
    await page.locator(".clue-list li").nth(1).click();
    await expect(card).toContainText(w2.fact);
    await page.locator(".topbar .ab-av").click();
    await expect(page.getByRole("menuitem", { name: /git log/ })).toContainText("2 anecdotes");
    await page.keyboard.press("Escape");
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
    await page.getByRole("button", { name: /^commit/ }).click();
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

  // #443 Même prix aux niveaux 2 et 3 ; seul le niveau 2 montre les lettres
  for (const [level, red] of [[2, 1], [3, 0]] as const)
    test(`niveau ${level} : un mot faux coûte 50 points, ${red ? "lettres fausses en rouge" : "sans détail des lettres"}`, async ({ page }) => {
      const g = loadGrid("poo", level);
      const w = ordered(g)[0];
      await open(page, g);
      // des points d'abord (mot sans case commune), sinon le score reste à 0
      const cells = (x: typeof w) => Array.from(x.answer, (_, i) => (x.dir === "across" ? `${x.row},${x.col + i}` : `${x.row + i},${x.col}`));
      await solveWord(page, g, ordered(g).find((x) => !cells(x).some((c) => cells(w).includes(c)))!);
      const before = await score(page);
      await typeWord(page, g, w, w.answer.slice(0, -1) + (w.answer.endsWith("Z") ? "Y" : "Z"));
      expect(await stat(page, "erreurs")).toBe(0);
      await page.keyboard.press("Enter");
      expect(await stat(page, "erreurs")).toBe(1);
      expect(await score(page)).toBe(before - 50);
      await expect(page.locator(".cell.wrong")).toHaveCount(red);
      if (!red) await expect(page.locator(".toast")).toContainText("ce mot n'est pas le bon. −50.");
      await solveWord(page, g, w);
      await expect(page.locator(".clue-list li").first()).toHaveClass(/done/);
    });

  test("niveau 1 : un mot faux ne retire aucun point", async ({ page }) => {
    const g = loadGrid("poo", 1);
    const w = ordered(g)[0];
    await open(page, g);
    await typeWord(page, g, w, "X".repeat(w.answer.length));
    await page.keyboard.press("Enter");
    expect(await stat(page, "erreurs")).toBe(1);
    expect(await score(page)).toBe(0);
  });

  test("niveau 3 : un mot juste est validé à son commit, sans attendre la grille pleine", async ({ page }) => {
    const g = loadGrid("poo", 3);
    const [first] = ordered(g);
    await open(page, g);
    await expect(page.getByRole("button", { name: "git merge", exact: true })).toHaveCount(0);
    await solveWord(page, g, first);
    await expect(page.locator(".clue-list li.done")).toHaveCount(1);
    await expect(page.locator(".log .commit")).toHaveCount(1);
  });
});
