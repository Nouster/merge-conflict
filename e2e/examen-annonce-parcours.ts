import { expect, test, type Locator, type Page } from "@playwright/test";
import { AT, GRADES, commit, exam, examGrid, playable as examPlayable, solveAll, stored, wrong } from "./examen-helpers";
import { everyGrid, guessMystery, loadGrid, loadGridK, open, playable, solveWord } from "./helpers";

// #690 Examen débloqué : l'annonce sur l'écran de fin, puis le retour à la grille suivante
const g = loadGrid("poo", 1);
const next = loadGridK("poo", 1, 2);
const NEXT_NAME = `Grille suivante : ${next.title} 2/5`;

/** Le joueur du grade d'avant, à une notion du seuil, sans aucune notion de la branche jouée. */
async function seed(page: Page, i: number) {
  const known: Record<string, string[]> = {};
  const seen = new Set<string>();
  for (const x of everyGrid().filter((x) => x.theme !== g.theme))
    for (const w of [...x.words, x.mystery]) {
      if (seen.size >= AT[i] - 1 || seen.has(`${x.theme}/${w.answer}`)) continue;
      seen.add(`${x.theme}/${w.answer}`);
      (known[x.theme] ??= []).push(w.answer);
    }
  await page.addInitScript(
    ([words, grade]) => {
      sessionStorage.setItem("merge-conflict:intro-seen", "1");
      if (sessionStorage.getItem("seeded")) return;
      sessionStorage.setItem("seeded", "1");
      localStorage.setItem("merge-conflict:notions:v1", words);
      localStorage.setItem("merge-conflict:notions-read:v1", words);
      localStorage.setItem("merge-conflict:grade-seen:v2", grade);
      localStorage.setItem("merge-conflict:hotfix:v1", "{}");
      localStorage.setItem("merge-conflict:exams:v1", "{}");
    },
    [JSON.stringify(known), String(i - 1)] as const,
  );
}

async function finish(page: Page) {
  await open(page, g);
  await guessMystery(page, g.mystery.answer);
  for (const w of playable(g)) await solveWord(page, g, w);
  const end = page.locator("dialog.end");
  await expect(end).toBeVisible({ timeout: 20_000 });
  return end;
}

const press = async (b: Locator) => {
  await expect(b).not.toHaveAttribute("aria-disabled", "true", { timeout: 15_000 });
  await b.click();
};

/** De l'écran de fin jusqu'à la grille de l'examen. */
async function take(page: Page, i: number) {
  const end = await finish(page);
  await press(end.getByRole("button", { name: `Passer l'examen ${GRADES[i]}` }));
  await press(exam.card(page).getByRole("button", { name: `Commencer l'examen ${GRADES[i]}` }));
  await examPlayable(page);
  return examGrid(page, i);
}

export function announceJourneys() {
  test.describe.configure({ timeout: 120_000 });

  test("annonce : le score ne bouge pas, la commande devient l'examen, une seule fois", async ({ page }) => {
    await seed(page, 1);
    const end = await finish(page);
    const score = end.locator(".ci-score");
    const top = async () => Math.round((await score.boundingBox())!.y);
    const before = await top();
    const go = end.getByRole("button", { name: `Passer l'examen ${GRADES[1]}` });
    await expect(go).not.toHaveAttribute("aria-disabled", "true", { timeout: 15_000 });
    await expect(go).toContainText("passer l'examen");
    await expect(go).toContainText(`${GRADES[1]} · Code review`);
    await expect(end.locator(".xp-card")).toHaveClass(/ready/);
    await expect(end.locator(".xp-head")).toContainText("Examen débloqué");
    await expect(end.getByRole("status").filter({ hasText: `Examen débloqué : ${GRADES[1]}` })).toHaveCount(1);
    await expect(end.locator(".exam-event")).toHaveCount(0);
    expect(await top()).toBe(before);
    expect((await stored(page, "onboarding:v1")).met).toContain("exam:1.0");
    await go.click();
    await expect(exam.card(page)).toHaveAccessibleName(`Examen ${GRADES[1]}`);
    await exam.card(page).getByRole("button", { name: "Plus tard" }).click();
    await end.getByRole("button", { name: NEXT_NAME }).click();
    await expect(page).toHaveURL(new RegExp(`#/poo/1/2$`));
  });

  test("animations réduites : l'état final tout de suite", async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await seed(page, 1);
    const end = await finish(page);
    await expect(end.locator(".xp-card")).toHaveClass(/ready/, { timeout: 500 });
    await expect(end.locator(".exam-next")).not.toHaveAttribute("aria-disabled", "true", { timeout: 500 });
    await expect(page.locator(".exam-spark")).toHaveCount(0);
  });

  test("réussi : la promotion ramène à la grille suivante", async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await seed(page, 1);
    await solveAll(page, await take(page, 1));
    await press(exam.card(page).getByRole("button", { name: `Devenir ${GRADES[1]}` }));
    const promo = page.getByRole("alertdialog");
    await expect(promo.getByRole("button", { name: "Retour aux branches" })).toBeVisible();
    await press(promo.getByRole("button", { name: NEXT_NAME }));
    await expect(page).toHaveURL(new RegExp(`#/poo/1/2$`));
  });

  test("raté : la grille suivante, et la tuile de retour mène à l'accueil", async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await seed(page, 1);
    const grid = await take(page, 1);
    for (const w of grid.words.slice(0, 4)) await commit(page, w, wrong(w));
    const card = exam.card(page);
    await expect(card).toHaveAccessibleName(/refusé$/, { timeout: 15_000 });
    await expect(card.getByRole("button", { name: NEXT_NAME })).toContainText("git switch");
    await expect(card.getByRole("button", { name: "Revenir aux grilles" })).toHaveCount(0);
    await card.getByRole("button", { name: "Retour aux branches" }).click();
    await expect(page.locator(".home")).toBeVisible();
  });

  for (const plug of [true, false])
    test(`univers gagné : le Setup garde la grille en bas${plug ? ", après avoir branché" : ", sans brancher"}`, async ({ page }) => {
      await page.emulateMedia({ reducedMotion: "reduce" });
      await page.setViewportSize({ width: 360, height: 640 });
      await seed(page, 3);
      await solveAll(page, await take(page, 3));
      await press(exam.card(page).getByRole("button", { name: `Devenir ${GRADES[3]}` }));
      await press(page.getByRole("alertdialog").getByRole("button", { name: "Continuer" }));
      const won = page.getByRole("dialog", { name: /^Univers débloqué/ });
      await expect(won.getByRole("button", { name: NEXT_NAME })).toBeVisible();
      await press(won.getByRole("button", { name: "Ouvrir le Setup" }));
      const all = page.getByRole("button", { name: /^Brancher les 8 puces/ });
      await expect(all).toBeInViewport({ ratio: 1 });
      const later = page.locator(".su-next").getByRole("button", { name: NEXT_NAME });
      await expect(later).toBeInViewport({ ratio: 1 });
      await expect(later).toHaveClass(/mcb-secondary/);
      if (plug) {
        await press(all);
        await expect(later).toHaveClass(/mcb-primary/, { timeout: 20_000 });
      }
      await press(later);
      await expect(page).toHaveURL(new RegExp(`#/poo/1/2$`));
      await page.goto("./#/setup");
      await expect(page.locator(".su-next")).toHaveCount(0);
    });

  test("la ligne de carrière touche le logo de l'examen", async ({ page }) => {
    await page.addInitScript(() => localStorage.removeItem("merge-conflict:xp-screen:v1"));
    await seed(page, 1);
    await open(page, g);
    await guessMystery(page, g.mystery.answer);
    for (const w of playable(g)) await solveWord(page, g, w);
    const boss = page.locator(".xp-screen .xp-boss.struck");
    await expect(boss).toBeVisible({ timeout: 30_000 });
    const gap = await page.evaluate(() => {
      const rect = (s: string) => document.querySelector(s)!.getBoundingClientRect();
      return rect(".xp-screen .xp-boss.struck").top - rect(".xp-screen .xp-words-fill").bottom;
    });
    expect(gap).toBeLessThanOrEqual(1);
  });
}
