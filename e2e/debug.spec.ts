import { expect, test, type Page } from "@playwright/test";
import type { Word } from "../src/types";
import { cell, joker, loadGrid, open, ordered, score, selectWord, solveWord, stat, typeWord } from "./helpers";

// #443 Bouton « Debug ◆ » : lettre, linter (niveaux 2 et 3) et mot dans un panneau
const cellsOf = (w: Word) => [...w.answer].map((_, i) => (w.dir === "across" ? [w.row, w.col + i] : [w.row + i, w.col]) as [number, number]);
const other = (l: string) => (l === "Z" ? "Y" : "Z");
const tokens = (page: Page) => page.locator(".hc-tok strong");
const panel = (page: Page) => page.locator(".dbg-menu");
const btn = (page: Page) => page.locator(".dbg-btn");

test("le panneau : prix affichés, pas de linter au niveau 1, fermé par Échap, un clic ailleurs ou un choix", async ({ page }) => {
  await open(page, loadGrid("poo", 1));
  await expect(panel(page)).toBeHidden();
  await btn(page).click();
  await expect(page.locator(".dbg-item")).toHaveText([/Lettre.*◆1/, /Mot.*◆2/]);
  await page.keyboard.press("Escape");
  await expect(panel(page)).toBeHidden();

  await open(page, loadGrid("poo", 2));
  await btn(page).click();
  await expect(page.locator(".dbg-item")).toHaveText([/Lettre.*◆1/, /Linter.*◆1/, /Mot.*◆2/]);
  await page.locator(".clue-text").click();
  await expect(panel(page)).toBeHidden();
  await joker(page, "Lettre");
  await expect(panel(page)).toBeHidden();
  await expect(page.locator(".cell.revealed")).toHaveCount(1);
});

for (const level of [2, 3])
  test(`niveau ${level} : le linter montre juste et faux sur un mot incomplet, sans erreur ni combo cassé`, async ({ page }) => {
    const g = loadGrid("poo", level);
    await open(page, g);
    const words = ordered(g);
    for (const w of words.slice(0, 2)) await solveWord(page, g, w);
    const w = words.slice(2).find((x) => x.answer.length > 3 && cellsOf(x).slice(0, 2).every((c) => !words.slice(0, 2).some((s) => cellsOf(s).join("|").split("|").includes(String(c)))))!;
    await selectWord(page, g, w);
    await page.keyboard.type(w.answer[0] + other(w.answer[1]));
    const before = await score(page);
    const stock = [...(await tokens(page).innerText())].filter((c) => c === "◆").length;
    await joker(page, "Linter");
    const [a, b] = cellsOf(w);
    await expect(cell(page, ...a)).toHaveClass(/correct/);
    await expect(cell(page, ...b)).toHaveClass(/wrong/);
    await expect(page.locator(".toast")).toContainText("1 lettre en conflit.");
    await expect(page.locator(".lint-stamp")).toHaveCount(0);
    expect(await stat(page, "erreurs")).toBe(0);
    expect(await score(page)).toBe(before);
    expect([...(await tokens(page).innerText())].filter((c) => c === "◆").length).toBe(stock - 1);
    await expect(page.locator(".combo-val, .stat.combo strong").first()).toHaveText("×1.5");
  });

test("sans jeton : lettre et mot grisés, le linter coûte 200 points × le combo et tamponne « lint clean ✓ »", async ({ page }) => {
  const g = loadGrid("poo", 3); // un seul jeton au départ
  const w = ordered(g)[0];
  await open(page, g);
  await typeWord(page, g, w);
  await joker(page, "Linter");
  await expect(page.locator(".lint-stamp")).toHaveText("lint clean ✓");
  expect(await score(page)).toBe(0);
  await btn(page).click();
  await expect(page.locator(".dbg-item", { hasText: "Lettre" })).toBeDisabled();
  await expect(page.locator(".dbg-item", { hasText: "Mot" })).toBeDisabled();
  await expect(page.locator(".dbg-item", { hasText: "Linter" })).toContainText("−200");
  await page.locator(".dbg-item", { hasText: "Linter" }).click();
  expect(await score(page)).toBe(-200);
  expect(await stat(page, "erreurs")).toBe(0);
  // les effets s'effacent, le mot reste à valider
  await expect(page.locator(".lint-beam, .lint-stamp, .fx-lint")).toHaveCount(0);
  await expect(page.locator(".clue-list li.done")).toHaveCount(0);
});

test("rien à linter : aucun jeton dépensé", async ({ page }) => {
  await open(page, loadGrid("poo", 2));
  await joker(page, "Linter");
  await expect(page.locator(".toast")).toContainText("Remplis au moins une lettre");
  await expect(tokens(page)).toHaveText("◆◆");
});

test("panneau ouvert : taper une lettre le ferme et écrit dans la grille", async ({ page }) => {
  const g = loadGrid("poo", 2);
  const w = ordered(g)[0];
  await open(page, g);
  await selectWord(page, g, w);
  await btn(page).click();
  await page.keyboard.type(w.answer[0]);
  await expect(panel(page)).toBeHidden();
  await expect(cell(page, w.row, w.col).locator(".letter")).toHaveText(w.answer[0]);
});

test("animations réduites : les couleurs seulement, ni faisceau ni tampon", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  const g = loadGrid("poo", 2);
  const w = ordered(g)[0];
  await open(page, g);
  await typeWord(page, g, w);
  await joker(page, "Linter");
  await expect(cell(page, w.row, w.col)).toHaveClass(/correct/);
  await expect(page.locator(".lint-beam, .lint-stamp, .fx-lint, .fx-float")).toHaveCount(0);
  await expect(page.locator(".toast")).toContainText("Aucune erreur dans ce que tu as tapé.");
});
