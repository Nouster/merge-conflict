import { expect, test, type Page } from "@playwright/test";
import { commit, exam, seedExam, startExam, wrong } from "./examen-helpers";
import { everyGrid, guessMystery, loadGridK, open, playable, solveWord } from "./helpers";
import type { Grid } from "../src/types";

// #718 La tuile « Retour aux branches », et la prochaine grille à jouer quand le niveau n'en a plus
async function seed(page: Page, done: Grid[]) {
  await page.addInitScript((ids) => {
    sessionStorage.setItem("merge-conflict:intro-seen", "1");
    localStorage.setItem("merge-conflict:progress:v1", JSON.stringify(Object.fromEntries(ids.map((id) => [id, { best: 1, stars: 3, plays: 1 }]))));
  }, done.map((g) => g.id));
}

async function finish(page: Page, g: Grid) {
  await open(page, g);
  await guessMystery(page, g.mystery.answer);
  for (const w of playable(g)) await solveWord(page, g, w);
  const end = page.locator("dialog.end");
  await expect(end).toBeVisible({ timeout: 20_000 });
  await expect(page.getByText("git switch main")).toHaveCount(0);
  return end;
}

const tile = (page: Page) => page.locator(".mcb-home");

async function goHome(page: Page) {
  const b = (await tile(page).boundingBox())!;
  expect(b.height).toBeGreaterThanOrEqual(48);
  await expect(tile(page)).toHaveAccessibleName("Retour aux branches");
  await expect(tile(page).locator("svg")).toHaveCount(1);
  await tile(page).click();
  await expect(page).toHaveURL(/#\/$/);
  await expect(page.locator(".home")).toBeVisible();
}

export function retourJourneys() {
  test.describe.configure({ timeout: 120_000 });
  test.beforeEach(async ({ page }) => page.emulateMedia({ reducedMotion: "reduce" }));

  test("dernière grille d'une branche : la commande ouvre la branche suivante, la tuile mène à l'accueil", async ({ page }) => {
    const all = everyGrid();
    const poo = all.filter((g) => g.theme === "poo");
    const after = all[all.indexOf(poo.at(-1)!) + 1];
    await seed(page, poo.slice(0, -1));
    const end = await finish(page, poo.at(-1)!);
    const go = end.locator(".end-next");
    await expect(go).toContainText(`git switch ${after.branch}`);
    await expect(go).toContainText(`· ${after.title}`);
    await expect(go).toHaveAccessibleName(new RegExp(`· ${after.title}, 1/`));
    await goHome(page);
  });

  test("grille sautée : la commande y revient", async ({ page }) => {
    const [first, skipped, third, fourth, fifth] = [1, 2, 3, 4, 5].map((k) => loadGridK("poo", 1, k));
    await seed(page, [first, third, fourth]);
    const end = await finish(page, fifth);
    await expect(end.locator(".end-next")).toHaveAccessibleName(`Grille suivante : ${skipped.title}, 2/5`);
    await end.locator(".end-next").click();
    await expect(page).toHaveURL(/#\/poo\/1\/2$/);
  });

  test("tout est fini : aucune commande, la tuile reste", async ({ page }) => {
    const all = everyGrid();
    const last = all.filter((g) => g.theme === "poo").at(-1)!;
    await seed(page, all.filter((g) => g !== last));
    const end = await finish(page, last);
    await expect(end.locator(".end-next")).toHaveCount(0);
    await goHome(page);
  });

  test("examen raté sans grille en attente : la prochaine grille, puis la tuile", async ({ page }) => {
    await seedExam(page, { exam: 1 });
    const grid = await startExam(page, 1);
    for (const w of grid.words.slice(0, 4)) await commit(page, w, wrong(w));
    const card = exam.card(page);
    await expect(card).toHaveAccessibleName(/refusé$/, { timeout: 15_000 });
    await expect(card.getByRole("button", { name: /^Grille suivante : / })).toContainText("git switch");
    await expect(card.getByText("git switch main")).toHaveCount(0);
    await goHome(page);
  });
}
