import { expect, test } from "@playwright/test";
import { MANY, openFromEnd, detailAndRematch, emptyFromEnd, paging, summaryAndRows } from "./classement-duels-helpers";

// #370 Classement face-à-face sur téléphone : lisible à 360 px, rien qui déborde, cibles de 44 px
test.use({ viewport: { width: 360, height: 740 } });
test.beforeEach(async ({ page }) => {
  await page.addInitScript(() => sessionStorage.setItem("merge-conflict:intro-seen", "1"));
});

test("liste et détail tiennent à 360 px, cibles de 44 px", async ({ page }) => {
  const { lb } = await openFromEnd(page, MANY.concat(MANY.map((o) => ({ ...o, pseudo: "un_pseudo_vraiment_tres_long", tag: "9999" }))));
  const fits = () => lb.evaluate((el) => el.scrollWidth <= el.clientWidth + 1 && el.getBoundingClientRect().right <= window.innerWidth);
  expect(await fits()).toBe(true);
  expect((await lb.getByRole("button", { name: "Retour" }).boundingBox())!.height).toBeGreaterThanOrEqual(44);
  for (const r of await lb.locator(".lb-rv").all()) expect((await r.boundingBox())!.height).toBeGreaterThanOrEqual(44);
  await lb.locator(".lb-rv").first().click();
  await expect(lb.locator(".lb-du")).toHaveCount(10);
  expect(await fits()).toBe(true);
  const more = lb.getByRole("button", { name: /^Voir les/ });
  await more.scrollIntoViewIfNeeded();
  expect((await more.boundingBox())!.height).toBeGreaterThanOrEqual(44);
  const revanche = lb.getByRole("button", { name: /^Revanche · Défier/ });
  await revanche.scrollIntoViewIfNeeded();
  expect((await revanche.boundingBox())!.height).toBeGreaterThanOrEqual(44);
});

test("pas d'onglets : bilan et lignes", async ({ page }) => {
  await summaryAndRows(page);
});
test("détail et revanche", async ({ page }) => {
  await detailAndRematch(page);
});
test("pagination du détail", async ({ page }) => {
  await paging(page);
});
test("aucun duel depuis l'écran de fin", async ({ page }) => {
  await emptyFromEnd(page);
});
