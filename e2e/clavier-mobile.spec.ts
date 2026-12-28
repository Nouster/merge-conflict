import { expect, test, type Page } from "@playwright/test";
import { cell, loadGrid, open, ordered, selectWord } from "./helpers";

// #619 Téléphone : clavier rétractable, barre sur une ligne, ligne pipeline
const g = loadGrid("poo", 1);
const key = (page: Page, ch: string) => page.locator(".typing .key", { hasText: new RegExp(`^${ch}$`) });
const solve = async (page: Page, w: (typeof g.words)[number]) => {
  await selectWord(page, g, w);
  for (const ch of w.answer) await key(page, ch).tap();
  await page.locator(".key.enter").tap();
};

test("▾ range le clavier, une case le ramène, les lettres restent ; un commit ne le range pas", async ({ page }) => {
  await open(page, g);
  const [first, second] = ordered(g);
  const keyboard = page.locator(".keyboard");
  await solve(page, first);
  await expect(keyboard).toBeVisible();

  await selectWord(page, g, second);
  await key(page, second.answer[0]).tap();
  const typed = await page.locator(".grid .cell").allTextContents();
  const fold = page.getByRole("button", { name: "Ranger le clavier" });
  const b = (await fold.boundingBox())!;
  expect(b.width + 12).toBeGreaterThanOrEqual(44); // zone tactile élargie par ::after
  await expect(fold.locator(".chev:not(.up)")).toHaveCount(1);
  await fold.tap();
  await expect(keyboard).toBeHidden();
  await expect(page.locator(".kb-fold .chev.up")).toHaveCount(1);
  await expect(page.locator(".typing .clue-text")).toBeVisible();
  await expect(page.locator(".merge-chip")).toBeVisible();
  await expect(page.locator(".typing .gl-btn")).toBeVisible();
  expect(await page.locator(".grid .cell").allTextContents()).toEqual(typed);
  await expect(page.getByRole("button", { name: "Sortir le clavier" })).toBeVisible();

  await cell(page, second.row, second.col).tap();
  await expect(keyboard).toBeVisible();
});

for (const width of [360, 390]) {
  test(`la barre tient sur une ligne à ${width} px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 740 });
    await open(page, g);
    const vw = width;
    const boxes = [];
    for (const sel of [".back", ".hc-score", ".combo", ".hc-tok", ".hc-err", ".mutebtn", ".abort"]) boxes.push((await page.locator(`.topbar ${sel}`).boundingBox())!);
    for (let i = 1; i < boxes.length; i++) expect(boxes[i].x).toBeGreaterThanOrEqual(boxes[i - 1].x + boxes[i - 1].width - 0.5);
    expect(boxes[boxes.length - 1].x + boxes[boxes.length - 1].width).toBeLessThanOrEqual(vw);
    expect(await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)).toBeLessThanOrEqual(0);
    await expect(page.locator(".topbar .abort")).toHaveText(/^\$\s*--abort$/, { useInnerText: true });
  });
}

const jobs = (page: Page) => page.locator(".pipe .job").evaluateAll((els) => els.map((e) => (e.classList.contains("ok") ? "ok" : e.classList.contains("run") ? "run" : "wait")));

test("les quatre paliers passent au vert aux quarts", async ({ page }) => {
  await open(page, g);
  const total = g.words.length;
  const marks = [1, 2, 3, 4].map((k) => Math.ceil((total * k) / 4));
  const bar = page.getByRole("progressbar", { name: new RegExp(`mots sur ${total}$`) });
  await expect(bar).toHaveAttribute("aria-label", `0 mots sur ${total}`);
  expect(await jobs(page)).toEqual(["run", "wait", "wait", "wait"]);
  for (const w of ordered(g).slice(0, marks[0])) await solve(page, w);
  await expect(bar).toHaveAttribute("aria-label", `${marks[0]} mots sur ${total}`);
  expect(await jobs(page)).toEqual(["ok", "run", "wait", "wait"]);
});

test("mouvement réduit : le palier change sans animation", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await open(page, g);
  const marks = Math.ceil(g.words.length / 4);
  for (const w of ordered(g).slice(0, marks)) await solve(page, w);
  await expect(page.locator(".pipe .job.ok")).toHaveCount(1);
  await expect(page.locator(".pipe .job.pop, .pipe .job.end")).toHaveCount(0);
});
