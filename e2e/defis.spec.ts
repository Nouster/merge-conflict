import { expect, test, type Page } from "@playwright/test";
import { guessMystery, loadGrid, open, ordered, solveWord } from "./helpers";
import { answerQuestion, seed } from "./defis-helpers";

// #214 #475 Vrai ou faux des notions : seulement dans le pipeline ; les fiches se lisent, sans question

const stored = (page: Page) => page.evaluate(() => JSON.parse(localStorage.getItem("merge-conflict:defis:v1") ?? "null"));

const NO_QUIZ = ".fiche-panel :is(.defi-q, .defi-vf, .defi-a), .fiche-panel button:text-is('Vrai')";

test("fiche ouverte depuis une puce : lecture seule, « ✓ testée » si la notion est validée", async ({ page }) => {
  await seed(page, { git: ["COMMIT", "LOG"] }, { cards: { "git/COMMIT": { seen: [0], tested: true } }, hinted: true });
  await page.goto("./#/notions");
  await page.locator('button.notion[data-mot="COMMIT"]').click();
  await expect(page.locator(".fiche-panel .defi-badge")).toHaveText("✓ testée");
  await expect(page.locator(NO_QUIZ)).toHaveCount(0);
  await page.keyboard.press("Escape");
  await page.locator('button.notion[data-mot="LOG"]').click();
  await expect(page.locator(".fiche-panel h2")).toBeVisible();
  await expect(page.locator(`${NO_QUIZ}, .fiche-panel .defi-badge`)).toHaveCount(0);
});

test("erreur : la notion attend la prochaine fin de grille, puis revient avec l'autre affirmation", async ({ page }) => {
  const g = loadGrid("poo", 1);
  const mot = ordered(g)[0].answer;
  await seed(page, { poo: [mot] });
  await page.goto("./#/notions");
  await page.locator(".np-play").click();
  const first = await page.locator(".np-q p").innerText();
  await answerQuestion(page, "poo", [mot], false);
  await page.getByRole("button", { name: "Passer" }).click();
  await page.getByRole("button", { name: /^git push/ }).click();
  await expect(page.locator(".np-card")).toHaveAttribute("data-phase", "folded"); // pas de nouvel essai tout de suite
  // une fin de grille…
  await open(page, g);
  for (const w of ordered(g)) await solveWord(page, g, w);
  await guessMystery(page, g.mystery.answer);
  await expect(page.locator("dialog.end")).toBeVisible();
  await page.locator("dialog.end").evaluate((d: HTMLDialogElement) => d.close());
  // … et la notion est de nouveau à tester ; on ne garde qu'elle pour la retrouver
  await page.evaluate((m) => localStorage.setItem("merge-conflict:notions:v1", JSON.stringify({ poo: [m] })), mot);
  await page.goto("./#/notions");
  await page.reload();
  await page.locator(".np-play").click();
  await expect(page.locator(".np-q p")).not.toHaveText(first);
  await answerQuestion(page, "poo", [mot], true);
  await expect(page.locator(".np-why")).toContainText("✓ 1 passed");
});

test("5e notion testée : +1 ◆, ajouté aux jetons de la grille suivante", async ({ page }) => {
  const done = Object.fromEntries(["A", "B", "C", "D"].map((m) => [`git/${m}`, { seen: [0], tested: true }]));
  await seed(page, { git: ["COMMIT"] }, { cards: done, hinted: true });
  await page.goto("./#/notions");
  await page.locator(".np-play").click();
  await answerQuestion(page, "git", ["COMMIT"], true);
  expect((await stored(page)).bonus).toBe(1); // acquise dès la réponse, même sans git push
  const g = loadGrid("poo", 1);
  await open(page, g);
  await expect(page.locator(".cg-msg")).toHaveText("notions testées : +1 jeton ◆");
  expect((await stored(page)).bonus).toBe(0);
});

test("fin de grille : plus de bloc « fiches à tester » (#362), les fiches se testent depuis les notions", async ({ page }) => {
  const g = loadGrid("poo", 1);
  await open(page, g);
  await guessMystery(page, g.mystery.answer);
  for (const w of ordered(g)) await solveWord(page, g, w);
  const end = page.locator("dialog.end");
  await expect(end.locator(".end-notions")).toBeVisible({ timeout: 15000 });
  await expect(end.locator(".defi-cta")).toHaveCount(0);
});

test("fiche ouverte en pleine grille : lecture seule, puis retour à la grille", async ({ page }) => {
  const g = loadGrid("poo", 1);
  await open(page, g);
  const w = ordered(g)[0];
  await solveWord(page, g, w);
  await page.locator(`.log .gitshow[aria-label="Ouvrir la fiche ${w.answer}"]`).dispatchEvent("click");
  await expect(page.locator(".fiche-panel h2")).toBeVisible();
  await expect(page.locator(NO_QUIZ)).toHaveCount(0);
  await page.getByRole("button", { name: "Fermer la fiche" }).click();
  await expect(page.locator(".fiche-panel")).toHaveCount(0);
});

test("Hotfix : pas de vrai ou faux, et les ◆ gagnées attendent une vraie grille", async ({ page }) => {
  const { seedHotfix } = await import("./hotfix-helpers");
  await seedHotfix(page);
  await page.addInitScript(() => {
    if (!localStorage.getItem("merge-conflict:defis:v1")) localStorage.setItem("merge-conflict:defis:v1", JSON.stringify({ cards: {}, bonus: 1, hinted: true }));
  });
  await page.goto("./#/");
  await page.locator("button.gg-hotfix").click();
  await page.locator(".hf-card .hf-go").click();
  await expect(page.locator(".game.hotfix")).toBeVisible();
  expect((await stored(page)).bonus).toBe(1);
  await expect(page.locator(".cg-msg")).not.toHaveText(/notions testées/);
});
