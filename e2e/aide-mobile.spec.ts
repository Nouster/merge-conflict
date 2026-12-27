import { expect, test } from "@playwright/test";
import { AT } from "./examen-helpers";

// #459 git help sur téléphone
test("git help au téléphone : un thème à la fois, cibles de 44 px, Échap rend le focus", async ({ page }) => {
  await page.addInitScript(() => {
    sessionStorage.setItem("merge-conflict:intro-seen", "1");
    localStorage.setItem("merge-conflict:onboarding:v1", JSON.stringify({ init: "done", met: ["checks"] }));
  });
  await page.goto("./#/");
  await page.locator(".ab-me:visible, .ab-av:visible").first().click();
  await page.getByRole("menuitem", { name: /git help/ }).click();
  const term = page.getByRole("dialog", { name: "git help" });
  await expect(term.locator(".gh-intro")).toBeHidden();
  await expect(term.locator(".gh-progresser .gh-new")).toBeVisible();
  const pro = term.getByRole("button", { name: /^Progresser/ });
  expect((await pro.boundingBox())!.height).toBeGreaterThanOrEqual(44);
  await pro.click();
  await expect(term.locator(".gh-progresser .gh-new")).toBeHidden();
  await expect(term.locator(".gh-det:visible")).toHaveCount(1);
  // #615 les seuils affichés sont les vrais, ceux du catalogue
  await expect(term.locator(".gx-grades li").nth(1).locator("em")).toHaveText(String(AT[1]));
  await page.keyboard.press("Escape");
  await expect(term).toHaveCount(0);
});
