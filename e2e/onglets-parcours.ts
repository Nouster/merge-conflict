import { dayKey } from "../src/dailycore";
import { expect, test, type Page } from "@playwright/test";
import { seedExam } from "./examen-helpers";
import { everyGrid } from "./helpers";

// #693 La barre d'onglets : mêmes parcours sur ordinateur et téléphone
const seed = (page: Page, keys: Record<string, unknown> = {}) =>
  page.addInitScript((keys) => {
    sessionStorage.setItem("merge-conflict:intro-seen", "1");
    if (sessionStorage.getItem("seeded")) return;
    sessionStorage.setItem("seeded", "1");
    for (const [k, v] of Object.entries(keys)) localStorage.setItem(`merge-conflict:${k}`, JSON.stringify(v));
  }, keys);
/** `pts` points à dépenser, gagnés sur une grille. */
const rich = (pts: number) => ({ [everyGrid()[0].id]: { best: pts, stars: 3, plays: 1 } });
const bar = (page: Page) => page.getByRole("navigation", { name: "Navigation" });
const tab = (page: Page, name: string) => bar(page).getByRole("link", { name });
const dot = (page: Page) => page.locator(".tb-dot");
const win = (page: Page, pts: number) => page.evaluate((p) => localStorage.setItem("merge-conflict:progress:v1", JSON.stringify(p)), rich(pts));
const fresh = (page: Page) => page.locator(".su-new");

/** #748 Daily déjà ouvert aujourd'hui : son point ne passe pas devant celui du Setup. */
const today = () => dayKey(new Date());

export function onglets() {
  test("quatre onglets sur leurs quatre pages, nulle part ailleurs", async ({ page }) => {
    await seed(page);
    await page.goto("./#/");
    for (const [name, url, inside] of [["Notions", /#\/notions$/, ".np-title"], ["Setup", /#\/setup$/, ".su-mobo"], ["Daily", /#\/daily$/, ".dl-wall"], ["Branches", /#\/$/, ".gitgraph"]] as const) {
      await tab(page, name).click();
      await expect(page).toHaveURL(url);
      await expect(page.locator(inside).first()).toBeVisible();
      await expect(bar(page).getByRole("link")).toHaveText(["Branches", "Daily", "Notions", "Setup"]);
      await expect(bar(page).locator("[aria-current=page]")).toHaveText(name);
      await expect(page.locator(".appnav .back")).toHaveCount(0);
      for (const b of await bar(page).getByRole("link").all()) expect((await b.boundingBox())!.height).toBeGreaterThanOrEqual(48);
      expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(0);
    }
    for (const [hash, there] of [["#/git/1", ".grid"], ["#/profil", "#pf-career"], ["#/stats", "#pf-stats"], ["#/reglages", "#pf-danger"], ["#/patch-notes", ".appnav .back"], ["#/init", ".game"]]) {
      await page.goto(`./${hash}`);
      await expect(page.locator(there).first()).toBeVisible();
      await expect(bar(page)).toHaveCount(0);
    }
  });

  test("pas de barre pendant un examen", async ({ page }) => {
    await seedExam(page, { exam: 1 });
    await page.goto("./#/examen");
    await expect(page.locator(".game.exam")).toBeVisible();
    await expect(bar(page)).toHaveCount(0);
  });

  test("toucher l'onglet ouvert : la carte revient sur HEAD, les autres pages en haut", async ({ page }) => {
    await seed(page);
    await page.goto("./#/");
    await expect(page.locator(".gg-dot.head")).toBeInViewport();
    await page.evaluate(() => scrollTo(0, 99999));
    await expect(page.locator(".gg-dot.head")).not.toBeInViewport();
    await tab(page, "Branches").click();
    await expect(page.locator(".gg-dot.head")).toBeInViewport();
    await tab(page, "Setup").click();
    await page.evaluate(() => scrollTo(0, 99999));
    await tab(page, "Setup").click();
    await expect.poll(() => page.evaluate(() => scrollY)).toBe(0);
  });

  test("point doré : après un gain qui met une puce à portée, jusqu'à la visite du Setup", async ({ page }) => {
    await seed(page, { "progress:v1": rich(20000), "daily-seen:v1": today() });
    await page.goto("./#/");
    await expect(bar(page)).toBeVisible();
    await expect(dot(page)).toHaveCount(0); // premier lancement avec la barre : tout est connu
    await win(page, 40000);
    await page.reload();
    await expect(dot(page)).toHaveCount(1);
    await expect(tab(page, "Setup")).toHaveAccessibleName("Setup, nouvelle puce à ta portée");
    await page.reload();
    await tab(page, "Notions").click();
    await expect(dot(page)).toHaveCount(1); // pas encore vu
    await tab(page, "Setup").click();
    await expect(page.locator(".su-mobo")).toBeVisible();
    await expect(dot(page)).toHaveCount(0);
    await tab(page, "Branches").click();
    await expect(page.locator(".gitgraph")).toBeVisible();
    await expect(dot(page)).toHaveCount(0);
    await page.reload();
    await expect(page.locator(".gitgraph")).toBeVisible();
    await expect(dot(page)).toHaveCount(0);
  });

  test("dans le Setup, l'emplacement brille, puis la puce quand on l'ouvre ; un achat n'allume rien", async ({ page }) => {
    await seed(page, { "progress:v1": rich(40000), "setup-seen:v1": [], "daily-seen:v1": today() });
    await page.goto("./#/setup");
    const socket = page.locator(".su-mobo").getByRole("button", { name: /^Curseur :/ });
    await expect(socket).toHaveClass(/su-new/);
    await socket.click();
    await expect(socket).not.toHaveClass(/su-new/);
    const chip = page.locator(".su-tray .su-new").first();
    await expect(chip).toBeVisible();
    await chip.click();
    await page.locator(".su-buy").hover();
    await page.mouse.down();
    await expect(page.locator(".su-info .su-on")).toHaveText("✓ branchée");
    await page.mouse.up();
    await tab(page, "Branches").click();
    await expect(page.locator(".gitgraph")).toBeVisible();
    await expect(dot(page)).toHaveCount(0);
    await tab(page, "Setup").click();
    await expect(page.locator(".su-mobo")).toBeVisible();
    await expect(fresh(page)).toHaveCount(0);
  });

  test("animations réduites : le point et le contour restent, sans mouvement", async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await seed(page, { "progress:v1": rich(40000), "setup-seen:v1": [], "notions-home:v1": 0, "notions:v1": { git: ["COMMIT"] } });
    await page.goto("./#/");
    await expect(dot(page)).toHaveCount(1);
    expect(await bar(page).evaluate((el) => el.getAnimations({ subtree: true }).length)).toBe(0);
    await tab(page, "Setup").click();
    await expect(fresh(page).first()).toBeVisible();
    expect(await fresh(page).first().evaluate((el) => el.getAnimations({ subtree: true }).length)).toBe(0);
  });

  test("des notions gagnées : l'icône Notions saute une fois", async ({ page }) => {
    await page.addInitScript(() => {
      const run = Element.prototype.animate;
      Element.prototype.animate = function (...a) {
        if (this.closest(".tabbar a[href='#/notions']")) document.documentElement.dataset.hop = String(Number(document.documentElement.dataset.hop ?? 0) + 1);
        return run.apply(this, a);
      };
    });
    await seed(page, { "notions-home:v1": 0, "notions:v1": { git: ["COMMIT", "BRANCH"] } });
    await page.goto("./#/");
    await expect(page.locator("html")).toHaveAttribute("data-hop", "1");
    await page.reload();
    await expect(page.locator(".gitgraph")).toBeVisible();
    await expect(page.locator("html")).not.toHaveAttribute("data-hop");
  });

  test("Bureau 98 : les onglets se lisent sur le gris clair", async ({ page }) => {
    await seed(page, { "setup:v1": { owned: { "decor-os98": 1 }, plugged: { decor: { v: "os98", at: 1 } } } });
    await page.goto("./#/");
    await expect(page.locator("html")).toHaveAttribute("data-uni", "os98");
    await expect(tab(page, "Notions")).toHaveCSS("color", "rgb(0, 0, 0)");
  });
}
