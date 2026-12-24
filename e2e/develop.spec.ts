import { expect, test } from "@playwright/test";
import { guessMystery, loadGrid, open, ordered, solveWord } from "./helpers";

// Site de test (build develop) : bandeau visible et progression séparée de la production.
test("site develop : bandeau, titre et progression à part", async ({ page }) => {
  await page.goto("./");
  await expect(page.locator(".envbar")).toContainText("Environnement de test · develop");
  await expect(page.locator(".envbar code")).toHaveText("e2e0000");
  await expect(page.locator(".envtag")).toBeVisible();
  await expect(page).toHaveTitle(/^\[develop\]/);

  const g = loadGrid("poo", 1);
  await open(page, g);
  await guessMystery(page, g.mystery.answer);
  for (const w of ordered(g)) await solveWord(page, g, w);
  await expect(page.locator("dialog.end")).toBeVisible(); // #481 après la cascade du dernier mot
  await expect(page.locator("dialog.end .ci-pill")).toHaveText(/\d\/3 checks/);
  const keys = await page.evaluate(() => Object.keys(localStorage));
  expect(keys).toContain("merge-conflict:develop:progress:v1");
  // Tout ce que le site de test enregistre est à part de la production
  for (const k of keys) expect(k).toMatch(/^merge-conflict:develop:/);
});

test("site develop : le bandeau ne garde que le nom et le commit", async ({ page }) => {
  await page.goto("./");
  await expect(page.locator(".envbar")).toHaveText("Environnement de test · develope2e0000");
});

test("site develop : notions débloquées gardées à part de la production", async ({ page }) => {
  const g = loadGrid("poo", 1);
  await open(page, g);
  await guessMystery(page, g.mystery.answer);
  const keys = await page.evaluate(() => Object.keys(localStorage).filter((k) => k.includes("notions")));
  expect(keys).toContain("merge-conflict:develop:notions:v1");
  for (const k of keys) expect(k).toMatch(/^merge-conflict:develop:/); // #169 notions lues et niveaux complets aussi
});

test("#116 develop a son propre manifeste : les deux apps s'installent côte à côte", async ({ page, request }) => {
  await page.goto("./");
  const href = await page.locator('link[rel="manifest"]').evaluate((e) => (e as HTMLLinkElement).href);
  const m = await (await request.get(href)).json();
  expect(m.name).toBe("Merge Conflict (develop)");
  expect(m.short_name).toBe("MC develop");
  await expect(page.locator('meta[name="apple-mobile-web-app-title"]')).toHaveAttribute("content", "MC develop");
});

test("site develop : sauvegarde avec Google ou GitHub (#405)", async ({ page }) => {
  await page.addInitScript(() => {
    sessionStorage.setItem("merge-conflict:intro-seen", "1");
    localStorage.setItem("merge-conflict:develop:progress:v1", JSON.stringify({ "poo-1": { best: 900, stars: 3, plays: 1 } }));
  });
  await page.goto("./");
  await page.locator(".appnav .ab-me").click();
  await page.getByRole("menuitem", { name: "Sauvegarder ma progression" }).click();
  const sheet = page.getByRole("dialog", { name: "Sauvegarder ma progression" });
  await expect(sheet.getByRole("button", { name: "Continuer avec GitHub" })).toBeVisible();
  await expect(sheet.getByRole("button", { name: "Continuer avec Google" })).toBeVisible();
});
