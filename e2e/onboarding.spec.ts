import { expect, test, type Page } from "@playwright/test";
import { fakeSupabase, type FakeServer } from "./online-helpers";
import { hops, watchHops } from "./paliers-parcours";
import { guessMystery, loadGrid, open, ordered, solveWord, typeWord, langSeen } from "./helpers";

// #174 Prise en main : tutoriel git init, bulles « hint: » en partie et git help
test.use({ storageState: { cookies: [], origins: [] } });

const KEY = "merge-conflict:onboarding:v1";
const noIntro = (page: Page) =>
  page.addInitScript(() => {
    sessionStorage.setItem("merge-conflict:intro-seen", "1");
    localStorage.setItem("merge-conflict:sound:v1", JSON.stringify({ ambiance: false, effets: false, asked: true }));
  });
const seedOnce = (page: Page, items: Record<string, unknown>) =>
  page.addInitScript((it) => {
    if (sessionStorage.getItem("seeded")) return;
    sessionStorage.setItem("seeded", "1");
    for (const [k, v] of Object.entries(it)) localStorage.setItem(k, JSON.stringify(v));
  }, items);
/** #593 Étapes envoyées au compteur anonyme. */
const counted = (s: FakeServer) => s.calls.filter((c) => c.path.endsWith("/rpc/count_step")).map((c) => (c.body as { p_step: string }).p_step);
const bubble = (page: Page) => page.locator(".tip-bubble");
const ok = (page: Page) => bubble(page).locator(".tp-ok").click();
const commit = async (page: Page, text: string) => {
  await page.keyboard.type(text);
  await page.keyboard.press("Enter");
};

test("premier lancement : git init s'ouvre, Passer revient à l'accueil pour de bon", async ({ page }) => {
  await noIntro(page);
  await page.goto("./#/");
  await expect(page).toHaveURL(/#\/init$/);
  await expect(page.locator(".topbar")).toContainText("main · git init");
  await expect(bubble(page)).toHaveText("hint: Tape le mot, puis commit.");
  await expect(bubble(page).getByRole("button")).toHaveCount(0);
  await expect(page.locator(".tip-ring")).toBeVisible();
  await page.getByRole("button", { name: "Passer" }).click();
  await expect(page).toHaveURL(/#\/$/);
  await expect(page.locator(".gitgraph")).toBeVisible();
  // #832 la barre de carrière d'abord, puis (#828) la première grille, aussi pour qui passe le tutoriel
  await expect(bubble(page)).toHaveText("hint: Tes mots te font grimper ici.");
  await expect(page.locator(".appnav .cb-line")).toHaveClass(/climb/);
  await page.mouse.click(5, 400); // un appui n'importe où ferme la bulle
  await expect(bubble(page)).toHaveCount(0);
  await expect(bubble(page)).toHaveText("hint: Ta première grille est ici.");
  await expect(page.locator(".gg-card:visible")).toBeInViewport({ ratio: 1 });
  await expect(bubble(page)).toHaveCount(0, { timeout: 8000 });
  await page.reload();
  await expect(page.locator(".gitgraph")).toBeVisible();
  await page.waitForTimeout(2000);
  await expect(bubble(page)).toHaveCount(0);
  await expect(page).toHaveURL(/#\/$/);
  expect((await page.evaluate((k) => JSON.parse(localStorage.getItem(k)!), KEY)).init).toBe("skipped");
});

test("un joueur qui a déjà de la progression n'est pas forcé à faire git init", async ({ page }) => {
  await noIntro(page);
  await seedOnce(page, { "merge-conflict:progress:v1": { "poo-1": { best: 500, stars: 2, plays: 1 } } });
  await page.goto("./#/");
  await expect(page.locator(".gitgraph")).toBeVisible();
  await page.waitForTimeout(500);
  await expect(page).toHaveURL(/#\/$/);
});

const pick = (page: Page, clue: string) => page.locator(".clue-list li", { hasText: clue }).click();
const hint = (page: Page, id: string) => page.locator(`.tip-bubble[data-tip="${id}"]`);
const finished = (page: Page, n: number) =>
  page.evaluate((count) => localStorage.setItem("merge-conflict:progress:v1", JSON.stringify(Object.fromEntries(["git-1", "git-1b", "git-2"].slice(0, count).map((id) => [id, { best: 900, stars: 2, plays: 1 }])))), n);

test("git init : 3 bulles courtes qui partent avec le geste, puis la première grille sur l'accueil", async ({ page }) => {
  const server = await fakeSupabase(page);
  await noIntro(page);
  await page.goto("./#/init");
  await expect(bubble(page)).toHaveText("hint: Tape le mot, puis commit.");
  await page.waitForTimeout(6500); // pas de minuterie dans git init
  await expect(bubble(page)).toBeVisible();
  await commit(page, "COMMIT");
  // 2e mot : aucune bulle, la lettre partagée pulse
  await expect(page.locator(".cell.it-share")).toHaveCount(1);
  await expect(bubble(page)).toHaveCount(0);
  await commit(page, "GIT");
  await expect(bubble(page)).toHaveText("hint: Devine le mot doré avant la fin.");
  await expect(page.locator(".cell.it-gold")).toHaveCount(4);
  await page.getByRole("button", { name: /^merge final/ }).click();
  await expect(bubble(page)).toHaveCount(0);
  await expect(page.locator(".cell.it-gold")).toHaveCount(0);
  await page.keyboard.press("Escape");
  await commit(page, "BRANCH");
  await expect(bubble(page)).toHaveText("hint: Bloqué ? Touche Debug ◆.");
  await page.getByRole("button", { name: "Debug ◆ : les aides" }).click();
  await expect(bubble(page)).toHaveCount(0);
  await page.keyboard.press("Escape");
  await commit(page, "HEAD");
  await page.waitForTimeout(800);
  await expect(bubble(page)).toHaveCount(0); // 5e mot : la cascade fait le final
  await commit(page, "MERGE"); // #818 le mot entier, M déjà en place
  await expect(page.locator(".cx-stamp")).toContainText("octopus merge");
  await guessMystery(page, "INIT");
  const card = page.getByRole("dialog", { name: "Build #1 · git init" });
  await expect(card).toBeVisible({ timeout: 20_000 });
  await expect(card.locator(".mck.on")).toHaveCount(3);
  await expect.poll(() => counted(server)).toEqual(["init_done"]); // #593
  await expect(bubble(page)).toHaveCount(0);
  await card.getByRole("button", { name: "Retour aux branches" }).click();
  await expect(page).toHaveURL(/#\/$/);
  await expect(page.locator(".gg-init")).toContainText("git init ✓");
  // #213 la promotion passe d'abord, et attend « Continuer »
  const promo = page.getByRole("alertdialog");
  await expect(promo).toContainText("BREAKING tu passes Stagiaire");
  await expect(promo).toContainText("6 notions débloquées avec git init : COMMIT, GIT, BRANCH, MERGE, HEAD et INIT.");
  await page.waitForTimeout(2000);
  await expect(bubble(page)).toHaveCount(0);
  await promo.getByRole("button", { name: "Continuer" }).click();
  await expect(bubble(page)).toHaveText("hint: Tes mots te font grimper ici.");
  await expect(bubble(page)).toHaveText("hint: Ta première grille est ici.", { timeout: 10_000 }); // la 1re part seule après 6 s
  await expect(bubble(page)).toHaveCount(0, { timeout: 10_000 });
  const s = await page.evaluate((k) => JSON.parse(localStorage.getItem(k)!), KEY);
  expect(s.init).toBe("done");
  expect(s.tips.sort()).toEqual(["barre", "commit", "jetons", "merge", "premiere-grille"]);
  const notions = await page.evaluate(() => JSON.parse(localStorage.getItem("merge-conflict:notions:v1")!));
  expect(notions.git.sort()).toEqual(["BRANCH", "COMMIT", "GIT", "HEAD", "INIT", "MERGE"]);
  // #832 au retour de la 1re grille : ce qui manque avant l'examen
  await finished(page, 1);
  await page.reload();
  await expect(bubble(page)).toHaveText(/^hint: Encore \d+ notions avant l'examen\.$/);
});

test("git init sans merge final anticipé : le dernier mot se tape aussi avec les seules lettres manquantes", async ({ page }) => {
  await noIntro(page);
  await page.goto("./#/init");
  for (const word of ["COMMIT", "GIT", "BRANCH", "HEAD", "ERGE"]) await commit(page, word);
  await expect(page.locator(".clue-list li.done")).toHaveCount(5);
  await expect(page.locator(".cell.wrong")).toHaveCount(0);
});

test("accueil : le profil après 2 grilles, l'onglet Notions après 3, une bulle par visite", async ({ page }) => {
  await noIntro(page);
  await seedOnce(page, { [KEY]: { init: "done", tips: ["menu"] } });
  await page.goto("./#/");
  await expect(page.locator(".gitgraph")).toBeVisible();
  await finished(page, 1); // sans grade : ni bulle d'examen, ni profil
  await page.reload();
  await expect(page.locator(".gitgraph")).toBeVisible();
  await page.waitForTimeout(2000);
  await expect(bubble(page)).toHaveCount(0);
  await finished(page, 3);
  await page.reload();
  await expect(bubble(page)).toHaveText("hint: Ton profil est ici, touche-le.");
  await page.waitForTimeout(1500);
  await expect(hint(page, "onglet-notions")).toHaveCount(0);
  await page.locator(".appnav .ab-av").click(); // le geste ferme la bulle
  await expect(bubble(page)).toHaveCount(0);
  await page.reload();
  await expect(bubble(page)).toHaveText("hint: Tes fiches sont dans Notions.");
  await page.locator('.tabbar a[href="#/notions"]').click();
  await expect(bubble(page)).toHaveCount(0);
  await page.goto("./#/");
  await page.waitForTimeout(2500);
  await expect(bubble(page)).toHaveCount(0);
});

test("Passer git init ne donne pas de grade : la carte vise Stagiaire, à 0/5", async ({ page }) => {
  await noIntro(page);
  await page.goto("./#/init");
  await page.getByRole("button", { name: "Passer" }).click();
  await expect(page).toHaveURL(/#\/$/);
  const first = page.locator(".gg-exam");
  await expect(first).toHaveText("Grade Stagiaire0/5");
  await expect(page.locator(".appnav .ab-av")).not.toHaveAccessibleName(/, Stagiaire v/);
  await expect(page.locator(".promo")).toHaveCount(0);
});

test("git help : quatre thèmes, un seul ouvert, bulles à revoir et git init --replay (#459)", async ({ page }) => {
  await noIntro(page);
  // Sans bulle d'accueil : « première grille » arrive après 1,2 s et s'ajouterait aux bulles vues
  await seedOnce(page, { [KEY]: { init: "done", tips: ["merge"], hintsOff: true } });
  await page.goto("./#/");
  await expect(page.locator(".how")).toHaveCount(0); // plus de bloc de règles sur l'accueil
  // #300 git help s'ouvre depuis le menu de l'avatar
  const help = async () => {
    await page.locator(".appnav .ab-av").click();
    await page.getByRole("menuitem", { name: "git help" }).click();
  };
  await help();
  const term = page.getByRole("dialog", { name: "git help" });
  const theme = (n: string) => term.getByRole("button", { name: new RegExp(`^${n}`) });
  await expect(theme("Jouer")).toHaveAttribute("aria-expanded", "true");
  await expect(term.getByRole("img", { name: /^Combo :/ })).toBeVisible();
  await theme("Compter").click();
  await expect(theme("Jouer")).toHaveAttribute("aria-expanded", "false");
  await expect(term.locator("#gh-jouer")).toBeHidden();
  await expect(term.locator("#gh-compter")).toContainText("jusqu'à 3 000 points");
  await theme("Progresser").click();
  await expect(term.locator("#gh-progresser")).toContainText("Stagiaire");
  await expect(term.locator("#gh-progresser")).toContainText("8 autres grades ensuite, jusqu'à Core maintainer.");
  await theme("Revoir").click();
  await expect(term.locator(".gx-chip")).toHaveText(["merge final"]); // seulement les bulles déjà vues
  await term.locator(".gx-chip").click();
  await expect(term.locator(".gx-bub")).toContainText("hint: Devine le mot doré avant la fin.");
  await page.keyboard.press("Escape");
  await expect(term).toHaveCount(0);
  await help();
  await theme("Revoir").click();
  await page.getByRole("button", { name: "$ git init --replay" }).click();
  await expect(page).toHaveURL(/#\/init$/);
  await expect(bubble(page)).toContainText("Tape le mot");
});

test("git help : animations réduites, l'escalier est plein tout de suite (#459)", async ({ page }) => {
  await noIntro(page);
  await page.emulateMedia({ reducedMotion: "reduce" });
  await seedOnce(page, { [KEY]: { init: "done" } });
  await page.goto("./#/");
  await page.locator(".appnav .ab-av").click();
  await page.getByRole("menuitem", { name: "git help" }).click();
  await expect(page.locator(".gx-s").nth(4)).toHaveCSS("animation-name", "none");
  await expect(page.locator(".gx-s").nth(4)).toHaveCSS("background-color", "rgb(255, 138, 61)");
});

test("en vraie partie : la bulle du niveau 2 s'affiche une seule fois, et marque l'entrée de git help comme nouvelle", async ({ page }) => {
  await noIntro(page);
  await seedOnce(page, { [KEY]: { init: "done" } });
  await langSeen(page);
  const g2 = loadGrid("poo", 2);
  await open(page, g2);
  await expect(bubble(page)).toHaveText("hint: Niveau 2 : un mot faux coûte 50 points.");
  // #300 le point de nouveauté passe sur l'avatar et sur l'entrée git help du menu
  await expect(page.locator(".topbar .ab-av .ab-dot")).toBeVisible();
  await expect(page.locator(".topbar .ab-av")).toHaveAttribute("aria-label", /nouveauté dans git help/);
  await page.locator(".topbar .ab-av").click();
  await expect(page.getByRole("menuitem", { name: /git help/ }).locator(".ab-pd")).toBeVisible();
  await page.getByRole("menuitem", { name: /git help/ }).click();
  // « Jouer », ouvert d'office, porte le niveau 2 : lu à l'ouverture, sa pastille s'en va
  await expect(page.locator(".gh-jouer .gh-new")).toBeHidden();
  await page.getByRole("button", { name: "Fermer git help" }).click();
  await expect(page.locator(".topbar .ab-av .ab-dot")).toBeHidden();
  await expect(page.locator(".topbar .ab-av")).not.toHaveAttribute("aria-label", /nouveauté/);
  await page.reload();
  await expect(page.locator(".grid")).toBeVisible();
  await page.waitForTimeout(500);
  await expect(bubble(page)).toHaveCount(0);
});

test("en vraie partie : un mot faux n'ouvre plus de bulle", async ({ page }) => {
  await noIntro(page);
  await seedOnce(page, { [KEY]: { init: "skipped" } });
  const g1 = loadGrid("poo", 1);
  const [w0] = ordered(g1);
  await open(page, g1);
  await typeWord(page, g1, w0, "Z".repeat(w0.answer.length));
  await page.keyboard.press("Enter");
  await page.waitForTimeout(600);
  await expect(bubble(page)).toHaveCount(0);
});

test("#818 niveau 3 et linter : leur bulle, une seule fois", async ({ page }) => {
  await noIntro(page);
  await seedOnce(page, { [KEY]: { init: "done" } });
  const g3 = loadGrid("poo", 3);
  await langSeen(page);
  await open(page, g3);
  await expect(bubble(page)).toHaveText("hint: Niveau 3 : définitions en code.");
  await expect(bubble(page)).toHaveCount(0, { timeout: 8000 });
  await page.keyboard.type("Z");
  await page.getByRole("button", { name: "Debug ◆ : les aides" }).click();
  await page.locator(".dbg-item", { hasText: "Linter" }).click();
  await expect(bubble(page)).toHaveText("hint: Le linter ne casse pas le combo.");
});

test("Réglages : Bulles d'aide en partie coupées, plus aucune bulle (#300)", async ({ page }) => {
  await noIntro(page);
  await seedOnce(page, { [KEY]: { init: "done" } });
  await page.goto("./#/reglages");
  const sw = page.getByRole("switch", { name: "Bulles d'aide en partie" });
  await expect(sw).toHaveAttribute("aria-checked", "true");
  await sw.click();
  await expect(sw).toHaveAttribute("aria-checked", "false");
  await page.reload();
  await expect(sw).toHaveAttribute("aria-checked", "false");
  await open(page, loadGrid("poo", 2));
  await page.waitForTimeout(600);
  await expect(bubble(page)).toHaveCount(0);
});

test("compteur anonyme (#593) : la première grille compte une fois, au bon moment", async ({ page }) => {
  const server = await fakeSupabase(page);
  await noIntro(page);
  await seedOnce(page, { [KEY]: { init: "done", hintsOff: true }, "merge-conflict:funnel:v1": 1 });
  await page.goto("./#/git/1");
  await expect.poll(() => counted(server)).toEqual(["grid_later"]);
  await page.reload();
  await expect(page.locator(".topbar")).toBeVisible();
  await page.waitForTimeout(500);
  expect(counted(server)).toEqual(["grid_later"]);
});

test("compteur anonyme (#593) : rien ne part si le navigateur demande à ne pas être suivi", async ({ page }) => {
  const server = await fakeSupabase(page);
  await noIntro(page);
  await page.addInitScript(() => Object.defineProperty(navigator, "globalPrivacyControl", { get: () => true }));
  await seedOnce(page, { [KEY]: { init: "done", hintsOff: true }, "merge-conflict:funnel:v1": 1 });
  await page.goto("./#/git/1");
  await expect(page.locator(".topbar")).toBeVisible();
  await page.waitForTimeout(500);
  expect(counted(server)).toEqual([]);
});

// #832 Première ouverture de chaque onglet
const PAGES = [
  { route: "daily", text: "hint: Une petite grille par jour.", used: ["merge-conflict:daily:v1", { "2026-01-01": { t: "git", g: 1, pts: 100, errors: 0 } }] },
  { route: "notions", text: "hint: Un mot trouvé, une fiche.", used: [KEY, { init: "done", tips: ["onglet-notions"] }] },
  { route: "setup", text: "hint: Tes points se dépensent ici.", used: ["merge-conflict:setup:v1", { owned: { "keys-neon": 1 } }] },
] as const;

for (const p of PAGES) {
  test(`#832 onglet ${p.route} : sa bulle à la première ouverture, une seule fois`, async ({ page }) => {
    await noIntro(page);
    await seedOnce(page, { [KEY]: { init: "done" } });
    await page.goto(`./#/${p.route}`);
    await expect(bubble(page)).toHaveText(p.text);
    const a = (await bubble(page).boundingBox())!, bar = (await page.locator(".tabbar").boundingBox())!;
    expect(a.y + a.height <= bar.y || a.y >= bar.y + bar.height).toBe(true);
    await page.mouse.click(5, 300);
    await expect(bubble(page)).toHaveCount(0);
    await page.reload();
    await page.waitForTimeout(1500);
    await expect(bubble(page)).toHaveCount(0);
  });

  test(`#832 onglet ${p.route} déjà utilisé : pas de bulle`, async ({ page }) => {
    await noIntro(page);
    await seedOnce(page, { [KEY]: { init: "done" }, [p.used[0]]: p.used[1] });
    await page.goto(`./#/${p.route}`);
    await expect(page.locator(".tabbar")).toBeVisible();
    await page.waitForTimeout(1500);
    await expect(bubble(page)).toHaveCount(0);
  });
}

test("#832 bulles coupées : ni accueil ni onglets", async ({ page }) => {
  await noIntro(page);
  await seedOnce(page, { [KEY]: { init: "done", hintsOff: true } });
  for (const route of ["", "daily", "notions", "setup"]) {
    await page.goto(`./#/${route}`);
    await expect(page.locator(".tabbar")).toBeVisible();
    await page.waitForTimeout(1500);
    await expect(bubble(page)).toHaveCount(0);
  }
});

test("#832 animations réduites : la bulle de la barre, sans vague", async ({ page }) => {
  await noIntro(page);
  await page.emulateMedia({ reducedMotion: "reduce" });
  await seedOnce(page, { [KEY]: { init: "done" } });
  await page.goto("./#/");
  await expect(bubble(page)).toHaveText("hint: Tes mots te font grimper ici.");
  await expect(page.locator(".cb-line.climb")).toHaveCount(0);
});
