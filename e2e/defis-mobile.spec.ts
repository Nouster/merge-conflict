import { expect, test } from "@playwright/test";
import { choiceFor, seed } from "./defis-helpers";

// #214 Sur téléphone : la question tient sous le titre, les boutons Vrai / Faux font 48 px, rien ne déborde

test("vrai ou faux sur téléphone : question, réponse, résultat, sans débordement", async ({ page }) => {
  await seed(page, { git: ["COMMIT"] });
  await page.goto("./#/notions");
  await page.locator('button.notion[data-mot="COMMIT"]').click();
  await expect(page.locator(".defi-q")).toBeVisible();
  await page.screenshot({ path: test.info().outputPath("question.png") });
  const vf = page.locator(".defi-vf");
  for (const b of await vf.all()) expect((await b.boundingBox())!.height).toBeGreaterThanOrEqual(48);
  const { label } = await choiceFor(page, "git", "COMMIT", false);
  await page.getByRole("button", { name: label, exact: true }).click();
  await expect(page.locator(".defi-res")).toContainText("✗ 1 failed");
  await page.locator(".defi-res").scrollIntoViewIfNeeded();
  await page.screenshot({ path: test.info().outputPath("resultat.png") });
  const panel = page.locator(".fiche-panel");
  expect(await panel.evaluate((p) => p.scrollWidth <= p.clientWidth + 1)).toBe(true);
  await page.getByRole("button", { name: "↑ voir la phrase surlignée" }).click();
  await expect(page.locator(".defi-hl")).toBeInViewport();
  await page.screenshot({ path: test.info().outputPath("phrase.png") });
});
