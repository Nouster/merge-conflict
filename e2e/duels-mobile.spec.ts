import { expect, test } from "@playwright/test";
import { createLink, finishGrid, playDuel, sharedBy, stubShare } from "./duels-helpers";
import { fakeSupabase } from "./online-helpers";

// #349 Duels sur téléphone : lisibles à 360 px, rien qui déborde, cibles de 44 px
test.use({ viewport: { width: 360, height: 740 } });
test.beforeEach(async ({ page }) => {
  await page.addInitScript(() => sessionStorage.setItem("merge-conflict:intro-seen", "1"));
});

test("la bande fantôme et ses deux rails tiennent à 360 px sans cacher la grille", async ({ page }) => {
  await playDuel(page);
  await expect(page.locator(".grid")).toBeVisible();
  const hud = page.locator(".ghost-band");
  await expect(hud).toBeVisible();
  const box = await hud.boundingBox();
  expect(box!.x).toBeGreaterThanOrEqual(0);
  expect(box!.x + box!.width).toBeLessThanOrEqual(360);
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
  await expect(page.locator(".rail")).toHaveCount(2);
  // Pseudo entier, et rails alignés même avec 18 points par ligne (la plus grande grille)
  expect(await page.locator(".rail.ghost .who").evaluate((e) => e.scrollWidth <= e.clientWidth)).toBe(true);
  await page.locator(".rail .pts").evaluateAll((all) => all.forEach((p) => {
    while (p.querySelectorAll(".dot").length < 18) p.prepend(p.querySelector(".dot")!.cloneNode());
  }));
  const fit = await page.locator(".rail .pts").evaluateAll((all) => all.map((p) => {
    const xs = [...p.querySelectorAll(".dot")].map((d) => d.getBoundingClientRect());
    return { left: xs[0].left, gap: xs[1].left - xs[0].right, over: p.scrollWidth > p.clientWidth };
  }));
  expect(fit[0].left).toBe(fit[1].left);
  for (const f of fit) {
    expect(f.gap).toBeGreaterThanOrEqual(2);
    expect(f.over).toBe(false);
  }
  const grid0 = await page.locator(".grid").boundingBox();
  expect(grid0!.y + 40).toBeLessThan(740); // la grille reste en vue : elle est l'élément principal
});

test("lien expiré à 360 px : message lisible, bouton de 44 px", async ({ page }) => {
  await playDuel(page, { get: { status: "expired", owner: "rebase_queen#2222" } });
  await expect(page.locator(".duel-msg p[role=status]")).toBeVisible();
  const b = await page.locator(".duel-msg").getByRole("link", { name: "Retour aux branches" }).boundingBox();
  expect(b!.height).toBeGreaterThanOrEqual(44);
});

test("#382 défier sur téléphone : feuille de partage avec le score, puis « Défi envoyé »", async ({ page }) => {
  await stubShare(page, "ok");
  const { end } = await createLink(page, { label: "Défi envoyé ✓" });
  const score = (await end.locator(".end-challenge .sub").innerText()).replace(" à battre", "").replace(/\s/g, "");
  const { shared, copied } = await sharedBy(page);
  expect(shared).toHaveLength(1);
  expect(shared[0].text.replace(/\s/g, " ")).toBe(`J'ai fait ${Number(score).toLocaleString("fr-FR").replace(/\s/g, " ")} sur POO, niveau 1, grille 1. Tu me bats ?`);
  expect(shared[0].url).toMatch(/#\/pr\/K7Q2M$/);
  expect(copied).toHaveLength(0);
  const box = await end.locator(".end-challenge").boundingBox();
  expect(box!.x + box!.width).toBeLessThanOrEqual(360);
  expect(await end.locator(".end-challenge .lab").evaluate((e) => e.scrollWidth <= e.clientWidth)).toBe(true);
});

test("jouer le duel jusqu'au bout sur téléphone", async ({ page }) => {
  await playDuel(page);
  const done = await finishGrid(page);
  await expect(done.locator(".verdict")).toContainText("Approved · victoire au score");
  await expect(done.locator(".duel-end")).toBeVisible(); // le récapitulatif arrive après le run de CI
  const box = await done.locator(".duel-end").boundingBox();
  expect(box!.x + box!.width).toBeLessThanOrEqual(360);
  for (const name of ["git revert", "Partager"]) expect((await done.getByRole("button", { name }).boundingBox())!.height).toBeGreaterThanOrEqual(44);
});
