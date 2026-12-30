import { expect, test, type Page } from "@playwright/test";
import { guessMystery, loadGrid, open, ordered, selectWord, solveWord, typeWord } from "./helpers";

// #95 Un mot faux reste en conflit git jusqu'à sa résolution
const label = (w: { number: number; dir: string }) => `${w.number}${w.dir === "across" ? "→" : "↓"}`;
const wrongOf = (answer: string) => answer.slice(0, -1) + (answer.endsWith("Z") ? "Y" : "Z");

async function commitWrong(page: Page, g: ReturnType<typeof loadGrid>, w: (typeof g.words)[0]) {
  await typeWord(page, g, w, wrongOf(w.answer));
  await page.keyboard.press("Enter");
}

for (const level of [1, 2, 3]) {
  test(`niveau ${level} : marqueurs après un commit faux, gardés pendant la correction, retirés au commit juste`, async ({ page }) => {
    const g = loadGrid("poo", level);
    const w = ordered(g)[0];
    await open(page, g);
    await commitWrong(page, g, w);
    await expect(page.locator(".cf-frame")).toHaveCount(1);
    await expect(page.locator(".cf-mark.ours")).toHaveText("<<<<<<< HEAD");
    await expect(page.locator(".cf-mark.theirs")).toHaveText(">>>>>>> ghost");
    await expect(page.locator(".clue-list li.conflict .cf-pill")).toHaveText("CONFLICT");
    await expect(page.locator(".log .conflict-log").first()).toHaveText(`CONFLICT (content): Merge conflict in ${label(w)}`);

    // pendant la correction, le conflit reste affiché
    await selectWord(page, g, w);
    await page.keyboard.type(w.answer.slice(0, 2));
    await expect(page.locator(".cf-frame")).toHaveCount(1);

    await solveWord(page, g, w);
    await expect(page.locator(".cf-resolved")).toBeVisible();
    await expect(page.locator(".cf-frame")).toHaveCount(0, { timeout: 3000 });
    await expect(page.locator(".clue-list li.done .cf-pill")).toHaveText("✓ resolved");
    await expect(page.locator(".log .commit").first()).toContainText(w.answer); // #711 le mot corrigé arrive au-dessus de sa ligne CONFLICT
    await expect(page.locator(".log li").nth(1)).toHaveClass(/conflict-log/);
  });
}

test("le cadre entoure exactement le mot, les marqueurs restent dans le plateau", async ({ page }) => {
  const g = loadGrid("poo", 1);
  await open(page, g);
  const across = ordered(g).find((w) => w.dir === "across")!;
  const down = ordered(g).find((w) => w.dir === "down")!;
  for (const w of [across, down]) await commitWrong(page, g, w);
  await expect(page.locator(".cf-frame")).toHaveCount(2);
  const wrap = (await page.locator(".board-wrap").boundingBox())!;
  for (const m of await page.locator(".cf-mark").all()) {
    const b = (await m.boundingBox())!;
    expect(b.x).toBeGreaterThanOrEqual(wrap.x - 1);
    expect(b.x + b.width).toBeLessThanOrEqual(wrap.x + wrap.width + 1);
  }
});

test("merge final et fin de partie : aucun marqueur ne reste", async ({ page }) => {
  const g = loadGrid("poo", 1);
  await open(page, g);
  const [first, ...rest] = ordered(g);
  await commitWrong(page, g, first);
  await guessMystery(page, g.mystery.answer);
  await solveWord(page, g, first);
  for (const w of rest) await solveWord(page, g, w);
  await expect(page.locator("dialog.end")).toBeVisible();
  await expect(page.locator(".cf-frame")).toHaveCount(0, { timeout: 3000 });
});

test("#108 niveau 3 : les marqueurs arrivent après les étiquettes HEAD/main temporaires", async ({ page }) => {
  const g = loadGrid("poo", 3);
  await open(page, g);
  await commitWrong(page, g, ordered(g)[0]);
  await expect(page.locator(".fx-marker.ours")).toBeVisible();
  const opacity = () => page.locator(".cf-mark.ours").evaluate((el) => Number(getComputedStyle(el).opacity));
  expect(await opacity()).toBeLessThan(0.5);
  await expect(page.locator(".fx-marker")).toHaveCount(0, { timeout: 4000 });
  await expect.poll(opacity, { timeout: 3000 }).toBe(1);
});
