import { expect, test, type Page } from "@playwright/test";
import { animations, climb, giftCell, goldWord, plan, sounds, spyAnimations } from "./dependances-helpers";
import { open, solveWord } from "./helpers";

// #585 Cherry-pick et courant doré
const p = plan();
const WORLDS = ["git", "prod", "os98", "zero", "kernel", "silicium", "reseau", "ia", "quantique"];

const plug = (page: Page, v: string) =>
  page.addInitScript((u) => {
    localStorage.setItem("merge-conflict:setup:v1", JSON.stringify({ owned: { [`cascade-${u}`]: 1 }, plugged: { cascade: { v: u, at: 1 } } }));
  }, v);

for (const world of WORLDS)
  test(`${world} : au 5e mot d'affilée, la lettre s'envole puis reste cerclée d'or`, async ({ page }) => {
    const errors: string[] = [];
    page.on("pageerror", (e) => errors.push(e.message));
    if (world !== "git") await plug(page, world);
    await climb(page, p);
    await solveWord(page, p.g, p.source);
    await expect(page.locator(`.dep-fx[data-fx="cherry"][data-world="${world}"]`)).toHaveCount(1);
    await expect(giftCell(page, p)).toHaveClass(/\bgift\b.*|.*\bgift\b/);
    await expect(giftCell(page, p).locator(".letter")).not.toBeEmpty();
    await expect(page.locator(".sr-only[aria-live]").last()).toContainText(`+1 lettre dans le mot ${p.target.number}.`);
    await expect(page.locator(".dep-fx")).toHaveCount(0);
    expect(await sounds(page)).toContain("cherry");
    expect(errors).toEqual([]);
  });

for (const world of WORLDS)
  test(`${world} : la case dorée trouvée s'enfonce et merge final répond, sans trajet`, async ({ page }) => {
    if (world !== "git") await plug(page, world);
    await spyAnimations(page);
    await open(page, p.g);
    await solveWord(page, p.g, goldWord(p.g));
    await expect.poll(() => animations(page)).toContain("gold-cell");
    await expect.poll(() => animations(page)).toContain("gold-target");
    await expect(page.locator("canvas.dep-fx")).toHaveCount(0);
    expect(await sounds(page)).toContain("gold");
  });

test.describe("case dorée, animations réduites", () => {
  test.use({ reducedMotion: "reduce" });
  test("un éclat sur la case seule, avec le son", async ({ page }) => {
    await spyAnimations(page);
    await open(page, p.g);
    await solveWord(page, p.g, goldWord(p.g));
    await expect.poll(() => animations(page)).toContain("gold-flash");
    expect(await animations(page)).not.toContain("gold-target");
    expect(await sounds(page)).toContain("gold");
  });
});

test("la lettre offerte reste après un rechargement", async ({ page }) => {
  await climb(page, p);
  await solveWord(page, p.g, p.source);
  await expect(giftCell(page, p).locator(".letter")).not.toBeEmpty();
  await page.reload();
  await expect(page.locator(".cell.gift")).toHaveCount(1);
});

test("son des effets coupé : rien ne joue, la lettre arrive quand même", async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem("merge-conflict:sound:v1", JSON.stringify({ effets: false, asked: true })));
  await climb(page, p);
  await solveWord(page, p.g, p.source);
  await expect(giftCell(page, p).locator(".letter")).not.toBeEmpty();
  expect(await sounds(page)).toEqual([]);
});

test.describe("animations réduites", () => {
  test.use({ reducedMotion: "reduce" });
  test("ni vol ni courant : la lettre est là tout de suite", async ({ page }) => {
    await climb(page, p);
    await solveWord(page, p.g, p.source);
    await expect(giftCell(page, p).locator(".letter")).not.toBeEmpty();
    await expect(page.locator(".dep-fx")).toHaveCount(0);
    expect(await sounds(page)).toContain("cherry");
  });
});
