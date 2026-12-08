import { expect, test } from "@playwright/test";
import { cell, guessMystery, loadGrid, open, ordered, score, selectWord, solveWord, stat, typeWord } from "./helpers";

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

    const before = await score(page);
    await guessMystery(page, "MAUVAIS");
    expect(await score(page)).toBe(before - 100);

    await guessMystery(page, g.mystery.answer.toLowerCase());
    await expect(page.locator(".slots")).toContainText(g.mystery.answer.split("").join(""));
    const end = page.locator("dialog.end");
    await expect(end).toBeVisible();
    await expect(end.locator(".ci-pill")).toHaveText("2/3 checks"); // pas trouvé avant la fin
  });

  test("trouvé tôt : bonus et 3e check", async ({ page }) => {
    await open(page, g);
    await guessMystery(page, g.mystery.answer);
    expect(await score(page)).toBeGreaterThan(900);
    for (const w of ordered(g)) await solveWord(page, g, w);
    await expect(page.locator("dialog.end .ci-pill")).toHaveText("3/3 checks");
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
    await page.locator(".topbar .ab-av").click();
    await expect(page.getByRole("menuitem", { name: /git log/ })).toContainText("2 anecdotes");
    await page.keyboard.press("Escape");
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

  test("niveau 2 : un mot faux validé coûte 20 points, sans détail des lettres", async ({ page }) => {
    const g = loadGrid("poo", 2);
    const w = ordered(g)[0];
    await open(page, g);
    await typeWord(page, g, w, "X".repeat(w.answer.length));
    expect(await stat(page, "erreurs")).toBe(0);
    await page.keyboard.press("Enter");
    expect(await stat(page, "erreurs")).toBe(1);
    expect(await score(page)).toBe(-20);
    await expect(page.locator(".cell.wrong")).toHaveCount(0);
  });

  test("niveau 3 : pas de merge tant que la grille n'est pas pleine", async ({ page }) => {
    const g = loadGrid("poo", 3);
    const [first] = ordered(g);
    await open(page, g);
    const btn = page.getByRole("button", { name: "git merge" });
    await expect(btn).toHaveAttribute("aria-disabled", "true");
    await typeWord(page, g, first);
    await page.keyboard.press("Enter");
    await expect(page.locator(".toast")).toContainText("case");
    await expect(page.locator(".toast")).toContainText("vide");
    expect(await stat(page, "erreurs")).toBe(0);
    await expect(page.locator(".clue-list li.done")).toHaveCount(0); // même le mot juste n'est pas validé
    await expect(page.locator(".log .commit")).toHaveCount(0);
  });

  test("niveau 3 : grille pleine → un merge, conflits pénalisés, correction et 2e merge", async ({ page }) => {
    const g = loadGrid("poo", 3);
    const words = ordered(g);
    // Un mot faux : on change la lettre d'une case qui n'appartient qu'à lui
    const key = (r: number, c: number) => `${r},${c}`;
    const cellsOf = (w: (typeof words)[0]) => [...w.answer].map((_, i) => (w.dir === "across" ? [w.row, w.col + i] : [w.row + i, w.col]) as [number, number]);
    const count = new Map<string, number>();
    for (const w of words) for (const c of cellsOf(w)) count.set(key(...c), (count.get(key(...c)) ?? 0) + 1);
    const bad = words.find((w) => cellsOf(w).some((c) => count.get(key(...c)) === 1))!;
    const i = cellsOf(bad).findIndex((c) => count.get(key(...c)) === 1);
    await open(page, g);
    for (const w of words) await typeWord(page, g, w, w === bad ? bad.answer.slice(0, i) + (bad.answer[i] === "Z" ? "Y" : "Z") + bad.answer.slice(i + 1) : w.answer);
    const btn = page.getByRole("button", { name: "git merge" });
    await expect(btn).toHaveAttribute("aria-disabled", "false");
    await btn.click();
    expect(await stat(page, "erreurs")).toBe(1);
    await expect(page.locator(".clue-list li.done")).toHaveCount(words.length - 1);
    await expect(page.locator(".toast")).toContainText("CONFLICT");
    // correction puis 2e merge
    await typeWord(page, g, bad);
    await btn.click();
    await expect(page.locator(".clue-list li.done")).toHaveCount(words.length);
    expect(await stat(page, "erreurs")).toBe(1);
  });
});
