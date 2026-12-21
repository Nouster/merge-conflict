import { expect, test } from "@playwright/test";
import { BOARD, fakeSupabase } from "./online-helpers";
import { SCOPE_RUNS, playToEnd } from "./classement-helpers";

// #347 Classement et historique sur téléphone : lisibles à 360 px, cibles tactiles de 44 px au moins
test.use({ viewport: { width: 360, height: 740 } });
test.beforeEach(async ({ page }) => {
  await page.addInitScript(() => sessionStorage.setItem("merge-conflict:intro-seen", "1"));
});

test("classement et historique tiennent à 360 px, boutons de 44 px", async ({ page }) => {
  await fakeSupabase(page, {
    runs: {
      board: { score: BOARD },
      history: [
        { attempt: 2, score: 2120, duration_ms: 241_000, mystery_ms: 80_000, is_duel: false },
        { attempt: 1, score: 1870, duration_ms: 262_000, mystery_ms: 115_000, is_duel: false },
      ],
    },
  });
  const end = await playToEnd(page);
  await end.getByRole("button", { name: "Classement" }).click();
  const lb = page.locator("dialog.lb");
  await expect(lb.locator(".lb-row.me")).toContainText("ghost#4821 (toi)");
  const fits = () => lb.evaluate((el) => el.scrollWidth <= el.clientWidth + 1 && el.getBoundingClientRect().right <= window.innerWidth);
  expect(await fits()).toBe(true);
  await lb.getByRole("button", { name: /^Score ▾/ }).click();
  for (const b of [lb.getByRole("button", { name: "Retour" }), lb.getByRole("button", { name: /^Score ▾/ }), lb.getByRole("button", { name: "Temps" }), lb.getByRole("button", { name: "Merge final" }), lb.getByRole("button", { name: "Mes essais (historique)" })]) {
    const box = (await b.boundingBox())!;
    expect(box.height).toBeGreaterThanOrEqual(44);
    expect(box.width).toBeGreaterThanOrEqual(44);
  }
  await lb.getByRole("button", { name: "Mes essais (historique)" }).click();
  await expect(lb.locator(".lb-row").first()).toContainText("HEAD@{0} Essai 2");
  await expect(lb.locator(".lb-row").nth(1).locator(".lb-tag")).toHaveText(["classé"]);
  expect(await fits()).toBe(true);
});

// #348 Onglets Branche et Général à 360 px
test("onglets Branche et Général tiennent à 360 px, cibles de 44 px", async ({ page }) => {
  await fakeSupabase(page, { runs: { ...SCOPE_RUNS, board: { score: BOARD } } });
  const end = await playToEnd(page);
  await end.getByRole("button", { name: "Classement" }).click();
  const lb = page.locator("dialog.lb");
  const fits = () => lb.evaluate((el) => el.scrollWidth <= el.clientWidth + 1 && el.getBoundingClientRect().right <= window.innerWidth);
  for (const t of ["Grille", "Branche", "Général"]) {
    const tab = lb.getByRole("tab", { name: t });
    expect((await tab.boundingBox())!.height).toBeGreaterThanOrEqual(44);
    await tab.click();
    await expect(tab).toHaveAttribute("aria-selected", "true");
    await expect(lb.locator(".lb-row.me")).toBeVisible();
    expect(await fits()).toBe(true);
  }
  await expect(lb.locator(".lb-metric")).toContainText("somme des 1ers essais");
});
