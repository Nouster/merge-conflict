import { expect, test, type Page } from "@playwright/test";
import { loadGrid, open, ordered, score, solveWord } from "./helpers";

// #277 Jetons : départ 3 / 2 / 1, un jeton de combo par grille, 5 au plus (le surplus : +100 points)
const tokens = (page: Page) => page.locator(".hc-tok strong");
const count = async (page: Page) => [...((await tokens(page).textContent()) ?? "")].filter((c) => c === "◆").length;
const bank = (page: Page, n: number) =>
  page.addInitScript((b) => localStorage.setItem("merge-conflict:defis:v1", JSON.stringify({ cards: {}, tested: 0, bonus: b, hinted: false, failNoted: false })), n);

for (const [level, start] of [[1, 3], [2, 2], [3, 1]] as const)
  test(`niveau ${level} : ${start} jeton${start > 1 ? "s" : ""} au départ`, async ({ page }) => {
    await open(page, loadGrid("poo", level));
    expect(await count(page)).toBe(start);
  });

test("jetons des fiches testées : plafond de 5, l'excédent donne 100 points chacun", async ({ page }) => {
  await bank(page, 4); // 3 + 4 = 7, deux de trop
  await open(page, loadGrid("poo", 1));
  expect(await count(page)).toBe(5);
  await expect(page.locator(".cg-msg.show")).toContainText("◆ plein");
  expect(await score(page)).toBe(200);
});

test("jetons des fiches testées sous le plafond : tous gardés, pas de points", async ({ page }) => {
  await bank(page, 2);
  await open(page, loadGrid("poo", 1));
  expect(await count(page)).toBe(5);
  expect(await score(page)).toBe(0);
});

test("long combo : un seul jeton par grille, les séries suivantes rapportent +100, jamais plus de 5", async ({ page }) => {
  const g = loadGrid("poo", 1);
  await open(page, g);
  const start = await count(page);
  // tous les messages de la jauge, au fil de la partie
  await page.evaluate(() => {
    const w = window as unknown as { __msgs: string[] };
    w.__msgs = [];
    const el = document.querySelector(".cg-msg")!;
    new MutationObserver(() => el.textContent && w.__msgs.push(el.textContent)).observe(el, { childList: true, characterData: true, subtree: true });
  });
  let max = start;
  for (const w of ordered(g).slice(0, 11)) {
    await solveWord(page, g, w);
    max = Math.max(max, await count(page));
  }
  await page.waitForTimeout(2500);
  expect(await count(page)).toBe(start + 1);
  expect(max).toBeLessThanOrEqual(5);
  const msgs = await page.evaluate(() => (window as unknown as { __msgs: string[] }).__msgs);
  expect(msgs.filter((m) => m.includes("+1 jeton"))).toHaveLength(1); // un seul jeton de combo
  expect(msgs.filter((m) => m.includes("série tenue · +100")).length).toBeGreaterThanOrEqual(1);
});

test("au plafond, le jeton de combo devient 100 points : « ◆ plein · +100 »", async ({ page }) => {
  await bank(page, 2); // 3 + 2 = 5, plein dès le départ
  const g = loadGrid("poo", 1);
  await open(page, g);
  const words = ordered(g);
  for (const w of words.slice(0, 5)) await solveWord(page, g, w); // 5ᵉ mot : ×3
  await page.waitForTimeout(2500); // le message des fiches testées s'efface
  await solveWord(page, g, words[5]);
  await solveWord(page, g, words[6]);
  await expect(page.locator(".cg-msg.show")).toHaveText("◆ plein · +100");
  await page.waitForTimeout(1500);
  expect(await count(page)).toBe(5);
});

test("un jeton bonus dépensé laisse son losange vide : 3 sur 4, même après reprise", async ({ page }) => {
  await bank(page, 1);
  await open(page, loadGrid("poo", 1));
  await expect(tokens(page)).toHaveText("◆◆◆◆");
  await page.getByRole("button", { name: /Révéler la lettre/ }).click();
  await expect(tokens(page)).toHaveText("◆◆◆◇");
  // aller-retour par l'accueil, sans rechargement (bank() redonnerait un jeton)
  await page.goto("./#/");
  await expect(page.locator(".gitgraph")).toBeVisible();
  await page.goto("./#/poo/1");
  await expect(page.locator(".grid")).toBeVisible();
  await expect(tokens(page)).toHaveText("◆◆◆◇");
});
