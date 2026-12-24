import { expect, test, type Page } from "@playwright/test";
import { allGrids, ficheCount } from "./helpers";

// #102 git reset --hard : effacer la progression depuis le profil
const seeded = (page: Page) =>
  page.addInitScript(() => {
    if (sessionStorage.getItem("seeded")) return;
    sessionStorage.setItem("seeded", "1");
    sessionStorage.setItem("merge-conflict:intro-seen", "1");
    localStorage.setItem("merge-conflict:progress:v1", JSON.stringify({ "poo-1": { best: 1240, stars: 3, plays: 2 }, "git-1": { best: 900, stars: 1, plays: 1 } }));
    localStorage.setItem("merge-conflict:notions:v1", JSON.stringify({ poo: ["HERITAGE", "CLASSE"] }));
    localStorage.setItem("merge-conflict:head:v1", "poo-1");
    localStorage.setItem("merge-conflict:profile:v1", JSON.stringify({ name: "Nouster" }));
    localStorage.setItem("merge-conflict:settings:v1", JSON.stringify({ vibrations: false, reducedMotion: true }));
  });

test("annuler ne touche à rien", async ({ page }) => {
  await seeded(page);
  await page.goto("./#/reglages");
  await page.getByRole("button", { name: "git reset --hard" }).click();
  await expect(page.getByRole("button", { name: "Confirmer : tout effacer" })).toBeVisible();
  await page.getByRole("button", { name: "Annuler" }).click();
  await expect(page.getByRole("button", { name: "git reset --hard" })).toBeVisible();
  await page.goto("./#/stats");
  await expect(page.locator(".pf-tile.t-grids strong")).toHaveText(`2/${allGrids().length}`);
  await page.reload();
  await expect(page.locator(".pf-tile.t-best strong")).toContainText("240");
});

test("après confirmation : plus de stats, de progression ni de notions ; profil et réglages gardés", async ({ page }) => {
  await seeded(page);
  await page.goto("./#/reglages");
  await page.getByRole("button", { name: "git reset --hard" }).click();
  await page.getByRole("button", { name: "Confirmer : tout effacer" }).click();
  await expect(page.locator(".pf-reset-out")).toContainText("HEAD is now at");
  // gardé : réglages
  await expect(page.getByRole("switch", { name: "Vibrations" })).toHaveAttribute("aria-checked", "false");
  await expect(page.getByRole("switch", { name: "Animations réduites" })).toHaveAttribute("aria-checked", "true");
  await page.goto("./#/stats");
  const n = allGrids().length;
  await expect(page.locator(".pf-tile.t-grids strong")).toHaveText(`0/${n}`);
  await expect(page.locator(".pf-tile.t-stars strong")).toHaveText(`0/${n * 3}`);
  await expect(page.locator(".pf-tile.t-notions strong")).toHaveText(`0/${ficheCount()}`);
  await expect(page.locator(".pf-tile.t-best strong")).toHaveText("0");
  await expect(page.locator(".pf-sq.done")).toHaveCount(0);
  // #491 les points et leur historique aussi
  await expect(page.locator(".st-num")).toHaveText("0");
  await page.getByRole("tab", { name: "Historique" }).click();
  await expect(page.locator(".st-empty")).toBeVisible();
  // #176 l'historique par mot (repris des notions débloquées) est vidé aussi
  expect(await page.evaluate(() => JSON.parse(localStorage.getItem("merge-conflict:word-history:v1")!))).toEqual({});

  // gardé : pseudo
  await page.goto("./#/profil");
  await expect(page.getByLabel("name =")).toHaveValue("Nouster");

  // effacé partout, même après rechargement
  await page.goto("./#/stats");
  await page.reload();
  await expect(page.locator(".pf-tile.t-grids strong")).toHaveText(`0/${n}`);
  await page.goto("./#/");
  await expect(page.locator(".gitgraph a.level.done")).toHaveCount(0);
  await expect(page.locator(".gg-headrow")).toHaveCount(1); // HEAD revient sur le premier niveau
  await expect(page.locator(".homenav")).toContainText("0/5 → Stagiaire");
  await expect(page.locator(".ab-me .ab-name")).toHaveText("Nouster");
});

// #429 Session expirée : l'appareil reste synchronisé, le reset s'appliquera au compte à la reconnexion
test("session expirée sur un appareil synchronisé : l'avertissement annonce tous les appareils", async ({ page }) => {
  await seeded(page);
  await page.addInitScript(() => {
    localStorage.setItem("merge-conflict:online:v1", JSON.stringify({ linked: "github", uid: "u1", expired: true, pseudo: "Nouster", tag: "1234" }));
    localStorage.setItem("merge-conflict:sync:v1", JSON.stringify({ uid: "u1", rev: 1 }));
  });
  await page.goto("./#/reglages");
  await expect(page.locator(".pf-danger small")).toContainText("sur tous tes appareils");
  await page.getByRole("button", { name: "git reset --hard" }).click();
  await expect(page.getByRole("button", { name: "Confirmer : tout effacer sur tous tes appareils" })).toBeVisible();
});
