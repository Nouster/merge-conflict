import { expect, test } from "@playwright/test";
import { seedExam } from "./examen-helpers";
import { loadGrid, open, ordered, selectWord, solveWord } from "./helpers";

// Inventaire des incohérences, lot a : ce qui ne se voyait que sur téléphone

test("un examen qui s'ouvre en pleine partie est annoncé sous la barre", async ({ page }) => {
  const g = loadGrid("poo", 1);
  await seedExam(page, { exam: 1, missing: 1 });
  await open(page, g);
  await solveWord(page, g, ordered(g)[0]);
  await expect(page.locator(".ab-bub")).toHaveText("Examen Alternant·e · prêt");
});

test("petit téléphone : chaque définition se lit en entier, sans défiler", async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 640 });
  const g = loadGrid("git", 1);
  await open(page, g);
  for (const w of ordered(g)) {
    await selectWord(page, g, w);
    const hidden = await page.locator(".clue-text").evaluate((e) => e.scrollHeight - e.clientHeight);
    expect(hidden, w.answer).toBeLessThanOrEqual(1);
  }
});

test("première grille d'une branche : la nouvelle piste passe sous la barre", async ({ page }) => {
  await open(page, loadGrid("sql", 1));
  const bar = (await page.locator(".game .topbar").boundingBox())!;
  const toast = page.locator(".track-toast");
  await expect(toast).toBeVisible({ timeout: 20_000 });
  const box = (await toast.boundingBox())!;
  expect(box.y).toBeGreaterThanOrEqual(bar.y + bar.height);
  expect(box.y + box.height).toBeLessThanOrEqual((await page.locator(".cluebar").boundingBox())!.y);
  await page.evaluate(() => (location.hash = "#/"));
  await expect(toast).toHaveCount(0);
});
