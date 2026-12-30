import { expect, test, type Page } from "@playwright/test";
import { allGrids, levelIds, loadGridK } from "./helpers";

// #692 Carte de l'accueil : un point par grille, HEAD sur la prochaine à jouer. Mêmes règles sur ordinateur et téléphone.
type Kept = { best: number; stars: number; plays: number; won?: number };
type P = Record<string, Kept>;
interface Seed {
  progress?: P;
  /** Progression montrée au dernier accueil. */
  seen?: P;
  head?: string;
  reduced?: boolean;
  /** Autres clés, sans le préfixe. */
  keys?: Record<string, unknown>;
}

export const done = (ids: string[], stars = 2, won?: number): P => Object.fromEntries(ids.map((id) => [id, { best: 900, stars, plays: 1, ...(won ? { won } : {}) }]));

export const seedMap = (page: Page, o: Seed) =>
  page.addInitScript((o) => {
    if (sessionStorage.getItem("seeded")) return;
    sessionStorage.setItem("seeded", "1");
    sessionStorage.setItem("merge-conflict:intro-seen", "1");
    const set = (k: string, v: unknown) => localStorage.setItem(`merge-conflict:${k}`, typeof v === "string" ? v : JSON.stringify(v));
    set("progress:v1", o.progress ?? {});
    if (o.seen) set("home-seen:v1", o.seen);
    if (o.head) set("head:v1", o.head);
    set("settings:v1", { vibrations: false, reducedMotion: Boolean(o.reduced) });
    for (const [k, v] of Object.entries(o.keys ?? {})) set(k, v);
  }, o);

export const lv = (page: Page, level: number, theme = "git") => page.locator(`.gg-lv[data-theme="${theme}"][data-level="${level}"]`);
const dot = (page: Page, key: string) => page.locator(`.gg-dot[data-key="${key}"]`);
const L1 = levelIds("git", 1);
const title = (k: number, l = 1) => loadGridK("git", l, k).title;

export function carte() {
  test("nouveau joueur : un rail par niveau, HEAD sur la grille 1, un appui la lance", async ({ page }) => {
    await seedMap(page, {});
    await page.goto("./#/");
    await expect(page.locator(".gg-lv[data-level]")).toHaveCount(allGrids().length);
    await expect(page.locator(".gg-dot.done, .gg-merge, .gg-pill.mrg")).toHaveCount(0);
    await expect(page.locator(".gg-dot.head")).toHaveCount(1);
    await expect(lv(page, 1).locator(".gg-cap")).toHaveText("Niveau 1plus que 5 grilles");
    const card = lv(page, 1).locator(".gg-card");
    await expect(card).toContainText(title(1));
    await expect(card).toContainText(/\+\d+ notions/);
    await expect(card.getByRole("link")).toHaveText("HEAD · Jouer ▸");
    await expect(card).toContainText("Grade Stagiaire");
    const head = dot(page, "git:1:1");
    await expect(head).toHaveAccessibleName(`Grille 1, ${title(1)}, à jouer`);
    await head.click();
    await expect(page).toHaveURL(/#\/git\/1$/);
    await expect(page.locator(".grid")).toBeVisible();
  });

  test("une autre grille montre d'abord sa carte, un second appui la lance", async ({ page }) => {
    await seedMap(page, { progress: { ...done([L1[0]], 2, 5), ...done([L1[1]], 3, 7) } });
    await page.goto("./#/");
    await expect(dot(page, "git:1:3")).toHaveClass(/head/);
    const card = lv(page, 1).locator(".gg-card");
    await dot(page, "git:1:1").click();
    await expect(page).toHaveURL(/#\/$/);
    await expect(card).toContainText(title(1));
    await expect(card).toContainText("à gagner : 3 erreurs max");
    await expect(card.getByRole("link")).toHaveText("Rejouer");
    await dot(page, "git:1:2").click();
    await expect(card).toContainText("record 900");
    await expect(dot(page, "git:1:1")).not.toHaveAttribute("aria-current", "true");
    await dot(page, "git:1:4").click();
    await expect(card.getByRole("link")).toHaveText("Jouer");
    await dot(page, "git:1:4").click();
    await expect(page).toHaveURL(/#\/git\/1\/4$/);
  });

  test("les checks disent lesquels sont gagnés ; ancienne sauvegarde : le nombre seulement", async ({ page }) => {
    await seedMap(page, { progress: { ...done([L1[0]], 2, 5), ...done([L1[1]], 2), ...done([L1[2]], 1, 1) } });
    await page.goto("./#/");
    const on = (k: number) => dot(page, `git:1:${k}`).locator(".mck").evaluateAll((els) => els.map((e) => e.classList.contains("on")));
    expect(await on(1)).toEqual([true, false, true]);
    expect(await on(2)).toEqual([true, true, false]);
    expect(await on(3)).toEqual([true, false, false]);
    await expect(dot(page, "git:1:1")).toHaveAccessibleName(`Grille 1, ${title(1)}, 2 checks sur 3`);
    await expect(dot(page, "git:1:1")).toHaveAccessibleDescription("Grille finie : gagné, 3 erreurs max : à gagner, Merge anticipé : gagné");
    await dot(page, "git:1:2").click();
    await expect(lv(page, 1).locator(".gg-card")).toContainText("à gagner : 1 check");
    await dot(page, "git:1:3").click();
    await expect(lv(page, 1).locator(".gg-card")).toContainText("à gagner : 3 erreurs max + merge anticipé");
  });

  test("niveau verrouillé : le toucher dit combien de grilles il manque, sans rien lancer", async ({ page }) => {
    await seedMap(page, { progress: done(L1.slice(0, 2)) });
    await page.goto("./#/");
    await expect(dot(page, "git:2:1")).toHaveAccessibleName("Grille 1, verrouillée");
    await dot(page, "git:2:1").click();
    await expect(page.locator(".gg-toast")).toHaveText("Encore 3 grilles au niveau 1");
    await expect(page).toHaveURL(/#\/$/);
    await expect(page.locator(".gg-toast")).toHaveCount(0);
  });

  test("branche de HEAD pliée : sa carte reste, et lance la grille", async ({ page }) => {
    await seedMap(page, { progress: done(L1.slice(0, 2)) });
    await page.goto("./#/");
    const b = page.locator('.gg-bhead[data-head="git"] button');
    await expect(b).toContainText("2/15");
    await b.click();
    await expect(b).toHaveAttribute("aria-expanded", "false");
    await expect(page.locator('.gg-lv[data-theme="git"]')).toHaveCount(0);
    const card = page.locator(".gg-card.flat");
    await expect(card).toContainText(title(3));
    await card.getByRole("link").click();
    await expect(page).toHaveURL(/#\/git\/1\/3$/);
  });

  test("grille en pause : HEAD y reste et propose de la reprendre", async ({ page }) => {
    await seedMap(page, { progress: done([L1[0]]), head: L1[3] });
    await page.goto("./#/");
    await expect(dot(page, "git:1:4")).toHaveClass(/head/);
    await expect(page.locator(".gg-dot.head")).toHaveCount(1);
  });

  test("grille gagnée : son point se remplit, HEAD passe à la suivante, la barre monte jusqu'à sa valeur", async ({ page }) => {
    const won = levelIds("git", 1)[1];
    const g = loadGridK("git", 1, 2);
    const words = [...new Set([...g.words.map((w) => w.answer), g.mystery.answer])];
    await seedMap(page, {
      progress: { ...done([L1[0]]), ...done([won], 2, 3) },
      seen: done([L1[0]]),
      head: won,
      keys: { "notions:v1": { git: words }, "notions-read:v1": { git: words }, "notions-home:v1": "5", "grade-seen:v2": "0", "exams:v1": {} },
    });
    await page.goto("./#/");
    await expect(dot(page, "git:1:3")).toHaveClass(/head/);
    await expect(dot(page, "git:1:2")).toHaveClass(/done/);
    await expect(dot(page, "git:1:3")).not.toHaveClass(/wait/);
    await expect(page.locator("[data-head-announce]")).toHaveText(`Prochaine grille : ${title(3)}`);
    await expect(dot(page, "git:1:2").locator(".mck.on")).toHaveCount(2);
    const bar = page.locator(".gg-exam [role=progressbar]");
    const now = await bar.getAttribute("aria-valuenow");
    await expect(page.locator(".gg-exam > span").last()).toHaveText(`${now}/${await bar.getAttribute("aria-valuemax")}`);
    await expect(page.locator(".gg-fly")).toHaveCount(0);
  });

  test("grille rejouée : le check manquant arrive, HEAD ne bouge pas", async ({ page }) => {
    await seedMap(page, { progress: { ...done([L1[0]], 3, 7), ...done([L1[1]]) }, seen: { ...done([L1[0]], 2, 5), ...done([L1[1]]) } });
    await page.goto("./#/");
    await expect(dot(page, "git:1:1")).toHaveClass(/full/);
    await expect(dot(page, "git:1:1").locator(".mck.on")).toHaveCount(3);
    await expect(dot(page, "git:1:3")).toHaveClass(/head/);
    await expect(page.locator("[data-head-announce]")).toHaveText("");
  });

  test("niveau fini : pastille merged, le niveau suivant s'ouvre avec HEAD", async ({ page }) => {
    await seedMap(page, { progress: done(L1), seen: done(L1.slice(0, 4)), head: L1[4] });
    await page.goto("./#/");
    await expect(lv(page, 1).locator(".gg-pill.mrg")).toBeVisible();
    await expect(lv(page, 2)).not.toHaveClass(/shut|locked/);
    await expect(dot(page, "git:2:1")).toHaveClass(/head/);
    await expect(dot(page, "git:2:1")).toBeInViewport();
  });

  test("branche finie : elle est mergée dans main, HEAD va dans une autre branche", async ({ page }) => {
    await seedMap(page, { progress: done([1, 2, 3].flatMap((l) => levelIds("git", l))), head: levelIds("git", 3)[4] });
    await page.goto("./#/");
    await expect(page.locator(".gg-merge")).toHaveText("✓ mergée dans main");
    await expect(page.locator('.gg-bhead[data-head="git"]')).toContainText("✓ merged");
    await expect(page.locator(".gg-dot.head")).toHaveCount(1);
    await expect(page.locator(".gg-dot.head")).not.toHaveAttribute("data-key", /^git:/);
  });

  test("tout est fini : HEAD sur la dernière grille jouée, à rejouer", async ({ page }) => {
    const last = levelIds("poo", 2)[1];
    await page.goto("./#/profil");
    const all = [...new Set(allGrids().flatMap((g) => levelIds(g.theme, g.level)))];
    await seedMap(page, { progress: done(all, 3), head: last });
    await page.goto("./");
    await expect(dot(page, "poo:2:2")).toHaveClass(/head/);
    await expect(lv(page, 2, "poo").locator(".gg-card").getByRole("link")).toHaveText("Rejouer");
  });

  test("animations réduites : l'état final est là tout de suite", async ({ page }) => {
    await seedMap(page, { progress: done(L1), seen: done(L1.slice(0, 4)), head: L1[4], reduced: true });
    await page.goto("./#/");
    await expect(dot(page, "git:2:1")).toHaveClass(/head/);
    await expect(page.locator(".gitgraph")).not.toHaveClass(/gg-won/);
    await expect(page.locator(".wait, .shut, .gg-fly, .gg-spark")).toHaveCount(0);
    expect(await page.locator(".gitgraph").evaluate((el) => el.getAnimations({ subtree: true }).length)).toBe(0);
  });
}
