import { expect, test, type Page } from "@playwright/test";
import { fakeSupabase } from "./online-helpers";
import { guessMystery, loadGrid, loadGridK, open, playable, selectWord, solveWord } from "./helpers";

// #514 Écran de fin « le pipeline » : la carte du run, les 3 checks montrés une fois, le score, la grille suivante
const g = loadGrid("poo", 1);
const next = loadGridK("poo", 1, 2);

async function play(page: Page, opts: { errors?: number; early?: boolean; grid?: typeof g } = {}) {
  const grid = opts.grid ?? g;
  await open(page, grid);
  if (opts.early !== false) await guessMystery(page, grid.mystery.answer);
  const [first, ...rest] = playable(grid);
  for (const wrong of ["Q", "W", "X", "V"].slice(0, opts.errors ?? 0)) {
    await selectWord(page, grid, first);
    await page.keyboard.type(wrong.repeat(first.answer.length));
    await page.keyboard.press("Enter");
  }
  await solveWord(page, grid, first);
  for (const w of rest) await solveWord(page, grid, w);
  if (opts.early === false) {
    await expect(page.locator(".pr-card")).toBeVisible();
    await guessMystery(page, grid.mystery.answer);
  }
  const end = page.locator("dialog.end");
  await expect(end).toBeVisible({ timeout: 20_000 }); // fête, carte et push du merge final, puis mise en production
  return end;
}

/** Un record à battre : une première partie n'en bat aucun. */
const oldRecord = (page: Page) =>
  page.addInitScript(([id]) => {
    if (!localStorage.getItem("merge-conflict:progress:v1")) localStorage.setItem("merge-conflict:progress:v1", JSON.stringify({ [id]: { best: 1, plays: 1 } }));
  }, [g.id]);

const states = (end: ReturnType<Page["locator"]>) =>
  end.locator(".end-checks li").evaluateAll((els) => els.map((el) => (el.classList.contains("ok") ? "ok" : el.classList.contains("ko") ? "ko" : "?")));
const sounds = (page: Page) => page.evaluate(() => (window as unknown as { __mcSound: { events: string[] } }).__mcSound.events);
const nextButton = (end: ReturnType<Page["locator"]>) => end.locator(".end-next");

test("3/3 : barre, carte du run, checks, score, record, commande tapée puis focus", async ({ page }) => {
  await oldRecord(page);
  const end = await play(page);
  await expect(end.locator(".appnav .nav-t")).toHaveText("POO · niveau 1", { useInnerText: true });
  await expect(end.locator(".appnav .nav-s")).toHaveText("feature/poo");
  await expect(end.locator(".end-cmd span")).toHaveText("$ git merge feat/fondations");
  await expect(end.locator("h2")).toHaveText(g.title);
  await expect(end.locator(".end-count")).toHaveText("3/3");
  expect(await states(end)).toEqual(["ok", "ok", "ok"]);
  await expect(end.locator(".end-checks li").nth(0)).toContainText(`Grille finie${g.words.length} mots`);
  await expect(end.locator(".end-checks li").nth(1)).toContainText("0 erreur");
  await expect(end.locator(".end-checks li").nth(2)).toContainText(g.mystery.answer);
  const score = end.locator(".ci-score");
  await expect.poll(async () => (await score.innerText()).replace(/\s/g, "")).toBe((await score.getAttribute("data-target"))!);
  await expect(end.locator(".end-record")).toHaveClass(/\bon\b/);
  await expect(end.locator(".end-said")).toHaveText(/^3 checks sur 3, [\d\s]+ sur [\d\s]+ points, record$/);
  await expect(nextButton(end)).toHaveAccessibleName(`Grille suivante : ${next.title}, 2/5`);
  await expect(nextButton(end)).toContainText(`git switch ${next.branch}`);
  await expect(nextButton(end)).toBeFocused();
  const log = await sounds(page);
  expect(log).toEqual(expect.arrayContaining(["pt", "rise", "ok"]));
  expect(log).not.toContain("end");
  await page.keyboard.press("Enter");
  await expect(page).toHaveURL(/#\/poo\/1\/2$/);
  await expect(page.locator(".grid")).toBeVisible();
});

test("à l'ouverture, pas de focus sur « ‹ » ; le bouton marche avant la fin de l'animation", async ({ page }) => {
  const end = await play(page);
  await expect(end.locator(".appnav .back")).not.toBeFocused();
  await expect(end.locator(".end-next-sub")).toContainText(next.title);
  await nextButton(end).click();
  await expect(page).toHaveURL(/#\/poo\/1\/2$/);
});

test("1/3 : erreurs et merge final après la grille ; pas de record à la 2e partie", async ({ page }) => {
  test.slow(); // #615 deux parties de 32 mots
  const end = await play(page);
  await end.getByRole("button", { name: "Rejouer" }).click();
  const end2 = await play(page, { errors: 4, early: false }); // #633 au-delà de 20 mots, 3 erreurs passent encore
  await expect(end2.locator(".end-count")).toHaveText("1/3");
  expect(await states(end2)).toEqual(["ok", "ko", "ko"]);
  await expect(end2.locator(".end-checks li").nth(1)).toContainText("4 erreurs");
  await expect(end2.locator(".end-checks li").nth(2)).toContainText("après la fin");
  await expect(end2.locator(".end-checks")).toHaveAttribute("aria-label", "1 check sur 3");
  await expect(end2.locator(".end-record")).toHaveCount(0);
  await expect.poll(() => sounds(page)).toContain("miss");
});

test("dernière grille d'un niveau : la suivante est au niveau d'après", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  const last = loadGridK("poo", 1, 5);
  await page.addInitScript(() => localStorage.setItem("merge-conflict:progress:v1", JSON.stringify(Object.fromEntries(["poo-1", "poo-1-2", "poo-1-3", "poo-1-4"].map((id) => [id, { best: 1, stars: 3, plays: 1 }])))));
  const end = await play(page, { grid: last });
  await expect(nextButton(end).locator("em")).toHaveText("niv. 2 · 1/5");
});

test("#718 plus de grille suivante ici : la commande revient à la première grille à jouer de la branche", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  const end = await play(page, { grid: loadGridK("poo", 3, 5) });
  await expect(nextButton(end)).toHaveAccessibleName(`Grille suivante : ${g.title}, 1/5`);
  await nextButton(end).click();
  await expect(page).toHaveURL(/#\/poo\/1$/);
});

test("animations réduites : état final tout de suite", async ({ page }) => {
  await oldRecord(page);
  await page.emulateMedia({ reducedMotion: "reduce" });
  const end = await play(page);
  await expect(end.locator(".end-count")).toHaveText("3/3", { timeout: 300 });
  await expect(end.locator(".np-ty")).toHaveClass(/still/, { timeout: 300 });
  await expect(end.locator(".end-record")).toHaveClass(/\bon\b/, { timeout: 300 });
});

test("360 px : la page tient en largeur ; 390 × 844 : sans défilement", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.setViewportSize({ width: 390, height: 844 });
  await fakeSupabase(page, { runs: { duel: {} } });
  await play(page);
  expect(await page.evaluate(() => document.documentElement.scrollHeight)).toBeLessThanOrEqual(844);
  await page.setViewportSize({ width: 360, height: 700 });
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(360);
});

test("#272 la version sous l'avatar passe à la nouvelle quand le score arrive ; pas de ligne release", async ({ page }) => {
  const end = await play(page);
  await expect(end.locator(".ab-gt")).toHaveText(/v1\.\d+\.\d+/);
  await expect(end.getByText(/^release /)).toHaveCount(0);
});
