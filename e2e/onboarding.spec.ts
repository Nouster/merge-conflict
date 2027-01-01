import { expect, test, type Page } from "@playwright/test";
import { fakeSupabase, type FakeServer } from "./online-helpers";
import { hops, watchHops } from "./paliers-parcours";
import { guessMystery, loadGrid, open, ordered, solveWord, typeWord } from "./helpers";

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
  await expect(bubble(page)).toContainText("hint: Tape le mot au clavier, puis commit pour le valider. Rien n'est vérifié avant.");
  await expect(bubble(page)).toContainText("1/9");
  await expect(page.locator(".tip-ring")).toBeVisible();
  await page.getByRole("button", { name: "Passer" }).click();
  await expect(page).toHaveURL(/#\/$/);
  await expect(page.locator(".gitgraph")).toBeVisible();
  await expect(bubble(page)).toHaveCount(0);
  await page.reload();
  await expect(page.locator(".gitgraph")).toBeVisible();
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

test("git init commencé par BRANCH : la bulle de croisement ne dévoile aucune réponse", async ({ page }) => {
  await noIntro(page);
  await page.goto("./#/init");
  await expect(bubble(page)).toContainText("1/9");
  await ok(page);
  await page.locator(".clue-list li", { hasText: "Ligne de développement" }).click();
  await commit(page, "BRANCH");
  await expect(bubble(page)).toContainText("Les mots se croisent : le R de BRANCH est déjà en place dans 3↓.");
  for (const answer of ["COMMIT", "GIT", "MERGE"]) await expect(bubble(page)).not.toContainText(answer);
});

test("git init de bout en bout : 9 bulles, Build #1, puis le commit initial sur main", async ({ page }) => {
  const server = await fakeSupabase(page);
  await noIntro(page);
  await watchHops(page);
  await page.goto("./#/init");
  await expect(bubble(page)).toContainText("1/9");
  await ok(page);
  await commit(page, "COMMIT");
  await expect(bubble(page)).toContainText("Les mots se croisent : le T de COMMIT est déjà en place dans 2↓.");
  await expect(bubble(page)).toContainText("2/9");
  await ok(page);
  await commit(page, "GIT");
  await expect(bubble(page)).toContainText("fast-forward ×1,5");
  await expect(bubble(page)).toContainText("3/9");
  await ok(page);
  await expect(bubble(page)).toContainText("Niveau 1 : les lettres fausses passent en rouge.");
  await expect(bubble(page)).toContainText("4/9");
  await ok(page);
  await commit(page, "BRANCH");
  await expect(bubble(page)).toContainText("Touche Debug ◆ puis Lettre : 1 debug ◆ par lettre. 5 mots d'affilée : +1 debug (une fois par grille, 5 au plus).");
  await expect(bubble(page)).toContainText("5/9");
  await expect(bubble(page).getByRole("button")).toHaveCount(0);
  await page.getByRole("button", { name: "Debug ◆ : les aides" }).click();
  await expect(bubble(page)).toHaveCount(0);
  await page.locator(".dbg-item", { hasText: "Lettre" }).click();
  await expect(page.locator(".cell.revealed")).toHaveCount(1);
  await expect(bubble(page)).toHaveCount(0, { timeout: 3000 });
  await commit(page, "EAD"); // HEAD, sa première lettre révélée
  // #732 avant le dernier mot : « merge final », tant qu'il reste quelque chose à deviner
  await expect(bubble(page)).toContainText("Devine le mot caché dans les cases dorées avec « merge final » : jusqu'à 3 000 points. Plus il te manque de lettres, plus tu gagnes.");
  await expect(bubble(page)).toContainText("6/9");
  await ok(page);
  // #487 puis la bulle désigne la pastille
  await expect(page.locator(".cx-tag")).toContainText("merge 3 commits +180"); // #671 × combo : HEAD, aidé d'une lettre, garde le ×3
  await expect(bubble(page)).toContainText("Ce mot relie 3 mots déjà trouvés : commite, et chaque case partagée explose. Plus tu en relies, plus ça rapporte.");
  await expect(bubble(page)).toContainText("7/9");
  await expect(bubble(page)).not.toContainText("MERGE");
  await commit(page, "EG");
  await page.waitForTimeout(1500);
  expect(await hops(page)).toEqual([]); // #742 la cascade du tutoriel ne change pas
  await expect(bubble(page)).toHaveCount(0);
  await expect(page.locator(".cx-stamp")).toContainText("octopus merge");
  await guessMystery(page, "INIT"); // la pull request s'est ouverte seule
  const card = page.getByRole("dialog", { name: "Build #1 · git init" });
  await expect(card).toBeVisible({ timeout: 20_000 });
  await expect(card.locator(".mck.on")).toHaveCount(3);
  await expect(card).toContainText("grille-finie");
  await expect(card).toContainText("max-2-erreurs");
  await expect(card).toContainText("merge-anticipe");
  await expect.poll(() => counted(server)).toEqual(["init_done"]); // #593
  await expect(bubble(page)).toContainText("8/9");
  await card.getByRole("button", { name: "Retour aux branches" }).click();
  await expect(page).toHaveURL(/#\/$/);
  await expect(page.locator(".gg-init")).toContainText("git init ✓");
  // #213 la promotion passe d'abord, et attend « Continuer »
  const promo = page.getByRole("alertdialog");
  await expect(promo).toContainText("RELEASE MAJEURE v1.0.0");
  await expect(promo).toContainText("BREAKING tu passes Stagiaire");
  await expect(promo).toContainText("feat nouveau titre sur ton profil");
  await expect(promo).toContainText("next Prochain : Alternant·e à 60 notions");
  await expect(promo).toContainText("$ git tag carriere/v1.0.0");
  await expect(promo).toContainText("6 notions débloquées avec git init : COMMIT, GIT, BRANCH, MERGE, HEAD et INIT.");
  await expect(bubble(page)).toHaveCount(0);
  await page.waitForTimeout(4000);
  await expect(promo).toBeVisible();
  await expect(promo.getByRole("button", { name: "Continuer" })).toBeFocused();
  await promo.getByRole("button", { name: "Continuer" }).click();
  await expect(promo).toHaveCount(0);
  await expect(page.locator(".appnav .ab-av.glow")).toHaveAccessibleName(/, Stagiaire v/);
  const next = page.locator(".gg-exam");
  await expect(next).toHaveText("Examen Alternant·e6/60");
  await expect(next.getByRole("progressbar")).toHaveAttribute("aria-valuenow", "6");
  // La dernière bulle suit la promotion, au-dessus du commit initial : les branches restent visibles
  await expect(bubble(page)).toContainText("Voici tes branches. Commence par Git ou choisis la tienne : chaque notion débloquée te fait monter en grade.");
  await expect(bubble(page)).toContainText("9/9");
  const tipBox = (await bubble(page).boundingBox())!;
  const initBox = (await page.locator(".gg-init").boundingBox())!;
  expect(tipBox.y + tipBox.height).toBeLessThanOrEqual(initBox.y);
  // La dernière bulle se ferme sans lancer de grille : le joueur reste devant les branches
  await bubble(page).getByRole("button", { name: "Compris" }).click();
  await expect(bubble(page)).toHaveCount(0);
  await expect(page).toHaveURL(/#\/$/);
  // le tutoriel n'est jamais rejoué de lui-même, et ses bulles ne reviennent pas en partie
  const s = await page.evaluate((k) => JSON.parse(localStorage.getItem(k)!), KEY);
  expect(s.init).toBe("done");
  expect(s.tips).toEqual(expect.arrayContaining(["commit", "combo", "conflit"]));
  // #213 les 6 notions sont de vraies fiches Git, et la promotion ne revient pas
  const notions = await page.evaluate(() => JSON.parse(localStorage.getItem("merge-conflict:notions:v1")!));
  expect(notions.git.sort()).toEqual(["BRANCH", "COMMIT", "GIT", "HEAD", "INIT", "MERGE"]);
  await page.goto("./#/");
  await expect(page.locator(".gitgraph")).toBeVisible();
  await page.waitForTimeout(800);
  await expect(page.getByRole("alertdialog")).toHaveCount(0);
  await expect(page.locator(".promo")).toHaveCount(0);
  await expect(page.locator(".appnav .ab-av")).toHaveAccessibleName(/, Stagiaire v/);
  await expect(bubble(page)).toHaveCount(0);
  // #590 la bulle de l'avatar attend le retour d'une première grille finie, une seule fois
  await page.evaluate(() => localStorage.setItem("merge-conflict:progress:v1", JSON.stringify({ "git-1": { best: 900, stars: 2, plays: 1 } })));
  await page.reload();
  await expect(bubble(page)).toHaveText(/hint: git help, ton profil et tes réglages sont dans ce menu\./);
  await page.reload();
  await expect(page.locator(".gitgraph")).toBeVisible();
  await expect(bubble(page)).toHaveCount(0);
});

test("#487 GIT en dernier : la cascade annonce une seule liaison, après l'avoir laissée jouer", async ({ page }) => {
  await noIntro(page);
  await page.goto("./#/init");
  await ok(page);
  await commit(page, "COMMIT");
  await ok(page);
  const pick = (clue: string) => page.locator(".clue-list li", { hasText: clue }).click();
  await pick("Ligne de développement");
  await commit(page, "BRANCH");
  // la bulle combo attend la fin de la cascade : absente tant que la case partagée n'a pas explosé
  await pick("Pointeur vers");
  await commit(page, "HEAD");
  await pick("Réunir deux branches");
  await commit(page, "EG");
  await ok(page); // #732 la bulle « merge final » passe avant
  await expect(bubble(page)).toContainText("Ce mot relie 1 mot déjà trouvé : commite, et la case partagée explose.");
  await expect(bubble(page)).toContainText("7/9");
});

test("#487 la bulle combo attend la fin de la première cascade", async ({ page }) => {
  await noIntro(page);
  await page.goto("./#/init");
  await ok(page);
  await commit(page, "COMMIT");
  await ok(page);
  await commit(page, "GIT");
  await page.waitForTimeout(500);
  await expect(bubble(page)).toHaveCount(0);
  await expect(bubble(page)).toContainText("fast-forward ×1,5");
});

test("#487 animations réduites : la bulle cascade parle de bonus, sans explosion", async ({ page }) => {
  await noIntro(page);
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("./#/init");
  await ok(page);
  for (const word of ["COMMIT", "GIT", "BRANCH", "HEAD"]) await commit(page, word);
  await ok(page); // #732 la bulle « merge final » passe avant
  await expect(bubble(page)).toContainText("Ce mot relie 3 mots déjà trouvés : commite, et chaque case partagée donne un bonus.");
  await commit(page, "EG");
  await expect(page.locator(".cx-stamp.still")).toContainText("octopus merge");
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
  await seedOnce(page, { [KEY]: { init: "done", tips: ["merge"] } });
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
  await expect(term.locator(".gx-bub")).toContainText("hint: Devine le mot caché dans les cases dorées");
  await page.keyboard.press("Escape");
  await expect(term).toHaveCount(0);
  await help();
  await theme("Revoir").click();
  await page.getByRole("button", { name: "$ git init --replay" }).click();
  await expect(page).toHaveURL(/#\/init$/);
  await expect(bubble(page)).toContainText("1/9");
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
  const g2 = loadGrid("poo", 2);
  await open(page, g2);
  await expect(bubble(page)).toContainText("Niveau 2 : définitions détournées.");
  await ok(page);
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

test("en vraie partie : le premier conflit au niveau 1 montre sa bulle, une seule fois", async ({ page }) => {
  await noIntro(page);
  await seedOnce(page, { [KEY]: { init: "skipped" } });
  const g1 = loadGrid("poo", 1);
  const [w0, w1] = ordered(g1);
  await open(page, g1);
  await typeWord(page, g1, w0, "Z".repeat(w0.answer.length));
  await page.keyboard.press("Enter");
  await expect(bubble(page)).toContainText("Niveau 1 : les lettres fausses passent en rouge.");
  await ok(page);
  await typeWord(page, g1, w1, "Z".repeat(w1.answer.length));
  await page.keyboard.press("Enter");
  await page.waitForTimeout(600);
  await expect(bubble(page)).toHaveCount(0);
  await solveWord(page, g1, w0);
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

test("#459 première notion débloquée : sa bulle, une seule fois", async ({ page }) => {
  await noIntro(page);
  await seedOnce(page, { [KEY]: { init: "skipped" } });
  const g1 = loadGrid("poo", 1);
  const [w0, w1] = ordered(g1);
  await open(page, g1);
  await solveWord(page, g1, w0);
  await expect(bubble(page)).toContainText("Première notion débloquée !");
  await ok(page);
  await solveWord(page, g1, w1);
  await expect(page.locator('.tip-bubble[data-tip="notion"]')).toHaveCount(0);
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
