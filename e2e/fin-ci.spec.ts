import { expect, test, type Page } from "@playwright/test";
import { guessMystery, loadGrid, open, ordered, selectWord, solveWord } from "./helpers";

// #145 Écran de fin façon run de CI : les 3 checks sont 3 jobs, puis le récapitulatif
const g = loadGrid("poo", 1);

async function play(page: Page, opts: { errors?: number; early?: boolean } = {}) {
  await open(page, g);
  if (opts.early !== false) await guessMystery(page, g.mystery.answer);
  const [first, ...rest] = ordered(g);
  for (const wrong of ["Q", "W", "X"].slice(0, opts.errors ?? 0)) {
    await selectWord(page, g, first);
    await page.keyboard.type(wrong.repeat(first.answer.length));
    await page.keyboard.press("Enter");
  }
  await solveWord(page, g, first);
  for (const w of rest) await solveWord(page, g, w);
  if (opts.early === false) {
    await expect(page.locator(".mystery.pr-ready")).toBeVisible();
    await guessMystery(page, g.mystery.answer);
  }
  const end = page.locator("dialog.end");
  await expect(end).toBeVisible({ timeout: 20_000 }); // fête, carte et push du merge final, puis mise en production
  return end;
}

const states = (end: ReturnType<Page["locator"]>) =>
  end.locator(".ci-job").evaluateAll((els) => els.map((el) => `${el.getAttribute("data-job")}:${el.classList.contains("ok") ? "ok" : el.classList.contains("ko") ? "ko" : "?"}`));

const fmt = (n: number | string) => String(n).replace(/\B(?=(\d{3})+$)/g, " ");

test("3/3 : en-tête du run, trois jobs verts, trois checks allumés, récapitulatif", async ({ page }) => {
  const end = await play(page);
  await expect(end.locator(".ci-run h2")).toHaveText(`Build #1 · ${g.title}`);
  await expect(end.locator(".ci-meta")).toHaveText("feature/poo/niveau-1 → main");
  await expect(end.locator(".ci-st")).toHaveClass(/running/);
  await expect(end.locator(".ci-pill")).toHaveText("3/3 checks");
  await expect(end.locator(".ci-st")).toHaveClass(/success/);
  expect(await states(end)).toEqual(["grille-finie:ok", "max-2-erreurs:ok", "merge-anticipe:ok"]);
  await expect(end.locator(".ci-check.on")).toHaveCount(3);
  await expect(end.locator(".ci-checks")).toHaveAttribute("aria-label", "3 checks sur 3");
  await expect(end.locator(".ci-job.ok .ci-jcheck")).toHaveCount(3);
  await expect(end.locator(".ci-check svg.ck path").first()).toHaveAttribute("d", /^M8 16A8 8 0 1 1 8 0/); // check-circle-fill d'Octicons
  // récapitulatif : score qui défile jusqu'au score de la partie, jetons gardés, record, meilleure série
  const total = Number(await page.locator(".stats .stat strong").first().getAttribute("data-target"));
  const tokens = ((await page.locator(".stats .hc-tok strong").innerText()).match(/◆/g) ?? []).length;
  const score = end.locator(".ci-score");
  await expect(score).toHaveText(fmt(total));
  await expect(end.locator(".ci-tile.score")).toContainText(`points · dont +${tokens * 200} de jetons gardés`);
  await expect(end.locator(".ci-best")).toHaveText("Nouveau record sur cette grille"); // icône Octicons trophy (aria-hidden)
  await expect(end.locator(".ci-streak b")).toContainText(String(g.words.length));
  await expect(end.locator(".facts")).toHaveCount(0); // #362 anecdotes et fiches : depuis l'écran des notions
  await expect(end.getByRole("button", { name: "Rejouer" })).toBeVisible();
  await expect(end.locator(".term")).toHaveCount(0); // plus de terminal git merge

  // 2e partie : build #2, pas de nouveau record si le score est plus bas
  await end.getByRole("button", { name: "Rejouer" }).click();
  const end2 = await play(page, { errors: 3, early: false });
  await expect(end2.locator(".ci-run h2")).toHaveText(`Build #2 · ${g.title}`);
  await expect(end2.locator(".ci-pill")).toHaveText("1/3 checks");
  await expect(end2.locator(".ci-score")).toBeVisible();
  await expect(end2.locator(".ci-best")).toHaveCount(0);
});

test("2/3 : le job des erreurs échoue, son check reste vide", async ({ page }) => {
  const end = await play(page, { errors: 3 });
  await expect(end.locator(".ci-pill")).toHaveText("2/3 checks");
  await expect(end.locator(".ci-st")).toHaveClass(/partial/);
  expect(await states(end)).toEqual(["grille-finie:ok", "max-2-erreurs:ko", "merge-anticipe:ok"]);
  await expect(end.locator(".ci-job.ko")).toContainText("tu en as fait 3");
  await expect(end.locator(".ci-check.on")).toHaveCount(2);
  await expect(end.locator(".ci-check").nth(1)).toHaveClass(/ko/);
  await expect(end.locator(".ci-checks")).toHaveAttribute("aria-label", "2 checks sur 3");
});

test("1/3 : trop d'erreurs et merge final trouvé après la grille", async ({ page }) => {
  const end = await play(page, { errors: 3, early: false });
  await expect(end.locator(".ci-pill")).toHaveText("1/3 checks");
  expect(await states(end)).toEqual(["grille-finie:ok", "max-2-erreurs:ko", "merge-anticipe:ko"]);
  await expect(end.locator('.ci-job[data-job="merge-anticipe"]')).toContainText(`${g.mystery.answer} · trouvé après la fin de la grille`);
  await expect(end.locator(".ci-check.on")).toHaveCount(1);
  await expect(end.locator(".ci-checks")).toHaveAttribute("aria-label", "1 check sur 3");
});

test("animations réduites : état final tout de suite", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  const end = await play(page);
  await expect(end.locator(".ci-pill")).toHaveText("3/3 checks", { timeout: 300 });
  await expect(end.locator(".ci-after")).toBeVisible({ timeout: 300 });
  const total = await page.locator(".stats .stat strong").first().getAttribute("data-target");
  await expect(end.locator(".ci-score")).toHaveText(fmt(total!), { timeout: 300 });
});

test("#272 fin de grille : « release vA → vB » montre la version d'avant barrée et celle d'après en vert", async ({ page }) => {
  const end = await play(page);
  const rel = end.locator(".ci-release");
  await expect(rel).toBeVisible({ timeout: 8000 });
  await expect(rel).toContainText(/^release v0\.0\.0 → v1\.\d+\.\d+$/);
  await expect(rel.locator("s.old")).toHaveText("v0.0.0");
  await expect(rel.locator("b.new")).toHaveText(/^v1\.\d+\.\d+$/);
});

test("#272 rien à annoncer quand aucune notion nouvelle n'a été trouvée : pas de ligne release", async ({ page }) => {
  // toutes les notions de la grille sont déjà connues : la version ne bouge pas
  await page.addInitScript((words) => {
    if (sessionStorage.getItem("seeded")) return;
    sessionStorage.setItem("seeded", "1");
    localStorage.setItem("merge-conflict:notions:v1", JSON.stringify({ poo: words }));
  }, [...g.words.map((w) => w.answer), g.mystery.answer]);
  const end = await play(page);
  await expect(end.locator(".ci-after")).toBeVisible({ timeout: 8000 });
  await expect(end.locator(".ci-release")).toHaveCount(0);
});
