import { expect, test, type Page } from "@playwright/test";
import { hops, paliersTests, watchHops } from "./paliers-parcours";
import { commit, playable, seedExam, startExam } from "./examen-helpers";
import { loadGrid, open, ordered, solveWord } from "./helpers";

// #742 La cascade grandit avec les étapes de la barre
paliersTests();

/** Aucune case n'a sauté, après la fin de la dernière cascade. */
const noHop = async (page: Page) => {
  await page.waitForTimeout(2500);
  await expect(page.locator(".cx-layer")).toHaveCount(0, { timeout: 15_000 });
  expect(await hops(page)).toEqual([]);
};

test.describe("#742 animations réduites", () => {
  test.use({ reducedMotion: "reduce" });

  test("aucun saut", async ({ page }) => {
    test.setTimeout(90_000);
    await watchHops(page);
    const g = loadGrid("git", 1);
    await open(page, g);
    for (const w of ordered(g).slice(0, 10)) await solveWord(page, g, w);
    await noHop(page);
  });
});

test("#742 examen : aucun saut", async ({ page }) => {
  test.setTimeout(90_000);
  await watchHops(page);
  await seedExam(page, { exam: 1 });
  const g = await startExam(page, 1);
  await playable(page);
  for (const w of g.words) await commit(page, w);
  await noHop(page);
});

test("#742 aperçu du Setup : aucun saut", async ({ page }) => {
  await watchHops(page);
  await page.goto("./#/setup");
  await page.locator(".su-mobo button[aria-label^='Cascade']").click();
  await page.getByRole("button", { name: "Rejouer l'aperçu" }).click();
  await expect(page.locator(".cx-layer").first()).toBeAttached();
  await noHop(page);
});
