import { expect, test } from "@playwright/test";
import { exam, holdAbort, playable } from "./examen-helpers";
import { guessMystery, loadGrid, open, ordered, solveWord, pressMerge } from "./helpers";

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
  await expect(page.locator("dialog.end .end-count")).toHaveText(/\d\/3/);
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

test("site develop : le mode test débloque les niveaux et les puces sans rien enregistrer", async ({ page }) => {
  await page.goto("./#/reglages");
  const sw = page.getByRole("switch", { name: "Tout débloquer" });
  await expect(sw).toHaveAttribute("aria-checked", "false");
  await page.goto("./");
  await expect(page.locator(".gg-lv.locked").first()).toBeVisible();
  await page.goto("./#/reglages");
  await sw.click();
  await expect(sw).toHaveAttribute("aria-checked", "true");
  await page.goto("./");
  await expect(page.locator(".gg-lv").first()).toBeVisible();
  await expect(page.locator(".gg-lv.locked")).toHaveCount(0);
  await page.goto("./#/setup");
  await expect(page.locator(".su-lock")).toHaveCount(0);
  const owned = await page.evaluate(() => localStorage.getItem("merge-conflict:develop:setup:v1"));
  expect(owned ?? "").not.toContain("-1");
});

test("site develop : grade imposé, outils en partie et Hotfix à la demande", async ({ page }) => {
  await page.goto("./#/reglages");
  await page.getByRole("switch", { name: "Outils en partie" }).click();
  await page.getByRole("switch", { name: "Debugs à volonté" }).click();
  await page.getByRole("switch", { name: "Points à volonté" }).click();
  await page.getByRole("combobox", { name: "Grade imposé" }).selectOption("3");

  await page.goto("./#/poo/1");
  await page.getByLabel("Outils de test").click();
  await page.getByRole("button", { name: "Finir" }).click();
  await pressMerge(page);
  await expect(page.locator("dialog.end")).toBeVisible({ timeout: 20000 });
  const seen = await page.evaluate(() => localStorage.getItem("merge-conflict:develop:grade-seen:v2"));
  expect(seen).not.toBe("3");

  await page.goto("./#/reglages");
  await page.getByRole("button", { name: "Lancer un Hotfix" }).click();
  await expect(page).toHaveURL(/#\/hotfix\/\d+$/);
  await expect(page.getByLabel("Outils de test")).toBeVisible();
});

test("site develop : session expirée, proposer de se reconnecter", async ({ page }) => {
  await page.addInitScript(() => sessionStorage.setItem("merge-conflict:intro-seen", "1"));
  await page.route("**/sw.js", (r) => r.fulfill({ status: 302, headers: { location: "https://login.example/" } }));
  await page.goto("./");
  await page.locator(".update-bar").getByRole("button", { name: "Se reconnecter" }).click();
  await expect(page).toHaveURL(/\?reconnect/);
});

test("#567 mode test : choisir un grade rouvre son examen, même refusé avant", async ({ page }) => {
  await page.addInitScript(() => sessionStorage.setItem("merge-conflict:intro-seen", "1"));
  const impose = async (grade: string) => {
    await page.goto("./#/reglages");
    await page.getByRole("combobox", { name: "Grade imposé" }).selectOption(grade);
    await page.goto("./#/");
  };
  await impose("Junior");
  await exam.star(page, 3).click();
  await page.getByRole("button", { name: "Commencer l'examen Développeur·se" }).click();
  await playable(page);
  await holdAbort(page);
  await page.getByRole("button", { name: "Retour aux branches" }).click(); // #718
  await expect(page.getByRole("region", { name: "Examen Développeur·se" })).toBeVisible(); // refusé : l'attente

  await impose("Développeur·se");
  await expect(exam.star(page, 4)).toBeVisible();
  await impose("Junior");
  await expect(exam.star(page, 3)).toBeVisible();
  // la vraie progression n'a rien vu
  expect(await page.evaluate(() => localStorage.getItem("merge-conflict:develop:exams:v1"))).toBe("{}");
});

test("#599 la barre de test se cache pendant la saisie du merge final, le ✕ reste accessible", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.addInitScript(() => localStorage.setItem("merge-conflict:develop:game-tools:v1", "1"));
  await page.goto("./#/git/1");
  await expect(page.locator(".testbar")).toBeVisible();
  await page.locator(".merge-chip").click();
  await expect(page.locator(".testbar")).toBeHidden();
  await page.getByRole("button", { name: "Retour à la grille" }).click();
  await expect(page.locator(".testbar")).toBeVisible();
});
