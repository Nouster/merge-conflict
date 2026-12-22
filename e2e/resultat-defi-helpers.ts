import { expect, test, type Page } from "@playwright/test";
import { fakeSupabase, type FakeRuns } from "./online-helpers";
import { done, seedHead } from "./head-helpers";
import { calls, stubShare } from "./duels-helpers";

// #384 Résultat de défi pour celui ou celle qui l'a envoyé : scénarios partagés par le test ordinateur et le test téléphone

const at = (day: number) => new Date(Date.UTC(2026, 11, day, 10)).toISOString();
export const sent = (id: string, res: string, mine: number, theirs: number, day: number, o: object = {}) => ({
  id, grid_id: "poo-1", res, mine, theirs, at: at(day), created: true,
  mine_ms: 90_000, theirs_ms: 102_000, mine_mystery_ms: 20_000, theirs_mystery_ms: 31_000,
  mine_words_ms: [8, 16, 25, 34, 45, 58, 70, 90].map((s) => s * 1000), theirs_words_ms: [10, 22, 30, 41, 55, 66, 84, 102].map((s) => s * 1000), mine_client_id: `run-${id}`, ...o,
});
const opp = (pseudo: string, tag: string, wins: number, losses: number, duels: object[]) => ({ pseudo, tag, wins, losses, gap: 0, last: [], duels });
const OLD = [sent("k3", "w", 2000, 1800, 12), sent("k2", "l", 1500, 1800, 11), sent("k1", "w", 2000, 1800, 10)];
export const WIN = [opp("kira", "4242", 3, 1, [sent("k4", "w", 2480, 2310, 20), ...OLD])];
export const TWO = [...WIN, opp("lin", "8800", 0, 1, [sent("l1", "l", 2140, 2310, 21, { grid_id: "git-1" })])];

type Seed = { news?: object | null; reduced?: boolean; account?: boolean; down?: boolean };
/** L'accueil d'un joueur qui a un compte et a déjà vu les anciens duels (`news: null` : premier passage avec cette version). */
export async function openHome(page: Page, opponents: object[], o: Seed = {}) {
  const duel: NonNullable<FakeRuns["duel"]> = { opponents };
  const server = await fakeSupabase(page, { runs: { duel }, down: o.down });
  await seedHead(page, { progress: { "poo-1": done(), "git-1": done() }, head: "poo-1", reduced: o.reduced });
  await page.addInitScript(([news, account]) => {
    if (sessionStorage.getItem("seeded-duels")) return;
    sessionStorage.setItem("seeded-duels", "1");
    if (account) localStorage.setItem("merge-conflict:online:v1", JSON.stringify({ session: { access: "jwt-1", refresh: "r-1", exp: Date.now() + 3_600_000 }, pseudo: "ghost", tag: "4821" }));
    if (news) localStorage.setItem("merge-conflict:duel-news:v1", JSON.stringify(news));
  }, [o.news === undefined ? { seen: ["k1", "k2", "k3"], marks: {} } : o.news, o.account !== false] as const);
  await page.goto("./");
  await expect(page.locator(".gitgraph")).toBeVisible();
  return { server, duel };
}

export const card = (page: Page) => page.locator(".dr-card");
export const sheet = (page: Page) => page.locator("dialog.dr-sheet");
export const badge = (page: Page) => page.locator(".dr-badge button");
const mark = (page: Page, theme: string) => page.locator(`.gitgraph .gg-row[data-theme="${theme}"] .gg-duel`);
const news = (page: Page) => page.evaluate(() => JSON.parse(localStorage.getItem("merge-conflict:duel-news:v1") ?? "null") as { seen: string[] } | null);
const noScrollX = async (page: Page) => expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(0);
const bigTarget = async (page: Page, sel: string) => {
  for (const b of await page.locator(sel).all()) {
    const r = (await b.boundingBox())!;
    expect(Math.min(r.width, r.height)).toBeGreaterThanOrEqual(44);
  }
};

export function resultatDefi() {
  test("carte scellée sans score, git pull, fusion, course, verdict, puis la marque sur la grille", async ({ page }) => {
    await openHome(page, WIN);
    await expect(card(page)).toHaveAttribute("role", "dialog");
    await expect(card(page)).toContainText("1 commit entrant de kira#4242");
    await expect(card(page)).toContainText("ta grille POO · résultat scellé");
    await expect(card(page)).not.toContainText(/2.?480|2.?310|victoire/);
    await noScrollX(page);
    await card(page).getByRole("button", { name: "git pull" }).click();
    await expect(page.locator(".gitgraph .dr-merge")).toBeAttached();
    await expect(card(page)).toHaveCount(0);
    const s = sheet(page);
    await expect(s).toBeVisible();
    await expect(page.locator(".dr-merge")).toHaveCount(0);
    await expect(s).toHaveAttribute("aria-label", "Résultat du défi contre kira");
    await expect(s.getByRole("heading")).toHaveText("merge kira → POO grille 1");
    await expect(s.locator(".dr-rail.me .dot")).toHaveCount(8);
    // la course se joue : des points s'allument, le verdict attend
    await expect(s.locator(".dr-rail .dot.sh").first()).toBeVisible();
    await expect(s.getByRole("status").first()).toBeEmpty();
    // sans rien passer, elle finit toute seule
    await expect(s.locator(".dr-verdict")).toHaveText("✓ Approved · victoire au score");
    await expect(s.locator(".dr-scores .them b")).toHaveText("2\u202f310");
    await expect(s.locator(".dr-scores .me b")).toHaveText("2\u202f480");
    await expect(s.locator(".dr-rows p")).toHaveText(["Temps1:421:30", "Merge final0:310:20"]);
    await expect(s.locator(".dr-rival")).toContainText("toi 3 – 1 kira");
    await expect(s.locator(".dr-rival i")).toHaveText(["✓", "✗", "✓", "✓"]);
    await expect(s.getByRole("button", { name: "Revanche" })).toBeVisible();
    await bigTarget(page, "dialog.dr-sheet button:not(.off)");
    await s.locator(".dr-btns").getByRole("button", { name: "Fermer" }).click();
    await expect(s).toHaveCount(0);
    await expect(card(page)).toHaveCount(0);
    const m = mark(page, "poo");
    await expect(m).toHaveText("✓");
    await expect(m).toHaveAttribute("aria-label", "Défi contre kira : victoire");
    // en bas à gauche du nœud, jamais sur le texte
    const at = (sel: string) => page.locator(".gg-row", { has: page.locator(".gg-duel") }).locator(sel).first().boundingBox();
    const [mk, node, txt] = [(await m.boundingBox())!, (await at(".gg-node"))!, (await at(".gg-txt"))!];
    expect(mk.x + mk.width).toBeLessThanOrEqual(txt.x);
    expect(mk.x + mk.width / 2).toBeLessThan(node.x + node.width / 2);
    expect(mk.y + mk.height / 2).toBeGreaterThan(node.y + node.height / 2);
    // vu : il ne revient pas, la marque reste
    await page.reload();
    await expect(m).toHaveText("✓");
    await expect(card(page)).toHaveCount(0);
  });

  test("Plus tard : une pastille sur l'avatar rouvre la carte ; le résultat reste à voir", async ({ page }) => {
    await openHome(page, WIN);
    await card(page).getByRole("button", { name: "Plus tard" }).click();
    await expect(card(page)).toHaveCount(0);
    await expect(badge(page)).toHaveText("1");
    await expect(badge(page)).toHaveAttribute("aria-label", "1 résultat de défi à ouvrir");
    await bigTarget(page, ".dr-badge button");
    // la carte ne bloque rien, et la pastille survit à un aller-retour
    await page.evaluate(() => (location.hash = "#/notions"));
    await expect(badge(page)).toHaveCount(0);
    await page.evaluate(() => (location.hash = "#/"));
    await expect(badge(page)).toBeVisible();
    await expect(card(page)).toHaveCount(0);
    await badge(page).click();
    await expect(card(page)).toBeVisible();
    await expect(badge(page)).toHaveCount(0);
    expect((await news(page))!.seen).not.toContain("k4");
  });

  test("passer la course, d'un lien ou d'un toucher sur la feuille", async ({ page }) => {
    await openHome(page, TWO);
    for (const how of ["lien", "feuille"]) {
      await card(page).getByRole("button", { name: "git pull" }).click();
      await expect(sheet(page)).toBeVisible();
      if (how === "lien") await sheet(page).getByRole("button", { name: "Passer la course" }).click();
      else await sheet(page).getByRole("heading").click();
      await expect(sheet(page).locator(".dr-rail i:not(.sh)")).toHaveCount(0, { timeout: 700 });
      await expect(sheet(page).locator(".dr-verdict")).toHaveClass(/sh/);
      await sheet(page).getByRole("button", { name: "Fermer" }).first().click();
    }
  });

  test("plusieurs résultats : une pile, un git pull chacun, Résultat suivant", async ({ page }) => {
    await openHome(page, TWO, { reduced: true });
    await expect(card(page)).toHaveClass(/many/);
    await expect(card(page)).toContainText("2 commits entrants de kira et lin");
    await expect(card(page)).toContainText("résultats scellés");
    await card(page).getByRole("button", { name: "git pull" }).click();
    await expect(sheet(page).getByRole("heading")).toContainText("merge kira");
    await sheet(page).getByRole("button", { name: "Résultat suivant" }).click();
    await expect(card(page)).toContainText("1 commit entrant de lin#8800");
    await expect(card(page)).toContainText("ta grille Git");
    await card(page).getByRole("button", { name: "git pull" }).click();
    await expect(sheet(page).locator(".dr-verdict")).toHaveText("✗ Changes requested · défaite");
    await sheet(page).getByRole("button", { name: "Fermer" }).first().click();
    await expect(mark(page, "git")).toHaveText("✗");
    await expect(mark(page, "poo")).toHaveText("✓");
    await expect(card(page)).toHaveCount(0);
  });

  test("mouvement réduit et 360 px : ni fusion ni course, tout est là d'un coup", async ({ page }) => {
    await page.setViewportSize({ width: 360, height: 740 });
    await page.emulateMedia({ reducedMotion: "reduce" });
    await openHome(page, [opp("un_pseudo_tres_long_ici", "4242", 0, 0, [sent("t1", "d", 2310, 2310, 20)])]);
    await noScrollX(page);
    await card(page).getByRole("button", { name: "git pull" }).click();
    const s = sheet(page);
    await expect(s).toBeVisible();
    await expect(s.locator(".dr-race, .dr-skip")).toHaveCount(0);
    await expect(s.locator(".dr-scores .me b")).toHaveText("2\u202f310", { timeout: 300 });
    await expect(s.locator(".dr-verdict")).toHaveText("= Égalité parfaite", { timeout: 300 });
    await expect(s.locator(".dr-btns")).toBeVisible();
    expect(await s.evaluate((e) => e.scrollWidth - e.clientWidth)).toBeLessThanOrEqual(0);
    const box = (await s.boundingBox())!;
    expect(Math.round(box.y + box.height)).toBe(740);
    await s.getByRole("button", { name: "Fermer" }).first().click();
    await expect(mark(page, "poo")).toHaveText("=");
  });
}

/** Cas sans différence d'écran : ordinateur seulement. */
export function resultatDefiDonnees() {
  test("Revanche : un nouveau lien pour le run de ce duel", async ({ page }) => {
    await stubShare(page, "none");
    const { server } = await openHome(page, WIN, { reduced: true });
    await card(page).getByRole("button", { name: "git pull" }).click();
    await sheet(page).getByRole("button", { name: "Revanche" }).click();
    await expect(sheet(page).locator(".dr-out")).toHaveText("Lien copié ✓");
    expect(calls(server, "create_duel")[0].body).toEqual({ p_client_id: "run-k4" });
  });

  test("#390 premier passage après une mise à jour tardive : le résultat arrivé depuis la mise en ligne s'affiche", async ({ page }) => {
    await openHome(page, [opp("kira", "4242", 3, 1, [sent("k4", "w", 2480, 2310, 23), ...OLD])], { news: null });
    await expect(card(page)).toContainText("1 commit entrant de kira#4242");
    expect((await news(page))!.seen).toEqual(["k3", "k2", "k1"]);
  });

  test("premier passage : les duels déjà finis sont vus ; le suivant arrive au retour sur le jeu", async ({ page }) => {
    const { duel } = await openHome(page, WIN, { news: null });
    await expect.poll(() => news(page)).toEqual({ seen: ["k4", "k3", "k2", "k1"], marks: {} });
    await expect(card(page)).toHaveCount(0);
    duel.opponents = TWO;
    await page.evaluate(() => document.dispatchEvent(new Event("visibilitychange")));
    await expect(card(page)).toContainText("1 commit entrant de lin#8800");
  });

  test("un duel que je n'ai pas envoyé, ou un serveur sans la migration : rien", async ({ page }) => {
    const { server } = await openHome(page, [opp("kira", "4242", 1, 1, [sent("x1", "w", 2, 1, 20, { created: false }), sent("x2", "l", 1, 2, 19, { created: undefined })])]);
    await expect.poll(() => calls(server, "duel_opponents").length).toBe(1);
    await page.waitForTimeout(300);
    await expect(card(page)).toHaveCount(0);
  });

  test("hors ligne : rien ne s'affiche, puis le résultat arrive ; sans compte, aucune requête", async ({ page, browser }) => {
    const errors: string[] = [];
    page.on("pageerror", (e) => errors.push(e.message));
    const { server } = await openHome(page, WIN, { down: true });
    await expect.poll(() => server.calls.length).toBeGreaterThan(0);
    await page.waitForTimeout(300);
    await expect(page.locator(".dr-card, .dr-badge")).toHaveCount(0);
    expect(errors).toEqual([]);
    expect((await news(page))!.seen).not.toContain("k4");
    await fakeSupabase(page, { runs: { duel: { opponents: WIN } } });
    await page.evaluate(() => document.dispatchEvent(new Event("visibilitychange")));
    await expect(card(page)).toBeVisible();

    const other = await (await browser.newContext({ baseURL: "http://localhost:4173/" })).newPage();
    await other.addInitScript(() => localStorage.setItem("merge-conflict:onboarding:v1", JSON.stringify({ init: "done", hintsOff: true, tips: [], met: [], read: [] })));
    const alone = await openHome(other, WIN, { account: false, news: null });
    await expect(card(other)).toHaveCount(0);
    await other.waitForTimeout(300);
    expect(alone.server.calls).toEqual([]);
    await other.context().close();
  });

  test("branche pliée : git pull la déplie et la marque est à l'écran", async ({ page }) => {
    await openHome(page, WIN, { reduced: true });
    await page.locator('.gg-bhead[data-head="poo"] button').click();
    await expect(page.locator('.gitgraph .gg-row[data-theme="poo"]')).toHaveCount(0);
    await card(page).getByRole("button", { name: "git pull" }).click();
    await sheet(page).getByRole("button", { name: "Fermer" }).first().click();
    await expect(mark(page, "poo")).toBeInViewport();
  });
}
