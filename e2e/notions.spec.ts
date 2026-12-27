import { expect, test, type Page } from "@playwright/test";
import { guessMystery, joker, loadGrid, open, ordered, solveWord, typeWord } from "./helpers";

// #21 Notions débloquées : mémorisées dans le navigateur, à part de la progression
const KEY = "merge-conflict:notions:v1";
const unlocked = (page: Page) =>
  page.evaluate((k) => JSON.parse(localStorage.getItem(k) ?? "{}") as Record<string, string[]>, KEY);
const g1 = loadGrid("poo", 1);
const g2 = loadGrid("poo", 2);

test("un mot trouvé est débloqué, et le reste après rechargement", async ({ page }) => {
  const w = ordered(g1)[0];
  await open(page, g1);
  expect(await unlocked(page)).toEqual({});
  await solveWord(page, g1, w);
  expect((await unlocked(page)).poo).toEqual([w.answer]);
  await page.reload();
  expect((await unlocked(page)).poo).toEqual([w.answer]);
});

test("un mot révélé avec un jeton est débloqué", async ({ page }) => {
  const w = ordered(g1)[0];
  await open(page, g1);
  await page.locator(".clue-list li").first().click();
  await joker(page, "Mot");
  await expect(page.locator(".clue-list li.done")).toHaveCount(1); // #671 les ◆ volent jusqu'au mot, puis il se remplit
  expect((await unlocked(page)).poo).toEqual([w.answer]);
});

test("un mot faux n'est pas débloqué", async ({ page }) => {
  const w = ordered(g2)[0];
  await open(page, g2);
  await typeWord(page, g2, w, "X".repeat(w.answer.length));
  await page.keyboard.press("Enter");
  expect((await unlocked(page)).poo ?? []).toEqual([]);
});

test("le merge final trouvé est débloqué, une mauvaise proposition non", async ({ page }) => {
  await open(page, g1);
  await guessMystery(page, "Z".repeat(g1.mystery.answer.length));
  expect((await unlocked(page)).poo ?? []).toEqual([]);
  await guessMystery(page, g1.mystery.answer);
  expect((await unlocked(page)).poo).toEqual([g1.mystery.answer]);
});

test("les records et étoiles existants ne sont pas touchés", async ({ page }) => {
  await page.goto("./#/");
  await page.evaluate(() => localStorage.setItem("merge-conflict:progress:v1", JSON.stringify({ "poo-1": { best: 1234, stars: 2, plays: 3 } })));
  await open(page, g1);
  await solveWord(page, g1, ordered(g1)[0]);
  const progress = await page.evaluate(() => localStorage.getItem("merge-conflict:progress:v1"));
  expect(JSON.parse(progress!)).toEqual({ "poo-1": { best: 1234, stars: 2, plays: 3 } });
  await page.goto("./#/");
  // #319 HEAD reste sur la grille jouée : elle est montrée
  await expect(page.locator("a.level.done").first().locator(".checks .mck.on")).toHaveCount(2); // HEAD cache le record sous sa pastille
});

test("une grille complète débloque tous ses mots et son merge final", async ({ page }) => {
  await open(page, g1);
  await guessMystery(page, g1.mystery.answer);
  for (const w of ordered(g1)) await solveWord(page, g1, w);
  await expect(page.locator("dialog.end")).toBeVisible();
  const list = (await unlocked(page)).poo;
  expect(new Set(list)).toEqual(new Set([g1.mystery.answer, ...g1.words.map((w) => w.answer)]));
});

test("stockage indisponible : le jeu continue", async ({ page }) => {
  await page.addInitScript(() => {
    const orig = Storage.prototype.setItem;
    Storage.prototype.setItem = function (k: string, v: string) {
      if (k.includes("notions")) throw new Error("quota");
      return orig.call(this, k, v);
    };
  });
  const w = ordered(g1)[0];
  await open(page, g1);
  await solveWord(page, g1, w);
  await expect(page.locator(".clue-list li.done")).toHaveCount(1);
});
