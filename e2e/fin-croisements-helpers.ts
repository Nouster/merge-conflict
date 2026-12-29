// #699 Merge final trouvé, toutes les lettres posées : les mots remplis par leurs croisements se valident seuls et la grille se termine
import { expect, test, type Page } from "@playwright/test";
import { guessMystery, loadGrid, loadGridK, open, ordered, playable, solveWord, typeWord } from "./helpers";
import type { Grid } from "../src/types";

const SAVES = "merge-conflict:grid-saves:v1";
const done = (page: Page) => page.locator(".clue-list li.done");
/** Les cascades des derniers mots, puis la fête de fin, passent avant l'écran de fin. */
const expectEnd = (page: Page) => expect(page.locator("dialog.end")).toBeVisible({ timeout: 40_000 });

/** Trouve tous les mots sauf ceux-ci, dont chaque lettre appartient aussi à un autre mot. */
async function solveAllBut(page: Page, g: Grid, last: string[]) {
  const rest = playable(g).filter((w) => !last.includes(w.answer));
  expect(rest).toHaveLength(g.words.length - last.length);
  for (const w of rest) await solveWord(page, g, w);
}

export function closeOutTests() {
  test("merge final déjà trouvé : GET, rempli par ses croisements, se valide seul et la grille se termine", async ({ page }) => {
    const g = loadGridK("poo", 1, 4);
    await open(page, g);
    await guessMystery(page, g.mystery.answer);
    await solveAllBut(page, g, ["GET"]);
    await expect(done(page)).toHaveCount(g.words.length);
    await expectEnd(page);
  });

  test("merge final trouvé en dernier : les deux mots restants se valident l'un après l'autre", async ({ page }) => {
    const g = loadGridK("poo", 1, 5);
    await open(page, g);
    await solveAllBut(page, g, ["GET", "BYTE"]);
    // sans le merge final, le joueur garde la main : cascade à choisir, bonus du merge en avance
    await page.waitForTimeout(4000);
    await expect(done(page)).toHaveCount(g.words.length - 2);
    await guessMystery(page, g.mystery.answer, { wait: false });
    await expect(done(page)).toHaveCount(g.words.length, { timeout: 30_000 });
    await expectEnd(page);
  });

  test("partie gardée dans cet état : la reprise termine la grille", async ({ page }) => {
    const g = loadGridK("poo", 1, 4);
    await open(page, g);
    await solveAllBut(page, g, ["GET"]);
    await page.goto("./#/");
    await expect(page.locator(".gitgraph")).toBeVisible();
    await page.evaluate(([key, id]) => {
      const saves = JSON.parse(localStorage.getItem(key)!);
      saves[id].mysteryFound = true;
      localStorage.setItem(key, JSON.stringify(saves));
    }, [SAVES, g.id]);
    await open(page, g);
    await expectEnd(page);
  });

  test("#701 mots tapés sans commit : la grille pleine va au premier, sans dire s'il est juste", async ({ page, hasTouch }) => {
    const g = loadGrid("poo", 1);
    await open(page, g);
    await guessMystery(page, g.mystery.answer);
    // MODEL faux et ADD juste, tapés sans commit ; le dernier mot commité remplit la grille
    const [model, add] = ["MODEL", "ADD"].map((a) => g.words.find((w) => w.answer === a)!);
    const rest = playable(g).filter((w) => w !== model && w !== add);
    for (const w of rest.slice(0, -1)) await solveWord(page, g, w);
    const free = (w: typeof add) => page.locator(".cell").evaluateAll((els, keys) => els.filter((e) => keys.includes(`${(e as HTMLElement).dataset.r},${(e as HTMLElement).dataset.c}`) && !e.classList.contains("locked")).length, [...w.answer].map((_, k) => (w.dir === "across" ? `${w.row},${w.col + k}` : `${w.row + k},${w.col}`)));
    expect(await free(add) + (await free(model))).toBeGreaterThan(0);
    await typeWord(page, g, model, "XXXXX");
    await typeWord(page, g, add);
    if (hasTouch) await page.locator(".kb-fold").click();
    await solveWord(page, g, rest[rest.length - 1]);
    await expect(page.locator(".toast")).toHaveText("Il reste 2 mots à commit.", { timeout: 30_000 });
    await expect(page.locator(".typing")).not.toHaveClass(/stowed/);
    await expect(page.locator(".clue-list li.done")).toHaveCount(g.words.length - 2);
    await expect(page.locator(".cell.wrong")).toHaveCount(0);
    await expect(page.locator(".clue-list li.active")).toHaveCount(1);
    // les deux commits, l'un après l'autre
    for (const w of ordered(g).filter((x) => x === model || x === add)) await solveWord(page, g, w);
    await expectEnd(page);
  });
}
