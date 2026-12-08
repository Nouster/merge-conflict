import { expect, test, type Page } from "@playwright/test";
import { seed } from "./defis-helpers";

// #214 Pas à pas dans « En pratique » : replié par défaut, ◀ / ▶ sur 3 étapes, bascule revert ⇄ reset --hard

async function open(page: Page, mot: string) {
  await seed(page, { git: [mot, "COMMIT"] });
  await page.goto("./#/notions");
  await page.locator(`button.notion[data-mot="${mot}"]`).click();
  await expect(page.locator(".fiche-panel")).toBeVisible();
}

test("revert : replié, 3 étapes, rejouer, bascule reset --hard", async ({ page }) => {
  await open(page, "REVERT");
  const fold = page.getByRole("button", { name: /voir pas à pas/ });
  await expect(fold).toHaveAttribute("aria-expanded", "false");
  await expect(page.locator(".pap-box")).toBeHidden();
  await fold.click();
  await expect(fold).toHaveAttribute("aria-expanded", "true");
  const capt = page.locator(".pap-capt");
  await expect(capt).toHaveAttribute("aria-live", "polite");
  await expect(capt).toContainText("déjà poussé");
  await expect(page.locator('.pap-nd[data-id="d4"]')).toHaveClass(/hide/);
  await expect(page.getByRole("button", { name: "Étape précédente" })).toHaveAttribute("aria-disabled", "true");
  await page.getByRole("button", { name: "Étape suivante" }).click();
  await expect(capt).toContainText("git revert c3");
  await expect(page.locator('.pap-nd[data-id="d4"]')).not.toHaveClass(/hide/);
  await page.getByRole("button", { name: "Étape suivante" }).click();
  await expect(capt).toContainText("git push");
  await expect(page.locator(".pap-next")).toHaveText("Rejouer ↺");
  await page.getByRole("button", { name: "Étape précédente" }).click();
  await expect(capt).toContainText("git revert c3");
  await page.screenshot({ path: test.info().outputPath("revert.png") });

  // bascule : on repart de la première étape
  const reset = page.getByRole("button", { name: "reset --hard" });
  await reset.click();
  await expect(reset).toHaveAttribute("aria-pressed", "true");
  await expect(capt).toContainText("déjà poussé");
  await page.getByRole("button", { name: "Étape suivante" }).click();
  await expect(page.locator('.pap-nd[data-id="c3"]')).toHaveClass(/ghost/);
  await page.getByRole("button", { name: "Étape suivante" }).click();
  await expect(page.locator(".pap-ref.ko")).toContainText("push refusé");
  await page.screenshot({ path: test.info().outputPath("reset.png") });
  await page.getByRole("button", { name: "Rejouer depuis le début" }).click();
  await expect(capt).toContainText("déjà poussé");

  // replier
  await fold.click();
  await expect(page.locator(".pap-box")).toBeHidden();
});

test("pas de bascule sur une fiche à un seul mode", async ({ page }) => {
  await open(page, "MERGE");
  await page.getByRole("button", { name: /voir pas à pas/ }).click();
  await expect(page.locator(".pap-seg")).toHaveCount(0);
  await expect(page.locator(".pap-nd")).toHaveCount(5);
});

test("pas de pas à pas sur une fiche sans données", async ({ page }) => {
  await open(page, "LOG");
  await expect(page.locator(".fiche-sec").first()).toBeVisible();
  await expect(page.locator(".pap")).toHaveCount(0);
});
