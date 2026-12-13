import { expect, test } from "@playwright/test";

// Titre Branches : picto fork à la place du préfixe « ## »
const seed = (page: import("@playwright/test").Page) =>
  page.addInitScript(() => sessionStorage.setItem("merge-conflict:intro-seen", "1"));

test("le titre Branches porte le picto fork, sans préfixe ##", async ({ page }) => {
  await seed(page);
  await page.goto("./#/");
  const h2 = page.locator("h2.forkTitle");
  await expect(h2).toHaveText("Branches");
  await expect(h2.locator("svg[aria-hidden='true']")).toHaveCount(1);
  expect(await h2.evaluate((e) => getComputedStyle(e, "::before").content)).toBe("none");
  const scroll = await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth);
  expect(scroll).toBe(true);
});

test("animations réduites : état final immédiat", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await seed(page);
  await page.goto("./#/");
  const head = page.locator(".fk-head");
  expect(await head.evaluate((e) => getComputedStyle(e).animationName)).toBe("none");
  await expect(head).toHaveAttribute("r", "5");
});
