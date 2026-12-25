import { expect, test } from "@playwright/test";
import { answerQuestion, seed } from "./defis-helpers";

// #214 #475 #562 Sur téléphone : quatre réponses larges dans le pipeline, et la fiche de git show reste refermable en bas de page

test("QCM sur téléphone : boutons larges, fiche sans débordement, retour toujours visible", async ({ page }) => {
  await seed(page, { git: ["COMMIT"] });
  await page.goto("./#/notions");
  await page.locator(".np-play").click();
  await expect(page.locator(".np-qcm")).toHaveCount(4);
  for (const b of await page.locator(".np-qcm").all()) expect((await b.boundingBox())!.height).toBeGreaterThanOrEqual(48);
  await answerQuestion(page, "git", ["COMMIT"], false);
  await page.getByRole("button", { name: /^git show/ }).click();
  const panel = page.locator(".fiche-panel");
  await expect(panel).toBeVisible();
  expect(await panel.evaluate((p) => p.scrollWidth <= p.clientWidth + 1)).toBe(true);
  await page.locator(".fiche-body > :last-child").scrollIntoViewIfNeeded();
  await expect(page.getByRole("button", { name: "git checkout - : revenir au test" })).toBeInViewport();
});
