import { expect, test } from "@playwright/test";
import { onglets } from "./onglets-parcours";

onglets();

test("ordinateur : les onglets sont dans la barre du haut", async ({ page }) => {
  await page.addInitScript(() => sessionStorage.setItem("merge-conflict:intro-seen", "1"));
  await page.goto("./#/setup");
  const box = (await page.locator(".tabbar").boundingBox())!;
  expect(box.y).toBe(0);
  expect(box.height).toBe(64);
});
