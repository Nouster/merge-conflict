import { expect, test } from "@playwright/test";
import { loadGrid, open, ordered, solveWord } from "./helpers";

// #117 Jouer hors ligne après une première visite
test.use({ serviceWorkers: "allow" });

test("après une première visite, le jeu se charge et se joue sans réseau", async ({ page, context }) => {
  await page.addInitScript(() => sessionStorage.setItem("merge-conflict:intro-seen", "1"));
  await page.goto("./");
  await page.evaluate(() => navigator.serviceWorker.ready);
  await expect.poll(() => page.evaluate(() => Boolean(navigator.serviceWorker.controller))).toBe(true);

  await context.setOffline(true);
  await page.reload();
  await expect(page.locator(".gitgraph")).toBeVisible();
  const g = loadGrid("poo", 1);
  await open(page, g);
  await solveWord(page, g, ordered(g)[0]);
  await expect(page.locator(".clue-list li.done")).toHaveCount(1);
  await page.goto("./#/notions");
  await expect(page.locator("h1")).toBeVisible();
  await context.setOffline(false);
});

// #430 La page de confidentialité s'ouvre hors ligne
test("la page de confidentialité s'ouvre hors ligne après une première visite", async ({ page, context }) => {
  await page.goto("./");
  await page.evaluate(() => navigator.serviceWorker.ready);
  await expect.poll(() => page.evaluate(() => Boolean(navigator.serviceWorker.controller))).toBe(true);

  await context.setOffline(true);
  await page.goto("./confidentialite.html");
  await expect(page.locator("body")).toContainText("Merge Conflict est un jeu de mots fléchés");
  await context.setOffline(false);
});

test("le cache ne garde que la version en cours et ne touche pas à celui de develop", async ({ page }) => {
  await page.goto("./");
  await page.evaluate(() => navigator.serviceWorker.ready);
  await expect.poll(() => page.evaluate(() => caches.keys())).toEqual([expect.stringMatching(/^mc-prod-[0-9a-f]{12}$/)]);
});
