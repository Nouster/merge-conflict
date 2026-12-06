import { expect, test, type Page } from "@playwright/test";
import { guessMystery, loadGrid, open, ordered, selectWord, solveWord, typeWord } from "./helpers";

// #95 Un mot faux reste en conflit git jusqu'à sa résolution
const label = (w: { number: number; dir: string }) => `${w.number}${w.dir === "across" ? "→" : "↓"}`;
const wrongOf = (answer: string) => answer.slice(0, -1) + (answer.endsWith("Z") ? "Y" : "Z");

async function commitWrong(page: Page, g: ReturnType<typeof loadGrid>, w: (typeof g.words)[0]) {
  await typeWord(page, g, w, wrongOf(w.answer));
  await page.keyboard.press("Enter");
}

for (const level of [1, 2]) {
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
    await expect(page.locator(".log .commit").first()).toContainText(`${w.answer} · conflict resolved`);
    await expect(page.locator(".log .commit").first()).toContainText("fix(");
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

test("niveau 3 : chaque mot en conflit après le git merge garde ses marqueurs", async ({ page }) => {
  const g = loadGrid("poo", 3);
  const words = ordered(g);
  await open(page, g);
  // un mot faux sur une case qui n'appartient qu'à lui
  const key = (r: number, c: number) => `${r},${c}`;
  const cellsOf = (w: (typeof words)[0]) => [...w.answer].map((_, i) => (w.dir === "across" ? [w.row, w.col + i] : [w.row + i, w.col]) as [number, number]);
  const count = new Map<string, number>();
  for (const w of words) for (const c of cellsOf(w)) count.set(key(...c), (count.get(key(...c)) ?? 0) + 1);
  const bad = words.find((w) => cellsOf(w).some((c) => count.get(key(...c)) === 1))!;
  const i = cellsOf(bad).findIndex((c) => count.get(key(...c)) === 1);
  for (const w of words) await typeWord(page, g, w, w === bad ? bad.answer.slice(0, i) + (bad.answer[i] === "Z" ? "Y" : "Z") + bad.answer.slice(i + 1) : w.answer);
  await page.getByRole("button", { name: "git merge" }).click();
  await expect(page.locator(".cf-frame")).toHaveCount(1);
  await expect(page.locator(".log .conflict-log")).toContainText(label(bad));
  await typeWord(page, g, bad);
  await page.getByRole("button", { name: "git merge" }).click();
  await expect(page.locator(".cf-frame")).toHaveCount(0, { timeout: 3000 });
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

test("#108 niveau 2 : les marqueurs arrivent après les étiquettes HEAD/main temporaires", async ({ page }) => {
  const g = loadGrid("poo", 2);
  await open(page, g);
  await commitWrong(page, g, ordered(g)[0]);
  await expect(page.locator(".fx-marker.ours")).toBeVisible();
  const opacity = () => page.locator(".cf-mark.ours").evaluate((el) => Number(getComputedStyle(el).opacity));
  expect(await opacity()).toBeLessThan(0.5);
  await expect(page.locator(".fx-marker")).toHaveCount(0, { timeout: 4000 });
  await expect.poll(opacity, { timeout: 3000 }).toBe(1);
});
