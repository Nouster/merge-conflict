import { expect, test, type Locator } from "@playwright/test";
import { commitWord, seedHotfix, startHotfix } from "./hotfix-helpers";

// #173 Mode Hotfix sur téléphone : cibles tactiles et branche du graph qui rouvre l'alerte

/** Taille une fois l'entrée animée finie (les cartes arrivent légèrement réduites). */
const big = async (l: Locator) => {
  await expect.poll(async () => (await l.boundingBox())?.height ?? 0, { message: await l.innerText() }).toBeGreaterThanOrEqual(44);
  expect((await l.boundingBox())!.width).toBeGreaterThanOrEqual(44);
};

test("téléphone : toucher la branche rouvre l'alerte sans lancer le hotfix", async ({ page }) => {
  await seedHotfix(page);
  await page.goto("./#/");
  await page.locator(".hf-snooze").tap();
  await expect(page.locator(".hf-pager")).toHaveCount(0);
  await page.locator("button.gg-hotfix").tap();
  await expect(page.locator(".hf-pager")).toBeVisible();
  await expect(page).toHaveURL(/#\/$/);
  await expect(page.locator(".hf-hint")).toHaveCount(0);
  await page.locator(".hf-pager .hf-go").tap();
  await expect(page).toHaveURL(/#\/hotfix\/12$/);
});

test("téléphone : boutons de 44 px au moins, de l'alerte à la fin du hotfix", async ({ page }) => {
  await seedHotfix(page);
  await page.goto("./#/");
  await big(page.locator(".hf-snooze"));
  await big(page.locator(".hf-pager .hf-go"));
  const gap = await page.locator(".hf-pbtns").evaluate((el) => getComputedStyle(el).columnGap);
  expect(gap).toBe("12px");
  const inc = await startHotfix(page);
  await big(page.locator(".topbar .back"));
  await big(page.locator(".key.enter"));
  const key = (await page.locator(".key").first().boundingBox())!;
  expect(key.height).toBeGreaterThanOrEqual(46);
  await commitWord(page, inc, 0);
  await page.locator(".topbar .back").tap();
  await big(page.getByRole("button", { name: "Continuer le fix" }));
  await big(page.getByRole("button", { name: "git revert" }));
  await page.getByRole("button", { name: "git revert" }).tap();
  await big(page.getByRole("button", { name: "git checkout main" }));
});
