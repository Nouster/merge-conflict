import { expect, test } from "@playwright/test";
import { createLink, finishGrid, playDuel } from "./duels-helpers";
import { fakeSupabase } from "./online-helpers";

// #349 Duels sur téléphone : lisibles à 360 px, rien qui déborde, cibles de 44 px
test.use({ viewport: { width: 360, height: 740 } });
test.beforeEach(async ({ page }) => {
  await page.addInitScript(() => sessionStorage.setItem("merge-conflict:intro-seen", "1"));
});

test("le fantôme et ses deux pistes tiennent à 360 px sans cacher la grille", async ({ page }) => {
  await playDuel(page);
  await expect(page.locator(".grid")).toBeVisible();
  const hud = page.locator(".duel-hud");
  await expect(hud).toBeVisible();
  const box = await hud.boundingBox();
  expect(box!.x).toBeGreaterThanOrEqual(0);
  expect(box!.x + box!.width).toBeLessThanOrEqual(360);
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
  await expect(page.locator(".lane")).toHaveCount(2);
  const grid0 = await page.locator(".grid").boundingBox();
  expect(grid0!.y + 40).toBeLessThan(740); // la grille reste en vue : elle est l'élément principal
});

test("lien expiré à 360 px : message lisible, bouton de 44 px", async ({ page }) => {
  await playDuel(page, { get: { status: "expired", owner: "rebase_queen#2222" } });
  await expect(page.locator(".duel-msg p[role=status]")).toBeVisible();
  const b = await page.getByRole("link", { name: "Accueil", exact: true }).boundingBox();
  expect(b!.height).toBeGreaterThanOrEqual(44);
});

test("créer le lien sur téléphone", async ({ page }) => {
  const { end } = await createLink(page);
  await expect(end.locator(".duel-link")).toBeVisible();
  const out = await end.locator(".duel-out").boundingBox();
  expect(out!.x + out!.width).toBeLessThanOrEqual(360); // le lien long passe à la ligne
});

test("jouer le duel jusqu'au bout sur téléphone", async ({ page }) => {
  await playDuel(page);
  const done = await finishGrid(page);
  await expect(done.locator(".verdict")).toContainText("Approved · victoire au score");
  await expect(done.locator(".duel-end")).toBeVisible(); // le récapitulatif arrive après le run de CI
  const box = await done.locator(".duel-end").boundingBox();
  expect(box!.x + box!.width).toBeLessThanOrEqual(360);
  for (const name of ["Revanche", "Partager"]) expect((await done.getByRole("button", { name }).boundingBox())!.height).toBeGreaterThanOrEqual(44);
});

test("onglet Duels à 360 px : lisible, rien ne déborde, onglets de 44 px", async ({ page }) => {
  await fakeSupabase(page, { runs: { duel: {} } });
  await page.goto("./#/poo/1");
  const end = await finishGrid(page);
  await end.getByRole("button", { name: "Classement" }).click();
  const lb = page.locator("dialog.lb");
  await lb.getByRole("tab", { name: "Duels" }).click();
  const fits = () => lb.evaluate((el) => el.scrollWidth <= el.clientWidth + 1 && el.getBoundingClientRect().right <= window.innerWidth);
  await expect(lb.locator(".lb-rv")).toHaveCount(3);
  expect(await fits()).toBe(true);
  for (const t of await lb.getByRole("tab").all()) expect((await t.boundingBox())!.height).toBeGreaterThanOrEqual(44);
  for (const r of await lb.locator(".lb-rv").all()) expect((await r.boundingBox())!.height).toBeGreaterThanOrEqual(44);
  await lb.locator(".lb-rv").first().click();
  await expect(lb.locator(".lb-du")).toHaveCount(3);
  expect(await fits()).toBe(true);
  const revanche = lb.getByRole("button", { name: /^Revanche · Défier/ });
  await revanche.scrollIntoViewIfNeeded();
  expect((await revanche.boundingBox())!.height).toBeGreaterThanOrEqual(44);
  await lb.getByRole("button", { name: "Retour" }).click();
  await lb.getByRole("button", { name: "Classement de tous les duels ›" }).click();
  await expect(lb.locator(".lb-row.me")).toContainText("ghost#4821 (toi)");
  expect(await fits()).toBe(true);
});
