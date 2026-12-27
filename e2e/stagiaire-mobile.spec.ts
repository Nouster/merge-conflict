import { expect, test } from "@playwright/test";
import { guessMystery } from "./helpers";
import { AT } from "./examen-helpers";

// #213 Sur téléphone : finir git init donne Stagiaire (carte « Continuer »), puis le bloc « Prochain grade » et la 9/9
test.use({ storageState: { cookies: [], origins: [] }, viewport: { width: 360, height: 740 } });

test("téléphone 360 px : promotion Stagiaire après git init, prochain grade, dernière bulle", async ({ page }) => {
  await page.addInitScript(() => {
    sessionStorage.setItem("merge-conflict:intro-seen", "1");
    localStorage.setItem("merge-conflict:sound:v1", JSON.stringify({ ambiance: false, effets: false, asked: true }));
  });
  await page.goto("./#/init");
  const tip = page.locator(".tip-bubble");
  const commit = async (w: string) => {
    await page.keyboard.type(w);
    await page.keyboard.press("Enter");
  };
  await expect(tip).toContainText("1/9");
  await tip.locator(".tp-ok").tap();
  await commit("COMMIT");
  await expect(tip).toContainText("2/9");
  await tip.locator(".tp-ok").tap();
  await commit("GIT");
  await expect(tip).toContainText("3/9");
  await tip.locator(".tp-ok").tap();
  await expect(tip).toContainText("4/9");
  await tip.locator(".tp-ok").tap();
  await commit("BRANCH");
  await expect(tip).toContainText("5/9");
  await tip.getByRole("button", { name: "Révéler une lettre" }).tap();
  await expect(tip).toHaveCount(0, { timeout: 3000 });
  await commit("EAD");
  await expect(tip).toContainText("6/9");
  await commit("EG");
  await expect(tip).toContainText("7/9");
  await guessMystery(page, "INIT");
  await page.getByRole("button", { name: "git checkout main" }).tap({ timeout: 20_000 });

  const promo = page.getByRole("alertdialog");
  await expect(promo).toContainText("RELEASE MAJEURE v1.0.0");
  await expect(promo).toContainText("BREAKING tu passes Stagiaire");
  await page.waitForTimeout(1200); // fin de l'entrée animée
  const box = (await promo.boundingBox())!;
  expect(box.x).toBeGreaterThanOrEqual(0);
  expect(box.x + box.width).toBeLessThanOrEqual(360);
  const go = promo.getByRole("button", { name: "Continuer" });
  expect((await go.boundingBox())!.height).toBeGreaterThanOrEqual(44);
  await page.screenshot({ path: test.info().outputPath("promotion.png") });
  await go.tap();
  const next = page.getByRole("region", { name: "Prochain grade" });
  await expect(next).toContainText(`6/${AT[1]} notions`);
  await expect(tip).toContainText("9/9");
  await next.scrollIntoViewIfNeeded();
  await page.waitForTimeout(1000);
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= 361)).toBe(true);
  await page.screenshot({ path: test.info().outputPath("accueil.png") });
});
