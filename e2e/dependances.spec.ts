import { expect, test, type Page } from "@playwright/test";
import { animations, emptyCells, framed, gifts, goldWord, grid, overflow, playUntil, sounds, spyAnimations } from "./dependances-helpers";
import { open, playable, solveWord } from "./helpers";

// #585 #655 Cherry-pick à chaque mot, rafale à ×3, « plus qu'une lettre »
const [first] = playable(grid);
const WORLDS = ["git", "prod", "os98", "zero", "kernel", "silicium", "reseau", "ia", "quantique"];

const plug = (page: Page, v: string) =>
  page.addInitScript((u) => {
    localStorage.setItem("merge-conflict:setup:v1", JSON.stringify({ owned: { [`cascade-${u}`]: 1 }, plugged: { cascade: { v: u, at: 1 } } }));
  }, v);

for (const world of WORLDS)
  test(`${world} : dès le premier mot, une lettre s'envole puis reste cerclée d'or`, async ({ page }) => {
    const errors: string[] = [];
    page.on("pageerror", (e) => errors.push(e.message));
    if (world !== "git") await plug(page, world);
    await open(page, grid);
    await solveWord(page, grid, first);
    await expect(page.locator(`.dep-fx[data-fx="cherry"][data-world="${world}"]`)).toHaveCount(1);
    await expect(gifts(page)).toHaveCount(1);
    await expect(gifts(page).locator(".letter")).not.toBeEmpty();
    await expect(page.locator(".sr-only[aria-live]").last()).toContainText("+1 lettre dans le mot");
    await expect(page.locator(".dep-fx")).toHaveCount(0);
    expect(await sounds(page)).toContain("cherry");
    expect(errors).toEqual([]);
  });

for (const world of WORLDS)
  test(`${world} : la case dorée trouvée s'enfonce et merge final répond, sans trajet`, async ({ page }) => {
    if (world !== "git") await plug(page, world);
    await spyAnimations(page);
    await open(page, grid);
    await solveWord(page, grid, goldWord(grid));
    await expect.poll(() => animations(page)).toContain("gold-cell");
    await expect.poll(() => animations(page)).toContain("gold-target");
    await expect(page.locator("canvas.dep-fx")).toHaveCount(0);
    expect(await sounds(page)).toContain("gold");
  });

test.describe("case dorée, animations réduites", () => {
  test.use({ reducedMotion: "reduce" });
  test("un éclat sur la case seule, avec le son", async ({ page }) => {
    await spyAnimations(page);
    await open(page, grid);
    await solveWord(page, grid, goldWord(grid));
    await expect.poll(() => animations(page)).toContain("gold-flash");
    expect(await animations(page)).not.toContain("gold-target");
    expect(await sounds(page)).toContain("gold");
  });
});

test("un mot, une lettre ; trois d'un coup quand le combo atteint ×3 ; tout revient après un rechargement", async ({ page }) => {
  await open(page, grid);
  const given: number[] = [];
  for (const w of playable(grid).slice(0, 6)) {
    const before = (await sounds(page)).filter((x) => x === "cherry").length;
    await solveWord(page, grid, w);
    const wanted = given.length === 4 ? 3 : 1;
    await expect.poll(async () => (await sounds(page)).filter((x) => x === "cherry").length - before, { timeout: 8000 }).toBe(wanted);
    given.push(wanted);
  }
  await expect(page.locator(".dep-fx")).toHaveCount(0);
  const count = await page.locator(".cell.gift").count();
  expect(count).toBe(8);
  await page.reload();
  await expect(gifts(page)).toHaveCount(count);
});

test("son des effets coupé : rien ne joue, la lettre arrive quand même", async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem("merge-conflict:sound:v1", JSON.stringify({ effets: false, asked: true })));
  await open(page, grid);
  await solveWord(page, grid, first);
  await expect(gifts(page)).toHaveCount(1);
  expect(await sounds(page)).toEqual([]);
});

test("« plus qu'une lettre » : la goutte joue, le cadre reste après un rechargement et part avec le mot", async ({ page }) => {
  test.setTimeout(120_000);
  await spyAnimations(page);
  await playUntil(page, ".drop-mark", 1700);
  expect(await animations(page, "drop")).not.toEqual([]);
  expect(await sounds(page)).toContain("drop");
  const w = await framed(page);
  expect(await emptyCells(page, w)).toBe(1);
  await expect(page.locator("[data-drop]")).toHaveCount(0);
  expect(await overflow(page)).toBeLessThanOrEqual(0);
  const marks = await page.locator(".drop-mark").count();
  await page.reload();
  await expect(page.locator(".drop-mark")).toHaveCount(marks);
  await solveWord(page, grid, w);
  await expect(page.locator(".drop-mark:not(.off)")).toHaveCount(marks - 1);
});

test.describe("animations réduites", () => {
  test.use({ reducedMotion: "reduce" });
  test("ni vol ni goutte : la lettre et le cadre sont là tout de suite", async ({ page }) => {
    await spyAnimations(page);
    await playUntil(page, ".drop-mark", 50);
    expect(await gifts(page).count()).toBeGreaterThan(0);
    await expect(page.locator(".dep-fx")).toHaveCount(0);
    expect(await animations(page, "drop")).toEqual([]);
    expect(await sounds(page)).toContain("cherry");
  });
});
