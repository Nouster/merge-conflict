import { expect, test } from "@playwright/test";
import { loadGrid, open, ordered, selectWord } from "./helpers";
import { fillingBlank } from "./blanc-definition-helpers";

test("le trou se remplit lettre par lettre, puis passe au vert", async ({ page }) => fillingBlank(page));

test("360 px : un long mot à trous ne déborde pas de la barre", async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 640 });
  const g = loadGrid("sql", 3);
  await open(page, g);
  const long = ordered(g).filter((w) => w.clue.includes("___")).sort((a, b) => b.answer.length - a.answer.length).slice(0, 3);
  for (const w of long) {
    await selectWord(page, g, w);
    expect(await page.locator(".clue-text").evaluate((e) => Math.max(e.scrollWidth - e.clientWidth, e.scrollHeight - e.clientHeight)), w.answer).toBeLessThanOrEqual(1);
  }
});
