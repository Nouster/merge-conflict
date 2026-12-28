import { expect, test } from "@playwright/test";
import { onglets } from "./onglets-parcours";
import { seedExam } from "./examen-helpers";

onglets();

test("360 px : la barre est en bas et ne couvre ni la fin de page ni les boutons du Setup", async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 740 });
  await seedExam(page, { exam: 5 }); // un univers gagné : « brancher » est collé en bas
  await page.goto("./#/setup");
  const top = async () => (await page.locator(".tabbar").boundingBox())!.y;
  expect(await top()).toBe(680);
  await page.locator(".su-tray [data-id=silicium]").click();
  const all = page.locator(".su-all button");
  await expect(all).toBeVisible();
  const b = (await all.boundingBox())!;
  expect(b.y + b.height).toBeLessThanOrEqual(await top());
  await page.goto("./#/");
  await page.evaluate(() => scrollTo(0, 99999));
  const last = (await page.locator(".pf-foot").boundingBox())!;
  expect(last.y + last.height).toBeLessThanOrEqual(await top());
});
