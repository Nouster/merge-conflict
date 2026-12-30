import { expect, test, type Page } from "@playwright/test";
import { finishGrid, playDuel } from "./duels-helpers";
import { everyGrid, openThemes } from "./helpers";
import { grid, playToEnd } from "./classement-helpers";

// #491 Les points dans Stats : les mêmes parcours sur ordinateur et sur téléphone
const P = "merge-conflict:";
const rec = (best: number, stars = 3) => ({ best, stars, plays: 1 });
const all = everyGrid();
const digits = (s: string) => Number(s.replace(/\D/g, ""));
const total = (page: Page) => page.locator(".st-num");
const branch = (page: Page, id: string) => page.locator(`.st-item[data-theme="${id}"]`);
const history = (page: Page) => page.getByRole("tab", { name: "Historique" }).click();
const lines = (page: Page) => page.locator(".st-hist .st-row");
const fits = async (page: Page) => expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(0);

/** Écrit la sauvegarde une seule fois : un rechargement garde ce que le jeu a écrit depuis. */
const seed = (page: Page, entries: Record<string, unknown>) =>
  page.addInitScript(
    ([p, e]) => {
      sessionStorage.setItem("merge-conflict:intro-seen", "1");
      if (localStorage.getItem("test-seeded")) return;
      localStorage.setItem("test-seeded", "1");
      for (const [k, v] of Object.entries(e)) localStorage.setItem(p + k, JSON.stringify(v));
    },
    [P, entries] as const,
  );
const stored = (page: Page, key: string) => page.evaluate((k) => JSON.parse(localStorage.getItem(k) ?? "null"), P + key);

export function pointsInStats() {
  test("nouveau joueur : barre vide, toutes les branches à jouer, historique vide", async ({ page }) => {
    await seed(page, {});
    await page.goto("./#/stats");
    await expect(total(page)).toHaveText("0");
    await expect(page.locator(".st-plus")).toHaveCount(0);
    // l'ordre de l'accueil, dans la barre et dans la liste
    for (const s of [".st-seg", ".st-item"]) expect(await page.locator(s).evaluateAll((els) => els.map((e) => (e as HTMLElement).dataset.theme))).toEqual(openThemes());
    await expect(page.locator(".st-br.none")).toHaveCount(openThemes().length);
    await expect(branch(page, "git").locator(".st-pts")).toHaveText("à jouer");
    await history(page);
    await expect(page.locator(".st-empty")).toContainText("Chaque grille finie s'inscrit ici, avec ses points.");
    await page.locator(".st-empty").getByRole("link", { name: /Jouer/ }).click();
    await expect(page).toHaveURL(new RegExp(`#/${all[0].theme}/1$`));
  });

  test("joueur d'avant l'historique : ses records y sont une seule fois, sans rien annoncer de nouveau", async ({ page }) => {
    await seed(page, { "progress:v1": { "git-1": rec(3000), "poo-1": rec(2000, 1) } });
    await page.goto("./#/stats");
    await expect.poll(async () => digits(await total(page).innerText())).toBe(5000);
    await expect(page.locator(".st-plus")).toHaveCount(0);
    await history(page);
    await expect(lines(page)).toHaveCount(2);
    await expect(lines(page).first()).toContainText("Git · Niveau 1 · grille 1");
    await expect(lines(page).first()).toContainText("record déjà gagné");
    await page.reload();
    await history(page);
    await expect(lines(page)).toHaveCount(2);
  });

  test("plusieurs branches dépliées ; seule la pastille lance la grille", async ({ page }) => {
    await seed(page, { "progress:v1": { "git-1": rec(3000), "git-2-2": rec(4100, 2), "poo-1": rec(2000) } });
    await page.goto("./#/stats");
    const git = branch(page, "git"), sql = branch(page, "sql");
    await expect(git.locator(".st-sub-list")).toHaveJSProperty("inert", true); // repliée : hors de portée du clavier
    await git.getByRole("button").click();
    await sql.getByRole("button").click();
    await expect(git.getByRole("button")).toHaveAttribute("aria-expanded", "true");
    await expect(sql.getByRole("button")).toHaveAttribute("aria-expanded", "true");
    await expect(git.locator(".st-row")).toHaveCount(2);
    await expect(sql.getByRole("link", { name: "Jouer SQL, Niveau 1 · grille 1" })).toBeVisible();
    await expect(git.locator(".st-sub-list")).toHaveJSProperty("inert", false);
    await git.locator(".st-row").nth(1).locator("div").first().click();
    await expect(page).toHaveURL(/#\/stats$/);
    await sql.getByRole("button").click();
    await expect(sql.getByRole("button")).toHaveAttribute("aria-expanded", "false");
    await fits(page);
    await git.getByRole("link", { name: /Rejouer Git, Niveau 2 · grille 2/ }).click();
    await expect(page).toHaveURL(/#\/git\/2\/2$/);
    await expect(page.locator(".grid")).toBeVisible();
  });

  test("historique : 20 lignes à la fois, sans date, flèches du clavier entre les onglets", async ({ page }) => {
    const now = Date.UTC(2026, 11, 24);
    const log = Array.from({ length: 41 }, (_, i) => ({ id: `l${i}`, at: now - i * 86_400_000, grid: "git-1", pts: 100 + i, ...(i < 40 ? { from: 1000 } : {}) }));
    await seed(page, { "progress:v1": { "git-1": rec(5000) }, "points-history:v1": log, "points-seen:v1": { "git-1": 5000 } });
    await page.goto("./#/stats");
    await page.getByRole("tab", { name: "Par grille" }).press("ArrowRight");
    await expect(page.getByRole("tab", { name: "Historique" })).toBeFocused();
    await expect(lines(page)).toHaveCount(20);
    await expect(lines(page).first()).toContainText(/record battu : 1\s000 → 1\s100/);
    await page.getByRole("button", { name: "Voir les 20 précédents" }).click();
    await expect(lines(page)).toHaveCount(40);
    await page.getByRole("button", { name: "Voir le précédent" }).click();
    await expect(lines(page)).toHaveCount(41);
    await expect(lines(page).last()).toContainText("première partie");
    await expect(page.locator(".st-hist .np-more")).toHaveCount(0);
    const text = await page.locator(".st-hist").innerText();
    expect(text).not.toMatch(/202\d|\d\/\d|décembre|novembre|hier|aujourd/i);
    await fits(page);
  });

  test("une grille finie : +N depuis la dernière visite, puis plus rien à la suivante", async ({ page }) => {
    await seed(page, { "progress:v1": { "git-1": rec(3000) } });
    await page.goto("./#/stats");
    await expect(page.locator(".st-plus")).toHaveCount(0);
    const end = await playToEnd(page);
    await end.getByRole("link", { name: "Retour aux branches" }).click();
    await expect(page.locator(".grid")).toHaveCount(0); // l'accueil est affiché : sinon Stats s'affiche deux fois et le gain est déjà vu
    const { best } = (await stored(page, "progress:v1"))[grid.id];
    const log = await stored(page, "points-history:v1");
    expect(log).toHaveLength(2);
    expect(log[0]).toMatchObject({ grid: grid.id, pts: best });
    expect(log[0].from).toBeUndefined();
    await page.goto("./#/stats");
    await expect.poll(async () => digits(await page.locator(".st-plus").innerText())).toBe(best);
    await page.reload();
    await expect(page.locator(".st-plus")).toHaveCount(0);
  });

  test("gain depuis la dernière visite : total, branche et barre ; animations réduites, tout de suite", async ({ page }) => {
    await seed(page, {
      "progress:v1": { "git-1": rec(3500), "sql-1": rec(1000) },
      "points-history:v1": [], "points-seen:v1": { "git-1": 3000 },
      "settings:v1": { vibrations: true, reducedMotion: true },
    });
    await page.goto("./#/stats");
    await expect(total(page)).toHaveText(/^4\s500$/);
    await expect(page.locator(".st-plus")).toHaveText(/^\+1\s500$/);
    await expect(branch(page, "git").locator(".st-up")).toHaveText("+500");
    await expect(page.locator(".st-seg.up")).toHaveCount(0);
    await page.reload();
    await expect(total(page)).toHaveText(/^4\s500$/);
    await expect(page.locator(".st-plus")).toHaveCount(0);
  });

  test("gain animé : le total défile jusqu'au bout et les branches concernées s'allument", async ({ page }) => {
    await seed(page, { "progress:v1": { "git-1": rec(3500), "sql-1": rec(1000) }, "points-history:v1": [], "points-seen:v1": { "git-1": 3000 } });
    await page.goto("./#/stats");
    await expect(page.locator(".st-seg.up")).toHaveCount(2);
    await expect(total(page).locator("[aria-hidden]")).toHaveText(/^4\s500$/);
    await expect(page.locator('.st-seg[data-theme="sql"] .st-fill i')).toHaveAttribute("style", /width: 6\.66/);
  });

  test("duel : l'adversaire est écrit dans l'historique", async ({ page }) => {
    await seed(page, { "progress:v1": { [grid.id]: rec(10, 1) } });
    await playDuel(page);
    await expect(page.locator(".grid")).toBeVisible();
    const end = await finishGrid(page);
    await end.getByRole("link", { name: "Retour aux branches" }).click();
    await page.goto("./#/stats");
    await history(page);
    await expect(lines(page)).toHaveCount(2);
    await expect(lines(page).first()).toContainText("record battu : 10 →");
    await expect(lines(page).first().locator(".st-duel")).toHaveText("duel contre rebase_queen#2222");
    await fits(page);
  });

  test("toutes les grilles finies : la barre est pleine et rien ne déborde, dès 320 px", async ({ page }) => {
    await seed(page, { "progress:v1": Object.fromEntries(all.map((g) => [g.id, rec(5240)])), "points-history:v1": [], "points-seen:v1": {} });
    for (const width of [320, page.viewportSize()!.width]) {
      await page.setViewportSize({ width, height: 800 });
      await page.goto("./#/stats");
      await expect(page.locator(".st-bar")).toHaveAttribute("aria-label", new RegExp(`^Grilles terminées, ${all.length} sur ${all.length}`));
      await expect.poll(() => page.locator(".st-seg").evaluateAll((els) => els.every((e) => {
        const slot = e.querySelector(".st-fill")!, fill = slot.querySelector("i")!;
        return Math.abs(slot.getBoundingClientRect().width - fill.getBoundingClientRect().width) < 1;
      }))).toBe(true);
      const widths = await page.locator(".st-seg").evaluateAll((els) => els.map((e) => Math.round(e.getBoundingClientRect().width)));
      expect(Math.max(...widths) - Math.min(...widths)).toBeLessThanOrEqual(1);
      await branch(page, "securite").getByRole("button").click();
      await fits(page);
      for (const b of await page.locator(".st-br, .st-card .nb-tab").all()) expect((await b.boundingBox())!.height).toBeGreaterThanOrEqual(44);
    }
  });
}
