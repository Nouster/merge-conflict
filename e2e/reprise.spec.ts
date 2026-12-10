import { expect, test, type Page } from "@playwright/test";
import { guessMystery, loadGrid, open, ordered, score, solveWord, stat, typeWord } from "./helpers";

// #273 Quitter une grille avant la fin la garde ; la rouvrir la reprend
const g = loadGrid("poo", 1);
const words = ordered(g);
const SAVES = "merge-conflict:grid-saves:v1";
const saves = (page: Page) => page.evaluate((k) => JSON.parse(localStorage.getItem(k) ?? "{}"), SAVES) as Promise<Record<string, unknown>>;

/** Deux mots trouvés, un mot faux commité (une erreur), un mot à moitié tapé. */
async function play(page: Page) {
  await open(page, g);
  await solveWord(page, g, words[0]);
  await solveWord(page, g, words[1]);
  await typeWord(page, g, words[2], "X".repeat(words[2].answer.length));
  await page.keyboard.press("Enter");
  await expect.poll(() => stat(page, "erreurs")).toBe(1);
  await typeWord(page, g, words[3], words[3].answer.slice(0, 2));
}

test("accueil puis retour dans la grille : mots, lettres, erreurs et jetons repris, avec « Grille reprise »", async ({ page }) => {
  await play(page);
  const before = { score: await score(page), tokens: await page.locator(".stats").innerText() };
  await page.goto("./#/");
  await expect(page.locator(".gitgraph")).toBeVisible();
  expect(Object.keys(await saves(page))).toEqual(["poo-1"]);
  await page.goto("./#/poo/1");
  await expect(page.locator(".grid")).toBeVisible();
  await expect(page.locator(".clue-list li.done")).toHaveCount(2);
  expect(await stat(page, "erreurs")).toBe(1);
  await expect(page.locator(".cg-msg.show")).toHaveText("Grille reprise");
  const text = await page.locator(".stats").innerText();
  expect(text.match(/◆+◇*/)?.[0]).toBe(before.tokens.match(/◆+◇*/)?.[0]);
  expect(await score(page)).toBe(before.score);
  // les deux premières lettres du mot à moitié tapé sont revenues
  const first = page.locator(`.cell[data-r="${words[3].row}"][data-c="${words[3].col}"] .letter`);
  await expect(first).toHaveText(words[3].answer[0]);
  // on continue la grille normalement
  await solveWord(page, g, words[3]);
  await expect(page.locator(".clue-list li.done")).toHaveCount(3);
});

test("la reprise tient aussi après un rechargement de la page", async ({ page }) => {
  await play(page);
  await page.reload();
  await expect(page.locator(".grid")).toBeVisible();
  await expect(page.locator(".clue-list li.done")).toHaveCount(2);
  expect(await stat(page, "erreurs")).toBe(1);
});

test("abandonner la grille efface la sauvegarde", async ({ page }) => {
  await play(page);
  await page.goto("./#/");
  expect(Object.keys(await saves(page))).toEqual(["poo-1"]);
  // abandonner : le menu du profil en partie
  await page.goto("./#/poo/1");
  await expect(page.locator(".clue-list li.done")).toHaveCount(2);
  await page.locator(".ab-av").click();
  await page.getByRole("menuitem", { name: "Abandonner la grille" }).click();
  await expect(page.locator(".gitgraph")).toBeVisible();
  expect(await saves(page)).toEqual({});
  await page.goto("./#/poo/1");
  await expect(page.locator(".clue-list li.done")).toHaveCount(0);
  expect(await stat(page, "erreurs")).toBe(0);
});

test("sauvegarde abîmée : la grille démarre à neuf, sans erreur", async ({ page }) => {
  const errors: string[] = [];
  page.on("pageerror", (e) => errors.push(e.message));
  await page.addInitScript(([k]) => localStorage.setItem(k, '{"poo-1":{"v":1,"score":"x"}}'), [SAVES]);
  await open(page, g);
  await expect(page.locator(".clue-list li.done")).toHaveCount(0);
  await page.addInitScript(([k]) => localStorage.setItem(k, "pas du json"), [SAVES]);
  await page.reload();
  await expect(page.locator(".grid")).toBeVisible();
  expect(errors).toEqual([]);
});

test("une sauvegarde par grille : une autre grille n'est pas touchée", async ({ page }) => {
  await play(page);
  await page.goto("./#/poo/2");
  await expect(page.locator(".grid")).toBeVisible();
  await expect(page.locator(".clue-list li.done")).toHaveCount(0);
  await page.goto("./#/poo/1");
  await expect(page.locator(".clue-list li.done")).toHaveCount(2);
});

test("grille finie : la sauvegarde disparaît", async ({ page }) => {
  await play(page);
  await page.goto("./#/");
  expect(Object.keys(await saves(page))).toEqual(["poo-1"]);
  await page.goto("./#/poo/1");
  await expect(page.locator(".clue-list li.done")).toHaveCount(2);
  await guessMystery(page, g.mystery.answer);
  for (const w of words.slice(2)) await solveWord(page, g, w);
  await expect(page.locator("dialog.end")).toBeVisible();
  expect(await saves(page)).toEqual({});
  await page.locator("dialog.end").getByRole("link", { name: "Accueil" }).click();
  await page.goto("./#/poo/1");
  await expect(page.locator(".clue-list li.done")).toHaveCount(0); // grille neuve, pas de reprise
});
