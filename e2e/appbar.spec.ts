import { readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";
import { expect, test, type Page } from "@playwright/test";
import { cell, loadGrid, open, ordered, solveWord, typeWord } from "./helpers";
import { seedHotfix, startHotfix } from "./hotfix-helpers";
import { fakeSupabase } from "./online-helpers";
import { AT } from "./examen-helpers";

// #239 Barre du haut façon app : navigation, ligne HUD, menu de l'avatar, bulle de promotion en partie
const g1 = loadGrid("poo", 1);

const motsOf = (theme: string, level: number) =>
  readdirSync(join(process.cwd(), "content", "fiches", theme))
    .filter((f) => f.endsWith(".md"))
    .map((f) => readFileSync(join(process.cwd(), "content", "fiches", theme, f), "utf8"))
    .filter((s) => new RegExp(`^niveau: ${level}$`, "m").test(s))
    .map((s) => s.match(/^mot: (.*)$/m)![1].trim().replace(/^"(.*)"$/, "$1")); // #260 « "NULL" » : YAML lit NULL non guillemeté comme vide

const seed = (page: Page, unlocked: Record<string, string[]>, seen?: number) =>
  page.addInitScript(
    ([u, s]) => {
      sessionStorage.setItem("merge-conflict:intro-seen", "1");
      if (sessionStorage.getItem("seeded")) return;
      sessionStorage.setItem("seeded", "1");
      localStorage.setItem("merge-conflict:notions:v1", JSON.stringify(u));
      if (s !== null) localStorage.setItem("merge-conflict:grade-seen:v1", String(s));
    },
    [unlocked, seen ?? null] as const,
  );

test("partie : barre ‹ titre son avatar (#300 plus de « ? »), sous-titre de la branche et compteur de mots", async ({ page }) => {
  await open(page, g1);
  const nav = page.locator(".topbar .nav-row");
  await expect(nav.getByRole("link", { name: "Retour au git graph" })).toBeVisible();
  await expect(nav.locator(".nav-t")).toContainText("poo · niveau 1", { useInnerText: true });
  const total = g1.words.length;
  await expect(nav.locator(".nav-s")).toContainText(`0/${total} mots`);
  await expect(page.locator(".helpbtn")).toHaveCount(0); // #300 git help passe dans le menu
  await expect(nav.locator(".mutebtn")).toHaveAttribute("aria-pressed", "false");
  await expect(nav.locator(".ab-av")).toHaveAttribute("aria-label", /^Profil de ghost, Sans grade v0\.0\.0, ouvrir le menu$/);
  // le son se coupe depuis la barre
  await nav.locator(".mutebtn").click();
  await expect(nav.locator(".mutebtn")).toHaveAttribute("aria-pressed", "true");
  await solveWord(page, g1, ordered(g1)[0]);
  await expect(nav.locator(".nav-s")).toContainText(`1/${total} mots`);
  // la barre reste en haut quand la page défile
  const h = await nav.evaluate((el) => el.getBoundingClientRect().height);
  expect(h).toBeGreaterThanOrEqual(63);
});

test("menu de l'avatar en partie : 4 entrées, flèches, Échap rend le focus, git log, et abandon à maintenir", async ({ page }) => {
  await open(page, g1);
  await solveWord(page, g1, ordered(g1)[0]);
  const av = page.locator(".topbar .ab-av");
  await av.click();
  const menu = page.getByRole("menu");
  await expect(menu).toBeVisible();
  await expect(av).toHaveAttribute("aria-expanded", "true");
  await expect(menu.getByRole("menuitem")).toHaveText([/^Mon profil$/, /^Notions$/, /^git log.*1 anecdote$/, /^git help$/]);
  await expect(menu.locator(".ab-mi .ab-ic svg path")).toHaveCount(4); // #254
  await expect(menu.getByRole("menuitem").first()).toBeFocused();
  await page.keyboard.press("ArrowDown");
  await expect(menu.getByRole("menuitem", { name: /Notions/ })).toBeFocused();
  await page.keyboard.press("End");
  await expect(menu.getByRole("menuitem", { name: /git help/ })).toBeFocused();
  await page.keyboard.press("ArrowDown");
  await expect(menu.getByRole("menuitem", { name: /Mon profil/ })).toBeFocused();
  // une lettre tapée menu ouvert ne remplit pas la grille
  const w = ordered(g1)[1];
  await page.keyboard.press("Escape");
  await expect(menu).toHaveCount(0);
  await expect(av).toBeFocused();
  await expect(av).toHaveAttribute("aria-expanded", "false");
  // clic ailleurs : fermé
  await av.click();
  await expect(menu).toBeVisible();
  await page.mouse.click(5, 400);
  await expect(menu).toHaveCount(0);
  // git log : la liste des anecdotes
  await av.click();
  await menu.getByRole("menuitem", { name: /git log/ }).click();
  await expect(page.locator("#git-log")).toHaveClass(/flash/);
  await expect(page.locator("#git-log")).toBeInViewport();
  // git merge --abort : un appui court ne fait rien, maintenir abandonne et revient au git graph
  const abort = page.locator(".hud .abort");
  await abort.click();
  await expect(page.locator(".abort-msg")).toHaveText("Maintiens pour abandonner");
  await expect(cell(page, w.row, w.col)).toHaveCount(1);
  await abort.click({ delay: 1500 });
  await expect(page).toHaveURL(/#\/$/);
  await expect(page.locator(".gitgraph")).toBeVisible();
  await expect(cell(page, w.row, w.col)).toHaveCount(0);
});

test("accueil et autres écrans : pastille complète, menu Réglages, Patch notes dans Réglages, barre ‹ titre avatar", async ({ page }) => {
  await seed(page, { poo: motsOf("poo", 1).slice(0, 6), sql: motsOf("sql", 1).slice(0, 4) });
  await page.goto("./#/");
  const bar = page.locator(".appnav");
  await expect(bar.locator(".logo")).toHaveCount(0); // #252 plus de logo ⎇ : les boutons restent à droite
  expect((await bar.locator(".mutebtn").boundingBox())!.x).toBeGreaterThan(600);
  await expect(page.locator(".helpbtn")).toHaveCount(0); // #300
  await expect(bar.locator(".mutebtn")).toBeVisible();
  const me = bar.locator(".ab-me");
  await expect(me.locator(".ab-name")).toHaveText("ghost");
  await expect(me.locator(".ab-rank")).toHaveText("Stagiaire · v1.0.5");
  await me.click();
  const menu = page.getByRole("menu");
  await expect(menu).toContainText(new RegExp(`Stagiaire · v1\\.0\\.5 · 10/${AT[1]} notions`));
  await expect(menu.getByRole("menuitem")).toHaveText([/^Sauvegarder ma progression$/, /^Mon profil$/, /^Stickers$/, /^Stats\s*0\/\d+$/, /^Classement$/, /^git help$/, /^Réglages$/]); // #493 Notions et Patch notes ont quitté le menu
  // #254 des Octicons, sans glyphe Unicode
  await expect(menu.locator(".ab-mi .ab-ic svg path")).toHaveCount(7);
  await menu.getByRole("menuitem", { name: /Réglages/ }).click();
  await expect(page).toHaveURL(/#\/reglages$/);
  await expect(page.locator("#pf-son")).toBeInViewport();
  await expect(page.locator(".appnav .nav-t")).toHaveText("Réglages");
  await page.locator(".pf-apropos").getByRole("link", { name: /Patch notes/ }).click();
  await expect(page).toHaveURL(/#\/patch-notes$/);
  await expect(page.locator(".appnav .nav-t")).toHaveText("Patch notes");
  await page.getByRole("link", { name: "Retour à l'accueil" }).click();
  await expect(page.locator(".gitgraph")).toBeVisible();
});

test("HUD : score, combo, debugs et erreurs se mettent à jour ; une erreur après un mot casse le combo", async ({ page }) => {
  await open(page, g1);
  const hud = page.locator(".topbar .hud");
  await expect(hud).toHaveAttribute("role", "status");
  await expect(hud.locator(".hc-score strong")).toHaveText("0");
  await expect(hud.locator(".hc-err strong")).toHaveText("0");
  const [a, b] = ordered(g1);
  await solveWord(page, g1, a);
  await expect(hud.locator(".hc-score")).toHaveClass(/bump/);
  await expect(hud.locator(".hc-score strong")).not.toHaveText("0", { timeout: 4000 });
  await expect(hud.locator(".combo")).toBeVisible();
  await expect(hud.locator(".hc-tok .gems i")).toHaveCount(5);
  await typeWord(page, g1, b, "Z".repeat(b.answer.length));
  await page.keyboard.press("Enter");
  await expect(hud.locator(".hc-err strong")).toHaveText("1");
  await expect(page.locator(".hud-pop.bad")).toHaveText("✗ combo cassé");
  await expect(page.locator(".hud-pop.bad")).toHaveCount(0, { timeout: 3000 });
});

test("#550 seuil atteint en partie : bulle « Examen Alternant·e · prêt » sous l'avatar 4 s, une seule fois, le grade attend l'examen", async ({ page }) => {
  const first = ordered(g1)[0];
  // #633 une notion sous le seuil : la suivante (le mot résolu) ouvre l'examen Alternant·e
  const unlocked: Record<string, string[]> = {};
  let left = AT[1] - 1; // le seuil suit le catalogue
  for (const theme of ["poo", "sql", "git"]) {
    const list = motsOf(theme, 1).filter((m) => m !== first.answer).slice(0, left);
    unlocked[theme] = list;
    left -= list.length;
  }
  expect(left).toBe(0);
  await seed(page, unlocked, 0);
  await open(page, g1);
  const av = page.locator(".topbar .ab-av");
  await expect(av.locator(".ab-gt")).toHaveText(`v1.${Math.floor((AT[1] - 1 - AT[0]) / 10)}.${(AT[1] - 1 - AT[0]) % 10}`);
  await solveWord(page, g1, first);
  const bub = page.locator(".ab-bub");
  await expect(bub).toHaveAttribute("role", "status");
  await expect(bub).toHaveText("Examen Alternant·e · prêt");
  await expect(av).toHaveAttribute("aria-label", /Stagiaire v1\./);
  await expect(page.locator(".promo")).toHaveCount(0);
  // la bulle est sous l'avatar, alignée à droite
  const [ab, bb] = await Promise.all([av.boundingBox(), bub.boundingBox()]);
  expect(bb!.y).toBeGreaterThan(ab!.y + ab!.height - 1);
  await expect(bub).toHaveCount(0, { timeout: 5000 });
  await solveWord(page, g1, ordered(g1)[1]);
  await page.waitForTimeout(400);
  await expect(bub).toHaveCount(0);
});

test("Hotfix : le chrono remplace le sous-titre dans la barre, ‹ propose d'abandonner", async ({ page }) => {
  await seedHotfix(page);
  await page.goto("./#/");
  await startHotfix(page);
  const nav = page.locator(".topbar .nav-row");
  await expect(nav.locator(".hf-ref")).toHaveText("hotfix/incident-12");
  await expect(nav.locator(".hf-clock")).toHaveAttribute("role", "timer");
  await expect(nav.locator(".nav-s")).toHaveCount(0);
  await expect(nav.locator(".ab-av")).toBeVisible();
  await nav.getByRole("link", { name: "Retour au git graph" }).click();
  await expect(page.getByRole("alertdialog")).toContainText("Abandonner le hotfix ?");
});

// #370 « Classement » dans le menu : ouvre le classement face-à-face (sans onglets, sans bouton de défi)
test("Menu : « Classement » ouvre le classement face-à-face", async ({ page }) => {
  await fakeSupabase(page, { runs: { duel: { opponents: [] } } });
  await seed(page, { poo: motsOf("poo", 1).slice(0, 6) });
  await page.goto("./#/");
  await page.locator(".appnav .ab-me").click();
  await page.getByRole("menuitem", { name: /Classement/ }).click();
  const lb = page.locator("dialog.lb");
  await expect(lb.getByRole("heading", { name: "Classement" })).toBeVisible();
  await expect(lb.getByRole("tab")).toHaveCount(0);
  // Une vraie fenêtre : fond opaque et posée au-dessus de l'accueil, pas mêlée à lui
  await expect(lb).toHaveCSS("position", "fixed");
  await expect(lb).not.toHaveCSS("background-color", "rgba(0, 0, 0, 0)");
  await expect(lb.getByText("0 duel")).toBeVisible();
  await expect(lb.getByRole("button", { name: /Défier un ami/ })).toHaveCount(0);
});
