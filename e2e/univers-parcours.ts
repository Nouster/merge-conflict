import { expect, test, type Page } from "@playwright/test";
import { exam, noSideScroll, seedExam, solveAll, startExam, stored } from "./examen-helpers";

// #551 Univers débloqués aux examens 3, 6, 9 et 12 : les mêmes parcours sur ordinateur et sur téléphone
const PARTS = ["decor", "theme", "frappe", "combo", "curseur", "push", "merge", "cascade"];
const award = (page: Page, name: string) => page.getByRole("dialog", { name: `Univers débloqué : ${name}, 8 puces et un nouveau look pour ton avatar` });
const plugAll = (page: Page) => page.locator(".su-all button");
const trayIds = (page: Page) => page.locator(".su-tray .notion").evaluateAll((l) => l.map((b) => (b as HTMLElement).dataset.id));
const part = (page: Page, name: string) => page.locator(".su-mobo").getByRole("button", { name: new RegExp(`^${name} :`) });
const plugged = async (page: Page) => Object.fromEntries(Object.entries((await stored(page, "setup:v1"))?.plugged ?? {}).map(([k, v]) => [k, (v as { v: string }).v]));
const allOn = (u: string) => Object.fromEntries(PARTS.map((s) => [s, u]));

/** Un joueur qui a déjà ce grade. */
const graded = (page: Page, grade: number) =>
  page.addInitScript((g) => {
    sessionStorage.setItem("merge-conflict:intro-seen", "1");
    if (sessionStorage.getItem("seeded")) return;
    sessionStorage.setItem("seeded", "1");
    localStorage.setItem("merge-conflict:grade-seen:v2", String(g));
    localStorage.setItem("merge-conflict:exams:v1", "{}");
  }, grade);

/** Réussit l'examen `i`, puis ferme la carte et la promotion. */
async function pass(page: Page, i: number) {
  await seedExam(page, { exam: i });
  await solveAll(page, await startExam(page, i));
  const tag = exam.card(page).getByRole("button", { name: /^Devenir / });
  await expect(tag).toBeVisible({ timeout: 15_000 });
  await expect(tag).not.toHaveAttribute("aria-disabled", "true");
  await tag.click();
  const go = page.getByRole("alertdialog").getByRole("button", { name: "Continuer" });
  await expect(go).not.toHaveAttribute("aria-disabled", "true");
  await go.click();
}

export function wonWorldJourneys() {
  test("examen 3 réussi : l'univers Silicium est débloqué, le Setup s'ouvre dessus et branche ses 8 puces", async ({ page }) => {
    await pass(page, 3);
    await expect(award(page, "Silicium")).toBeVisible();
    await expect(page.locator(".won")).not.toContainText(/secret|cadre/i);
    const open = award(page, "Silicium").getByRole("button", { name: "Ouvrir le Setup" });
    await expect(open).toBeFocused();
    await expect(open).not.toHaveAttribute("aria-disabled", "true");
    await open.click();
    await expect(page).toHaveURL(/#\/setup$/);
    await expect(page.locator(".won")).toHaveCount(0);
    await expect(page.locator(".su-info")).toContainText("Salle blanche");
    expect(await trayIds(page)).toEqual(["silicium", "git", "prod", "os98", "zero", "kernel", "reseau", "ia", "quantique"]);
    await expect(page.locator("html")).toHaveAttribute("data-uni", "git"); // rien n'est branché d'office
    await expect(plugAll(page)).toHaveText(/brancher Silicium\s*8 puces/);
    await expect(plugAll(page)).not.toHaveAttribute("aria-disabled", "true");
    await plugAll(page).click();
    await expect.poll(() => plugged(page), { timeout: 1000 }).toEqual(allOn("silicium")); // dès l'appui
    await expect(page.getByText("Univers Silicium complet")).toBeVisible({ timeout: 10_000 });
    await expect(plugAll(page)).toHaveCount(0);
    await expect(page.locator("html")).toHaveAttribute("data-uni", "silicium");
    await page.reload();
    await expect(page.locator("html")).toHaveAttribute("data-uni", "silicium");
    expect(await plugged(page)).toEqual(allOn("silicium"));
  });

  test("#552 looks : absents avant l'univers, appliqué au branchement, choisi dans le profil avec une photo, « Aucun » respecté", async ({ page }) => {
    await graded(page, 6);
    const worn = (sel: string) => page.locator(`${sel} .lk`);
    await page.goto("./#/profil");
    await page.locator("#pf-file").setInputFiles({ name: "moi.svg", mimeType: "image/svg+xml", buffer: Buffer.from('<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64"><rect width="64" height="64" fill="#c33"/></svg>') });
    await expect(page.locator(".pf-avatar img")).toBeVisible();
    await expect(worn(".pf-avatar")).toHaveAttribute("data-look", ""); // rien n'est branché
    await expect(page.getByRole("radiogroup", { name: "Look de l'avatar" }).getByRole("radio")).toHaveCount(3); // Aucun, Silicium, Réseau
    await page.goto("./#/setup");
    await page.locator('.su-tray .notion[data-id="silicium"]').click();
    await expect(plugAll(page)).not.toHaveAttribute("aria-disabled", "true");
    await plugAll(page).click();
    await expect(worn(".ab-av")).toHaveAttribute("data-look", "silicium", { timeout: 10_000 });
    await expect(page.locator(".su-cpu .avatar")).toHaveCount(0); // #580 pas d'avatar sur le processeur
    await page.goto("./#/profil");
    await expect(page.locator(".pf-avatar .lk canvas")).toBeVisible();
    await expect(page.locator(".pf-avatar img")).toBeVisible();
    await expect(page.getByRole("radio", { name: "Silicium" })).toBeChecked();
    await page.getByRole("radio", { name: "Silicium" }).press("ArrowRight");
    await expect(page.getByRole("radio", { name: "Réseau" })).toBeChecked();
    await expect(page.getByRole("radio", { name: "Réseau" })).toBeFocused();
    await expect(worn(".ab-av")).toHaveAttribute("data-look", "reseau"); // sans changer d'écran
    await page.goto("./#/");
    await expect(page.locator(".ab-me .lk canvas")).toBeVisible();
    await page.goto("./#/profil");
    await page.getByRole("radio", { name: "Aucun" }).click();
    await page.getByRole("button", { name: "Retirer" }).click();
    await page.reload();
    await expect(page.getByRole("radio", { name: "Aucun" })).toBeChecked();
    await expect(worn(".pf-avatar")).toHaveAttribute("data-look", "");
    await noSideScroll(page);
  });

  test("examen 1 réussi : pas d'univers, retour à l'accueil", async ({ page }) => {
    await pass(page, 1);
    await expect(page.locator(".home")).toBeVisible();
    await expect(page.locator(".won")).toHaveCount(0);
  });

  test("Échap ouvre le Setup, comme le bouton ; animations réduites : tout est là d'un coup", async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await pass(page, 3);
    await expect(page.locator(".won.still.on .won-chip")).toHaveCount(8);
    await expect(award(page, "Silicium").getByRole("button", { name: "Ouvrir le Setup" })).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(page).toHaveURL(/#\/setup$/);
    await page.evaluate(() => {
      const w = window as unknown as { flights: number };
      w.flights = 0;
      new MutationObserver((l) => l.forEach((m) => m.addedNodes.forEach((n) => { if (n instanceof HTMLElement && n.classList.contains("su-flychip")) w.flights++; }))).observe(document.body, { childList: true });
    });
    await expect(plugAll(page)).not.toHaveAttribute("aria-disabled", "true");
    await plugAll(page).click();
    await expect(page.locator("html")).toHaveAttribute("data-uni", "silicium");
    await expect(page.getByText("Univers Silicium complet")).toBeVisible();
    expect(await page.evaluate(() => (window as unknown as { flights: number }).flights)).toBe(0);
    expect(await plugged(page)).toEqual(allOn("silicium"));
  });

  test("joueur déjà gradé : il a ses univers d'office ; le bouton suit la puce choisie", async ({ page }) => {
    await graded(page, 7);
    await page.goto("./#/");
    await expect(page.locator(".won")).toHaveCount(0);
    await expect(page.locator(".homenav a[href='#/setup']")).toContainText("8/40"); // hors du compteur
    await page.goto("./#/setup");
    for (const name of ["Grille", "Cascade", "Décor"]) {
      await part(page, name).click();
      await expect.poll(() => trayIds(page)).toEqual(["reseau", "silicium", "git", "prod", "os98", "zero", "kernel", "ia", "quantique"]);
    }
    await expect(plugAll(page)).toHaveCount(0); // Git est choisi
    await page.locator('.su-tray .notion[data-id="reseau"]').click();
    await expect(plugAll(page)).toContainText("brancher Réseau");
    await page.locator('.su-tray .notion[data-id="git"]').click();
    await expect(plugAll(page)).toHaveCount(0);
    expect(await stored(page, "setup:v1").then((s) => s.owned)).toEqual({}); // déduit du grade, jamais enregistré
  });

  test("avant l'examen : les puces à gagner sont là, verrouillées, avec l'examen qui les donne", async ({ page }) => {
    await graded(page, 2);
    await page.goto("./#/setup");
    expect(await trayIds(page)).toEqual(["git", "prod", "os98", "zero", "kernel", "silicium", "reseau", "ia", "quantique"]);
    const locked = page.locator('.su-tray .notion[data-id="silicium"]');
    await expect(locked).toHaveClass(/\boff\b/);
    await expect(locked.locator(".su-tag")).toHaveText("grille d'examen");
    await expect(locked).toHaveAccessibleName(/se débloque avec l'examen Développeur·se/);
    await locked.click();
    await expect(page.locator(".su-exam")).toHaveText("Récompense : grille d'examen");
    await expect(page.locator(".su-buy")).toHaveCount(0);
    await expect(plugAll(page)).toHaveCount(0);
    await noSideScroll(page);
    expect(await stored(page, "setup:v1")).toBeNull();
  });

  test("git reset --hard : l'univers gagné se débranche et se reverrouille", async ({ page }) => {
    await graded(page, 3);
    await page.goto("./#/setup");
    await page.locator('.su-tray .notion[data-id="silicium"]').click();
    await expect(page.locator("html")).toHaveAttribute("data-uni", "silicium");
    await page.goto("./#/reglages");
    await page.locator(".pf-reset").click();
    await page.locator(".pf-reset").click();
    await expect(page.locator(".pf-reset-out")).toContainText("HEAD is now at");
    await expect(page.locator("html")).toHaveAttribute("data-uni", "git");
    await page.goto("./#/setup");
    await expect.poll(() => trayIds(page)).toEqual(["git", "prod", "os98", "zero", "kernel", "silicium", "reseau", "ia", "quantique"]);
  });

  test("à 360 px : l'écran, le Setup et une grille habillée tiennent sans défiler de côté", async ({ page }) => {
    await page.setViewportSize({ width: 360, height: 740 });
    await pass(page, 3);
    await noSideScroll(page);
    const open = award(page, "Silicium").getByRole("button", { name: "Ouvrir le Setup" });
    await expect(open).toBeInViewport({ ratio: 1 });
    await expect(open).not.toHaveAttribute("aria-disabled", "true");
    await open.click();
    await expect(plugAll(page)).toBeInViewport({ ratio: 1 });
    await noSideScroll(page);
    await expect(plugAll(page)).not.toHaveAttribute("aria-disabled", "true");
    await plugAll(page).click();
    await expect(page.getByText("Univers Silicium complet")).toBeVisible({ timeout: 10_000 });
    await noSideScroll(page);
    await page.goto("./#/git/1");
    await expect(page.locator(".game")).toBeVisible();
    await noSideScroll(page);
  });
}
