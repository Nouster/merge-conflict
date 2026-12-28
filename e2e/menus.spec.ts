import { expect, test, type Page } from "@playwright/test";
import { readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";
import { everyGrid, levelIds } from "./helpers";

const pooMots = () =>
  readdirSync(join(process.cwd(), "content", "fiches", "poo"))
    .filter((f) => f.endsWith(".md"))
    .map((f) => readFileSync(join(process.cwd(), "content", "fiches", "poo", f), "utf8").match(/^mot: (.*)$/m)![1].trim().replace(/^"(.*)"$/, "$1"));

// #300 Menus : profil, stats et réglages en écrans séparés, depuis le menu de l'avatar
const done = (ids: string[]) => Object.fromEntries(ids.map((id) => [id, { best: 500, stars: 2, plays: 1 }]));

const seed = (page: Page, store: Record<string, unknown>) =>
  page.addInitScript((s) => {
    sessionStorage.setItem("merge-conflict:intro-seen", "1");
    if (localStorage.getItem("e2e-seeded")) return;
    localStorage.setItem("e2e-seeded", "1");
    for (const [k, v] of Object.entries(s)) localStorage.setItem(k, JSON.stringify(v));
  }, store);

const menuItem = async (page: Page, name: string | RegExp) => {
  await page.locator(".appnav .ab-me, .appnav .ab-av").first().click();
  await page.getByRole("menuitem", { name }).click();
};

test("chaque entrée du menu mène à son écran, ‹ revient à l'accueil, plus de « ? » dans la barre", async ({ page }) => {
  await seed(page, {});
  await page.goto("./#/");
  await expect(page.locator(".helpbtn")).toHaveCount(0);
  for (const [name, url, title, sel] of [
    ["Mon profil", /#\/profil$/, "Profil", "#pf-user"],
    [/^Stats/, /#\/stats$/, "Stats", "#pf-stats"],
    ["Réglages", /#\/reglages$/, "Réglages", "#pf-danger"],
  ] as const) {
    await menuItem(page, name);
    await expect(page).toHaveURL(url);
    await expect(page.locator(".appnav .nav-t")).toHaveText(title);
    await expect(page.locator(sel)).toBeVisible();
    await expect(page.locator(".helpbtn")).toHaveCount(0);
    await page.getByRole("link", { name: "Retour aux branches" }).click();
    await expect(page.locator(".gitgraph")).toBeVisible();
  }
  // le profil ne porte plus les réglages, ni les stats
  await page.goto("./#/profil");
  await expect(page.locator("#pf-career")).toBeVisible();
  await expect(page.locator("#pf-log")).toHaveCount(0);
  await expect(page.locator("#pf-stats, #pf-son, #pf-core")).toHaveCount(0);
  await expect(page.getByText("Le bouton 🔊 en haut coupe tout")).toHaveCount(0);
});

test("Réglages : sept sections, [danger] la dernière, interrupteurs role=switch gardés après rechargement", async ({ page }) => {
  await seed(page, {});
  await page.goto("./#/reglages");
  await expect(page.locator(".pf-sec")).toHaveText(["[son]", "[confort]", "[aide]", "[notifications]", "[données en ligne]", "[à propos]", "[danger]"]);
  await expect(page.getByRole("switch")).toHaveCount(6);
  await page.getByRole("switch", { name: "Ambiance" }).click();
  await page.getByRole("switch", { name: "Vibrations" }).click();
  await page.reload();
  await expect(page.getByRole("switch", { name: "Ambiance" })).toHaveAttribute("aria-checked", "false");
  await expect(page.getByRole("switch", { name: "Vibrations" })).toHaveAttribute("aria-checked", "false");
});

test("#694 plus de stickers : absents du menu, sans point sur l'avatar, et l'ancien lien ramène à l'accueil", async ({ page }) => {
  await seed(page, { "merge-conflict:progress:v1": done(levelIds("poo", 1)), "merge-conflict:badges-seen:v1": [] });
  await page.goto("./#/stickers");
  await expect(page.locator(".gitgraph")).toBeVisible();
  const me = page.locator(".appnav .ab-me");
  await expect(me).not.toHaveAttribute("aria-label", /sticker/);
  await me.click();
  await expect(page.getByRole("menuitem", { name: "Mon profil" })).toBeVisible();
  await expect(page.getByRole("menuitem", { name: /Stickers/ })).toHaveCount(0);
});

test("Stats : une seule carte ; le menu et la carte comptent toutes les grilles", async ({ page }) => {
  const n = everyGrid().length;
  await seed(page, { "merge-conflict:progress:v1": done(["poo-1", "poo-1-2"]) }); // deux grilles du même niveau
  await page.goto("./#/");
  await page.locator(".appnav .ab-me").click();
  await expect(page.getByRole("menuitem", { name: /Stats/ })).toContainText(`2/${n}`);
  await page.getByRole("menuitem", { name: /Stats/ }).click();
  await expect(page.locator("main .pf-card")).toHaveCount(1);
  await expect(page.locator("#pf-stats")).toHaveText("git shortlog --stats");
  await expect(page.locator(".st-count")).toHaveText(`2/${n} grilles · 4/${n * 3} checks`);
});

test("animations réduites : valeurs finales tout de suite, sans défilement", async ({ page }) => {
  await seed(page, {
    "merge-conflict:progress:v1": done(levelIds("poo", 1)),
    "merge-conflict:seen-values:v1": { grids: 0, stars: 0, notions: 0, grade: 0 },
    "merge-conflict:settings:v1": { reducedMotion: true },
  });
  await page.goto("./#/stats");
  await page.locator(".st-count").waitFor();
  expect(await page.locator(".st-count").textContent()).toContain(`5/${everyGrid().length} grilles`);
});
