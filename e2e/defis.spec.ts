import { expect, test, type Page } from "@playwright/test";
import { guessMystery, loadGrid, open, ordered, solveWord } from "./helpers";
import { choiceFor, defisOf, plain, seed } from "./defis-helpers";

// #214 Vrai ou faux dans la fiche : question sous le titre, réponse à la fin, sans chrono ni pénalité

const stored = (page: Page) => page.evaluate(() => JSON.parse(localStorage.getItem("merge-conflict:defis:v1") ?? "null"));

async function openFromNotions(page: Page, mot: string) {
  await page.goto("./#/notions");
  await page.locator(`button.notion[data-mot="${mot}"]`).click();
  await expect(page.locator(".fiche-panel")).toBeVisible();
}

test("bonne réponse : ✓ 1 passed, phrase surlignée, fiche testée, jauge 1/5", async ({ page }) => {
  await seed(page, { git: ["COMMIT", "LOG"] });
  await openFromNotions(page, "COMMIT");
  // la question sous le titre, sans boutons ; la bulle de découverte la première fois
  await expect(page.locator(".fiche-body h2 + .defi-top .defi-q")).toContainText("Vrai ou faux ?");
  await expect(page.locator(".defi-top button")).toHaveCount(0);
  await expect(page.locator(".defi-hint")).toHaveText("hint: Trouve la réponse dans la fiche. 5 bonnes réponses = +1 ◆.");
  // la réponse à la fin de la fiche
  await expect(page.locator(".fiche-body > :last-child")).toHaveClass(/defi-a/);
  const vf = page.locator(".defi-vf");
  await expect(vf).toHaveText(["Vrai", "Faux"]);
  for (const b of await vf.all()) expect((await b.boundingBox())!.height).toBeGreaterThanOrEqual(48);
  const { label, idx } = await choiceFor(page, "git", "COMMIT");
  await page.getByRole("button", { name: label, exact: true }).click();
  const res = page.locator(".defi-res");
  await expect(res).toHaveAttribute("role", "status");
  await expect(res).toContainText("✓ 1 passed");
  await expect(res).toContainText(plain(defisOf("git", "COMMIT")[idx].explication));
  await expect(page.locator(".defi-top")).toHaveClass(/ok/);
  await expect(page.locator(".defi-hl")).toHaveCount(1);
  await expect(page.locator(".defi-hl")).toContainText(plain(defisOf("git", "COMMIT")[idx].phrase).slice(0, 20));
  await expect(page.getByRole("button", { name: "↑ voir la phrase surlignée" })).toBeVisible();
  await expect(page.locator(".defi-badge")).toHaveText("✓ testée");
  await expect(page.locator(".defi-gauge")).toContainText("1/5 → +1 ◆");
  await expect(vf.first()).toHaveAttribute("aria-disabled", "true");
  await expect(page.locator(".defi-hint")).toHaveCount(0);
  expect((await stored(page)).tested).toBe(1);
  // rouverte : le résultat reste, la bulle ne revient pas
  await page.getByRole("button", { name: "Retour aux notions" }).click();
  await expect(page.locator(".fiche-panel")).toHaveCount(0);
  await expect(page.locator('button.notion[data-mot="COMMIT"] .nb-st')).toHaveClass(/tested/);
  await page.locator('button.notion[data-mot="LOG"]').click();
  await expect(page.locator(".defi-hint")).toHaveCount(0);
});

test("erreur : pas de pénalité, la fiche revient à la prochaine fin de grille avec l'autre affirmation", async ({ page }) => {
  const g = loadGrid("poo", 1);
  const mot = ordered(g)[0].answer;
  await seed(page, { poo: [mot] });
  await openFromNotions(page, mot);
  const first = await choiceFor(page, "poo", mot, false);
  await page.getByRole("button", { name: first.label, exact: true }).click();
  await expect(page.locator(".defi-res")).toContainText("✗ 1 failed");
  await expect(page.locator(".defi-top")).toHaveClass(/ko/);
  await expect(page.locator(".defi-after .defi-hint")).toHaveText("hint: Pas de pénalité. Cette fiche reviendra à ta prochaine fin de grille.");
  await expect(page.locator(".defi-hl")).toHaveCount(1);
  // pas de nouvel essai tout de suite
  await page.keyboard.press("Escape");
  await page.locator(`button.notion[data-mot="${mot}"]`).click();
  await expect(page.locator(".defi-vf").first()).toHaveAttribute("aria-disabled", "true");
  await expect(page.locator(".defi-res")).toContainText("✗ 1 failed");
  await page.keyboard.press("Escape");
  // une fin de grille…
  await open(page, g);
  for (const w of ordered(g)) await solveWord(page, g, w);
  await guessMystery(page, g.mystery.answer);
  await expect(page.locator("dialog.end")).toBeVisible();
  await page.locator("dialog.end").evaluate((d: HTMLDialogElement) => d.close());
  // … et la fiche revient, avec l'autre affirmation
  await openFromNotions(page, mot);
  await expect(page.locator(".defi-vf").first()).not.toHaveAttribute("aria-disabled", "true");
  const again = await choiceFor(page, "poo", mot);
  expect(again.idx).toBe(1 - first.idx);
  await page.getByRole("button", { name: again.label, exact: true }).click();
  await expect(page.locator(".defi-res")).toContainText("✓ 1 passed");
});

test("5e fiche testée : +1 ◆, ajouté aux jetons de la grille suivante", async ({ page }) => {
  const done = Object.fromEntries(["A", "B", "C", "D"].map((m) => [`git/${m}`, { seen: [0], tested: true }]));
  await seed(page, { git: ["COMMIT"] }, { cards: done, hinted: true });
  await openFromNotions(page, "COMMIT");
  await expect(page.locator(".defi-bank")).toBeHidden();
  const { label } = await choiceFor(page, "git", "COMMIT");
  await page.getByRole("button", { name: label, exact: true }).click();
  await expect(page.locator(".defi-gauge")).toContainText("5/5 → +1 ◆");
  await expect(page.locator(".defi-toast")).toHaveText("+1 ◆ · 5 fiches testées");
  await expect(page.locator(".defi-bank")).toHaveText("◆ 1");
  expect((await stored(page)).bonus).toBe(1);
  await page.keyboard.press("Escape");
  const g = loadGrid("poo", 1);
  await open(page, g);
  await expect(page.locator(".cg-msg")).toHaveText("fiches testées : +1 jeton ◆");
  expect((await stored(page)).bonus).toBe(0);
});

test("fin de grille : « ◆ N fiches à tester », fiche suivante de la grille, puis le résumé", async ({ page }) => {
  const g = loadGrid("poo", 1);
  await page.addInitScript(() => sessionStorage.setItem("merge-conflict:intro-seen", "1"));
  await open(page, g);
  for (const w of ordered(g)) await solveWord(page, g, w);
  await guessMystery(page, g.mystery.answer);
  const end = page.locator("dialog.end");
  const cta = end.locator(".defi-cta");
  const n = g.words.length + 1;
  await expect(cta).toHaveText(`◆ ${n} fiches à tester ›`, { timeout: 15000 });
  await cta.click();
  await expect(end.locator(".fiche-panel")).toBeVisible();
  // une bonne réponse, puis « Fiche suivante › »
  const mot1 = await end.locator(".fiche-kicker code").innerText();
  const c1 = await choiceFor(page, "poo", mot1);
  await page.getByRole("button", { name: c1.label, exact: true }).click();
  await page.getByRole("button", { name: "Fiche suivante ›" }).click();
  const mot2 = await end.locator(".fiche-kicker code").innerText();
  expect(mot2).not.toBe(mot1);
  expect([...g.words.map((w) => w.answer), g.mystery.answer]).toContain(mot2);
  await page.getByRole("button", { name: "Fermer la fiche" }).click();
  await expect(cta).toHaveText(`◆ ${n - 1} fiches à tester ›`);
});

test("fiche ouverte en pleine grille : la question, et « Retour à la grille »", async ({ page }) => {
  const g = loadGrid("poo", 1);
  await open(page, g);
  const w = ordered(g)[0];
  await solveWord(page, g, w);
  await page.locator(`.log .gitshow[aria-label="Ouvrir la fiche ${w.answer}"]`).dispatchEvent("click");
  await expect(page.locator(".defi-q")).toBeVisible();
  const { label } = await choiceFor(page, "poo", w.answer);
  await page.getByRole("button", { name: label, exact: true }).click();
  await expect(page.getByRole("button", { name: "Fiche suivante ›" })).toHaveCount(0);
  await page.getByRole("button", { name: "Retour à la grille" }).click();
  await expect(page.locator(".fiche-panel")).toHaveCount(0);
});

test("page Notions : filtres toutes / à tester / testées", async ({ page }) => {
  await seed(page, { git: ["COMMIT", "LOG", "ADD"] }, { cards: { "git/COMMIT": { seen: [0], tested: true } }, hinted: true });
  await page.goto("./#/notions");
  const chips = page.locator(".nb-filter .fc");
  await expect(chips).toHaveText(["toutes (3)", "à tester (2)", "testées (1)"]);
  await chips.nth(1).click();
  await expect(chips.nth(1)).toHaveAttribute("aria-pressed", "true");
  await expect(page.locator("button.notion[data-mot]")).toHaveCount(2);
  await chips.nth(2).click();
  await expect(page.locator("button.notion[data-mot]")).toHaveCount(1);
  await expect(page.locator('button.notion[data-mot="COMMIT"]')).toBeVisible();
});

test("git help : la section Vrai ou faux des fiches", async ({ page }) => {
  await page.addInitScript(() => sessionStorage.setItem("merge-conflict:intro-seen", "1"));
  await page.goto("./#/");
  await page.locator(".appnav .ab-me").click();
  await page.getByRole("menuitem", { name: "git help" }).click();
  await expect(page.locator(".gh-grp", { hasText: "Vrai ou faux des fiches" })).toBeVisible();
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
  await expect(page.locator(".cg-msg")).not.toHaveText(/fiches testées/);
});
