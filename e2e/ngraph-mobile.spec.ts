import { expect, test } from "@playwright/test";
import { seed } from "./defis-helpers";

// #255 Notions voisines sur téléphone : tient en 360 px, lignes de 52 px, ≠ de 40 px, checkout et retour
test.use({ viewport: { width: 360, height: 740 } });

test("carte des notions voisines sur 360 px : sans défilement horizontal, cibles tactiles", async ({ page }) => {
  await seed(page, { git: ["REVERT", "RESET", "CHERRYPICK"] }, { cards: { "git/RESET": { seen: [0], tested: true } }, hinted: true });
  await page.goto("./#/notions");
  await page.getByRole("tab", { name: /Niveau 1/ }).click(); // REVERT est une notion de niveau 1 (#615)
  await page.locator('button.notion[data-mot="REVERT"]').click();
  const sec = page.locator(".ngraph");
  await sec.scrollIntoViewIfNeeded();
  for (const r of await sec.locator(".nv-row").all()) expect(Math.round((await r.boundingBox())!.height)).toBe(52);
  const neq = sec.locator(".nv-neq");
  expect(Math.round((await neq.boundingBox())!.height)).toBeGreaterThanOrEqual(40);
  // le bouton ≠ ne recouvre pas le mot de la ligne
  const word = await sec.locator('.nv-row[data-mot="RESET"] .nv-w').boundingBox();
  expect(word!.x + word!.width).toBeLessThanOrEqual((await neq.boundingBox())!.x);
  const over = await page.evaluate(() => [document.documentElement.scrollWidth, document.querySelector(".fiche-panel")!.scrollWidth, innerWidth]);
  expect(over[0]).toBeLessThanOrEqual(over[2]);
  expect(over[1]).toBeLessThanOrEqual(over[2]);
  await sec.locator(".nv-row.locked").tap();
  await expect(page.locator(".nv-toast")).toBeInViewport();
  await expect(page.locator(".nv-toast")).not.toContainText("BACKPORT");
  await sec.locator('.nv-row[data-mot="CHERRYPICK"]').tap();
  await expect(page.locator(".nv-cmd")).toBeInViewport();
  const back = page.getByRole("button", { name: /Revenir à la fiche REVERT/ });
  expect(Math.round((await back.boundingBox())!.height)).toBeGreaterThanOrEqual(44);
  await back.tap();
  await expect(page.locator(".fiche-panel h2")).toHaveText("git revert");
});
