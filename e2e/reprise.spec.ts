import { expect, test, type Page } from "@playwright/test";
import { gems, guessMystery, loadGrid, open, ordered, score, solveWord, stat, typeWord } from "./helpers";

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

test("accueil puis retour dans la grille : mots, lettres, erreurs et debugs repris, avec « Grille reprise »", async ({ page }) => {
  await play(page);
  const before = { score: await score(page), tokens: await gems(page).count() };
  await page.goto("./#/");
  await expect(page.locator(".gitgraph")).toBeVisible();
  expect(Object.keys(await saves(page))).toEqual(["poo-1"]);
  await page.goto("./#/poo/1");
  await expect(page.locator(".grid")).toBeVisible();
  await expect(page.locator(".clue-list li.done")).toHaveCount(2);
  expect(await stat(page, "erreurs")).toBe(1);
  await expect(page.locator(".cg-msg.show")).toHaveText("Grille reprise");
  await expect(gems(page)).toHaveCount(before.tokens);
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

test("--abort relance la grille sur place et efface la sauvegarde", async ({ page }) => {
  await play(page);
  await page.goto("./#/");
  expect(Object.keys(await saves(page))).toEqual(["poo-1"]);
  // abandonner : maintenir « git merge --abort » sur la ligne HUD
  await page.goto("./#/poo/1");
  await expect(page.locator(".clue-list li.done")).toHaveCount(2);
  await page.locator(".hud .abort").click({ delay: 1500 });
  await expect(page.locator(".clue-list li.done")).toHaveCount(0);
  await expect(page).toHaveURL(/#\/poo\/1$/);
  expect(await score(page)).toBe(0);
  expect(await saves(page)).toEqual({});
  await page.reload();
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
  await page.locator("dialog.end").getByRole("link", { name: "Retour aux branches" }).click();
  await page.goto("./#/poo/1");
  await expect(page.locator(".clue-list li.done")).toHaveCount(0); // grille neuve, pas de reprise
});

test("sortir par la flèche : « grille gardée », seulement si quelque chose a été joué", async ({ page }) => {
  await open(page, g);
  const note = page.locator(".kept-msg");
  await page.locator(".game .back").click();
  await expect(page.locator(".gitgraph")).toBeVisible();
  await expect(note).toHaveCount(0);
  await page.goto("./#/poo/1");
  await typeWord(page, g, words[0], words[0].answer.slice(0, 2));
  await expect(page.locator(".game .back")).toContainText("Branches");
  await page.locator(".game .back").click();
  await expect(note).toHaveText("✓ grille gardée");
});
