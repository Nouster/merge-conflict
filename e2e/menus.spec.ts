import { expect, test, type Page } from "@playwright/test";
import { readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";
import { allGrids, levelIds } from "./helpers";

const pooMots = () =>
  readdirSync(join(process.cwd(), "content", "fiches", "poo"))
    .filter((f) => f.endsWith(".md"))
    .map((f) => readFileSync(join(process.cwd(), "content", "fiches", "poo", f), "utf8").match(/^mot: (.*)$/m)![1].trim().replace(/^"(.*)"$/, "$1"));

// #300 Menus : profil, stickers, stats et réglages en écrans séparés, depuis le menu de l'avatar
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
    ["Stickers", /#\/stickers$/, "Stickers", "#pf-badges"],
    [/^Stats/, /#\/stats$/, "Stats", "#pf-stats"],
    ["Réglages", /#\/reglages$/, "Réglages", "#pf-danger"],
  ] as const) {
    await menuItem(page, name);
    await expect(page).toHaveURL(url);
    await expect(page.locator(".appnav .nav-t")).toHaveText(title);
    await expect(page.locator(sel)).toBeVisible();
    await expect(page.locator(".helpbtn")).toHaveCount(0);
    await page.getByRole("link", { name: "Retour à l'accueil" }).click();
    await expect(page.locator(".gitgraph")).toBeVisible();
  }
  // le profil ne porte plus les réglages, ni les stats, ni les stickers
  await page.goto("./#/profil");
  await expect(page.locator("#pf-career")).toBeVisible();
  await expect(page.locator("#pf-log")).toBeVisible();
  await expect(page.locator("#pf-stats, #pf-badges, #pf-son, #pf-core")).toHaveCount(0);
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

test("un sticker gagné depuis la dernière visite : point sur l'avatar, « +1 » dans le menu, il se décolle à l'ouverture", async ({ page }) => {
  await seed(page, { "merge-conflict:progress:v1": done(levelIds("poo", 1)), "merge-conflict:badges-seen:v1": [] });
  await page.goto("./#/");
  const me = page.locator(".appnav .ab-me");
  await expect(me.locator(".ab-dot")).toBeVisible();
  await expect(me).toHaveAttribute("aria-label", /nouveau sticker/);
  await me.click();
  await expect(page.getByRole("menuitem", { name: /Stickers/ }).locator(".ab-new")).toHaveText("+1");
  await page.getByRole("menuitem", { name: /Stickers/ }).click();
  await expect(page.getByRole("img", { name: "Contributeur·rice · feature/poo", exact: true })).toHaveClass(/nw/);
  await page.locator(".appnav .ab-av").click();
  await expect(page.locator(".ab-new")).toHaveCount(0);
  await expect(page.locator(".appnav .ab-av .ab-dot")).toBeHidden();
});

test("Stats : les compteurs défilent depuis la dernière visite, puis restent ; case réservée en pointillé", async ({ page }) => {
  const n = allGrids().length;
  await seed(page, { "merge-conflict:progress:v1": done(allGrids().slice(0, 2).map((g) => g.id)), "merge-conflict:seen-values:v1": { grids: 0, stars: 0, notions: 0 } });
  await page.goto("./#/");
  await page.locator(".appnav .ab-me").click();
  await expect(page.getByRole("menuitem", { name: /Stats/ })).toContainText(`2/${n}`);
  await page.getByRole("menuitem", { name: /Stats/ }).click();
  const grids = page.locator(".pf-tile.t-grids strong");
  await expect(grids.locator(".roll")).toBeVisible();
  await expect(grids).toHaveAttribute("aria-label", `2/${n}`);
  await expect(grids).toHaveText(`2/${n}`);
  await expect(page.locator(".pf-tile.t-stars strong")).toHaveText(`4/${n * 3}`);
  await expect(page.locator(".pf-tile.t-soon")).toContainText("série de la grille du jour");
  await page.reload();
  await expect(grids.locator(".roll")).toHaveCount(0);
  await expect(grids).toHaveText(`2/${n}`);
});

test("animations réduites : valeurs finales tout de suite, sans défilement ni pastille qui saute", async ({ page }) => {
  await seed(page, {
    "merge-conflict:progress:v1": done(levelIds("poo", 1)),
    "merge-conflict:seen-values:v1": { grids: 0, stars: 0, notions: 0, grade: 0 },
    "merge-conflict:badges-seen:v1": [],
    "merge-conflict:settings:v1": { reducedMotion: true },
  });
  await page.goto("./#/stats");
  await expect(page.locator(".pf-tile .roll")).toHaveCount(0);
  await page.locator(".appnav .ab-av").click();
  const pop = page.locator(".ab-new");
  await expect(pop).toHaveText("+1");
  expect(await pop.evaluate((el) => getComputedStyle(el).animationName)).toBe("none");
});

test("Profil : la jauge de grade part de la valeur vue à la dernière visite", async ({ page }) => {
  await seed(page, { "merge-conflict:notions:v1": { poo: pooMots().slice(0, 3) }, "merge-conflict:seen-values:v1": { grade: 0 } });
  await page.goto("./#/profil");
  const bar = page.locator(".career-step.cur .career-gauge i");
  await expect.poll(() => bar.evaluate((el) => parseFloat((el as HTMLElement).style.width))).toBeGreaterThan(0);
  const seen = await page.evaluate(() => JSON.parse(localStorage.getItem("merge-conflict:seen-values:v1")!));
  expect(seen.grade).toBeGreaterThan(0);
});
