// Les 4 défauts relevés avant les stores : retour Android, serveur muet, premier chargement, Safari iPhone.
import { devices, expect, test } from "@playwright/test";
import { loadGrid } from "./helpers";
import { LABEL, seed } from "./sauvegarde-helpers";

test("premier chargement : un écran d'attente avant le code, et les textes des fiches à part", async ({ page }) => {
  let release = () => {};
  const held = new Promise<void>((r) => (release = r));
  await page.route("**/assets/index-*.js", async (r) => {
    await held;
    await r.continue();
  });
  await page.goto("./", { waitUntil: "commit" });
  await expect(page.locator("#boot")).toContainText("Chargement…");
  const texts = page.waitForRequest(/fiches-texte/);
  release();
  await texts;
  await expect(page.locator("#boot")).toHaveCount(0);
});

test("une grille ouverte avant l'arrivée des fiches patiente, puis s'affiche", async ({ page }) => {
  let release = () => {};
  const held = new Promise<void>((r) => (release = r));
  await page.route("**/assets/*fiches-texte*.js", async (r) => {
    await held;
    await r.continue();
  });
  const g = loadGrid("git", 1);
  await page.goto(`./#/${g.theme}/${g.level}`);
  await expect(page.getByRole("status").filter({ hasText: "Chargement…" })).toBeVisible();
  release();
  await expect(page.locator(".grid .cell").first()).toBeVisible();
});

test("serveur muet : le lien de duel finit sur « injoignable », pas sur « Chargement »", async ({ page }) => {
  await page.clock.install();
  await page.addInitScript(() => ((window as unknown as { __MC_ONLINE__: boolean }).__MC_ONLINE__ = true));
  await page.route("https://*.supabase.co/**", () => {}); // accepte, ne répond jamais
  await page.goto("./#/pr/K7Q2M");
  await expect(page.getByText("Chargement du duel…")).toBeVisible();
  await page.clock.runFor(11_000);
  await expect(page.getByText("Chargement du duel…")).toHaveCount(0);
  await expect(page.getByRole("button", { name: /réessayer/i })).toBeVisible();
});

test("geste retour : il ferme la saisie du merge final et laisse la grille", async ({ page }) => {
  // Le geste retour d'Android passe par CloseWatcher : on en joue un à la main
  await page.addInitScript(() => {
    const open: { onclose: (() => void) | null }[] = [];
    class Fake {
      onclose: (() => void) | null = null;
      constructor() {
        open.push(this);
      }
      destroy() {
        const i = open.indexOf(this);
        if (i >= 0) open.splice(i, 1);
      }
    }
    Object.assign(window, { CloseWatcher: Fake, back: () => open.at(-1)?.onclose?.(), watching: () => open.length });
  });
  const g = loadGrid("git", 1);
  await page.goto(`./#/${g.theme}/${g.level}`);
  await page.locator(".merge-chip").click();
  await expect(page.locator(".merging")).toBeVisible();
  await page.evaluate(() => (window as unknown as { back: () => void }).back());
  await expect(page.locator(".merging")).toHaveCount(0);
  await expect(page).toHaveURL(new RegExp(`#/${g.theme}/${g.level}$`));
  expect(await page.evaluate(() => (window as unknown as { watching: () => number }).watching())).toBe(0);
});

test.describe("iPhone, sans compte", () => {
  const { userAgent, viewport, hasTouch } = devices["iPhone 13"];
  test.use({ userAgent, viewport, hasTouch });

  test("la carte de sauvegarde arrive dès la 1re grille et prévient des 7 jours", async ({ page }) => {
    await seed(page, 1);
    await page.goto("./");
    const card = page.locator(".sv-card");
    await expect(card).toContainText("après 7 jours sans visite");
    await expect(card.getByRole("button", { name: LABEL })).toBeVisible();
  });
});

test("ailleurs, la carte attend la 3e grille", async ({ page }) => {
  await seed(page, 1);
  await page.goto("./");
  await expect(page.locator(".gitgraph").first()).toBeVisible();
  await expect(page.locator(".sv-card")).toHaveCount(0);
});
