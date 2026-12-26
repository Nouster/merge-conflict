import { expect, test } from "@playwright/test";
import { allGrids, levelIds, loadGrid, loadGridK } from "./helpers";

// #80 Accueil en git graph
const seed = (page: import("@playwright/test").Page, progress: Record<string, unknown>) =>
  page.addInitScript((p) => {
    sessionStorage.setItem("merge-conflict:intro-seen", "1");
    localStorage.setItem("merge-conflict:progress:v1", JSON.stringify(p));
  }, progress);

test("un commit (lien) par grille jouable, tout à jouer pour un nouveau joueur", async ({ page }) => {
  await seed(page, {});
  await page.goto("./#/");
  // une ligne par niveau (un anneau pour un niveau à plusieurs grilles, un verrou pour un niveau pas encore ouvert)
  await expect(page.locator(".gitgraph .gg-row[data-level]:not([data-grid])")).toHaveCount(allGrids().length);
  await expect(page.locator(".gitgraph a.level.done")).toHaveCount(0);
  await expect(page.locator(".gg-merge")).toHaveCount(0);
  const first = page.locator(".gitgraph a.level.next");
  await expect(first).toHaveCount(1);
  await expect(first).toContainText(/(niveau|grille) 1 · /);
  await expect(first).toContainText("HEAD · Jouer");
  await expect(page.locator(".gg-headrow")).toHaveCount(1); // un seul marqueur HEAD
  await expect(first).toHaveAttribute("href", "#/git/1");
  await expect(page.locator(".gg-lines")).toHaveAttribute("aria-hidden", "true");
});

test("niveaux finis, merge de la branche et prochain niveau à jouer", async ({ page }) => {
  await seed(page, {
    ...Object.fromEntries([1, 2, 3].flatMap((l) => levelIds("poo", l).map((id, i) => [id, { best: l === 1 ? 1615 - i : 980 + l, stars: l === 1 ? 3 : 2, plays: 1 }]))),
    ...Object.fromEntries(levelIds("git", 1).map((id) => [id, { best: 1120, stars: 2, plays: 1 }])),
  });
  await page.goto("./#/");
  await expect(page.locator('.gitgraph a.level.done[data-theme="poo"]')).toHaveCount(0); // les trois niveaux de poo, entièrement finis, restent repliés
  await expect(page.locator('.gitgraph .gg-lvl[data-theme="poo"][data-level="1"]')).toContainText("✓ merged");
  await page.locator('.gitgraph .gg-lvl[data-theme="poo"][data-level="1"]').click();
  const poo1 = page.locator('.gitgraph a.level[href="#/poo/1"]');
  await expect(poo1).toContainText("record 1615");
  await expect(poo1.locator(".checks .mck.on")).toHaveCount(3); // #146 des checks à la place des étoiles
  const merge = page.locator(".gg-merge");
  await expect(merge).toHaveCount(1);
  await expect(merge).toContainText("feature/poo");
  await expect(merge).toContainText("✓ merged");
  const next = page.locator(".gitgraph a.level.next");
  await expect(next).toHaveAttribute("href", "#/git/2"); // Git niveau 1 fini : le niveau 2 est le prochain
  await expect(next).toContainText("HEAD · Jouer");
  await next.click();
  await expect(page).toHaveURL(/#\/git\/2$/);
  await expect(page.locator(".grid")).toBeVisible();
});

// #81 HEAD et panneau de détail
test("ordinateur : le prochain niveau est sélectionné, un clic montre le détail, un second clic lance", async ({ page }) => {
  await seed(page, {});
  await page.goto("./#/");
  const detail = page.locator(".gg-detail");
  await expect(detail).toBeVisible();
  await expect(detail.locator("h3")).toHaveText(`Niveau 1 · grille 1 · ${loadGridK("git", 1, 1).title}`);
  await expect(detail.getByRole("link", { name: /Jouer/ })).toHaveAttribute("href", "#/git/1");

  // #288 une grille d'un niveau à plusieurs grilles : le premier clic la choisit, le second la lance
  const row = page.locator('.gitgraph a.level[href="#/git/1/2"]');
  await row.click();
  await expect(page).toHaveURL(/#\/$/);                      // pas de navigation au premier clic
  await expect(row).toHaveClass(/sel/);
  await expect(row).toHaveAttribute("aria-current", "true");
  await expect(detail.locator("h3")).toHaveText(`Niveau 1 · grille 2 · ${loadGridK("git", 1, 2).title}`);
  await expect(detail).toContainText("feature/git");
  await row.click();                                              // second clic : on joue
  await expect(page).toHaveURL(/#\/git\/1\/2$/);
  await expect(page.locator(".grid")).toBeVisible();
});

test("ordinateur : bouton du panneau et clavier (Entrée pour choisir, Entrée pour jouer)", async ({ page }) => {
  await seed(page, Object.fromEntries([...levelIds("git", 1), ...levelIds("git", 2)].map((id) => [id, { best: 900, stars: 2, plays: 1 }])));
  await page.goto("./#/");
  // #288 niveau 3 ouvert (les niveaux 1 et 2 sont finis) : on choisit la grille 2 au clavier
  const g2 = page.locator('.gitgraph a.level[href="#/git/3/2"]');
  await g2.focus();
  await page.keyboard.press("Enter");
  await expect(page.locator(".gg-detail h3")).toHaveText(`Niveau 3 · grille 2 · ${loadGridK("git", 3, 2).title}`);
  await expect(page).toHaveURL(/#\/$/);
  await page.keyboard.press("Enter");
  await expect(page).toHaveURL(/#\/git\/3\/2$/);
  await expect(page.locator(".game")).toBeVisible(); // partie lancée : HEAD est enregistré avant de quitter l'écran

  await page.goto("./#/");
  await page.reload();
  // #319 HEAD est sur la grille jouée en dernier, déjà choisie : on prend une autre grille pour passer par le bouton du panneau
  await page.locator('.gitgraph a.level[href="#/git/3"]').click();
  await page.locator(".gg-detail .gg-play").click();
  await expect(page).toHaveURL(/#\/git\/3$/);
});

test("#267 HEAD marque ce qu'il reste à jouer, un seul marqueur, y compris quand tout est fini", async ({ page }) => {
  await seed(page, {});
  await page.goto("./#/");
  await expect(page.locator(".gg-headrow")).toHaveCount(1);
  await expect(page.locator(".gg-headrow .gg-headbtn")).toHaveText("HEAD · Jouer ▸");
  await expect(page.locator(".gg-headrow")).toHaveAttribute("aria-label", /^HEAD · Jouer grille 1 du niveau 1$/);
  await expect(page.locator(".gg-pill.gg-head, .gg-go")).toHaveCount(0); // l'ancienne pastille HEAD et les pastilles dorées ont disparu
  const bg = await page.locator(".gg-headrow").evaluate((el) => getComputedStyle(el).backgroundColor);
  expect(bg).toBe("rgba(0, 0, 0, 0)"); // #311 : plus de cadre translucide autour de la ligne HEAD
});

const MOTION = /(^| )gg-motion( |$)/;
const toGraph = (page: import("@playwright/test").Page) => page.locator(".gitgraph").evaluate((el) => el.scrollIntoView({ block: "start" }));

// #147 #331 Le git graph s'ouvre en animation (Motion), une fois par visite
test("#331 le graph s'ouvre en animation à la première ouverture de la visite, pas à la suivante", async ({ page }) => {
  await seed(page, { "poo-1": { best: 900, stars: 2, plays: 1 } });
  await page.goto("./#/");
  const graph = page.locator(".gitgraph");
  await expect(graph).toHaveClass(MOTION);
  await expect(graph.locator(".gg-trunk")).toHaveCount(1);
  // les niveaux pas encore joués restent en pointillés
  expect(await graph.locator(".gg-seg.gg-dash").count()).toBeGreaterThan(0);
  // retour à l'accueil dans la même visite : pas de nouvelle ouverture
  await page.goto("./#/notions");
  await page.goto("./#/");
  await expect(page.locator(".gitgraph")).not.toHaveClass(MOTION);
  await page.reload();
  await expect(page.locator(".gitgraph")).not.toHaveClass(MOTION);
});

// #470 à l'arrivée, sans défiler, les premières lignes sont là ; celles d'en dessous attendent
const clipOf = (page: import("@playwright/test").Page) => page.locator(".gitgraph .gg-trunk").evaluate((el) => getComputedStyle(el).clipPath);
const lastRowOpacity = (page: import("@playwright/test").Page) => page.locator(".gitgraph .gg-row > .gg-txt").last().evaluate((el) => getComputedStyle(el).opacity);
for (const [nom, url] of [["", "./#/"], ["derrière l'intro, ", "./?intro#/"]] as const)
  test(`#470 ${nom}les premières lignes sont là sans défiler, la suite au défilement`, async ({ page }) => {
    if (!nom) await seed(page, {});
    await page.goto(url);
    const graph = page.locator(".gitgraph");
    await expect(graph.locator(".gg-row.gg-in > .gg-txt").first()).toHaveCSS("opacity", "1");
    expect(await graph.locator(".gg-row.gg-in").count()).toBeGreaterThanOrEqual(3);
    expect(await clipOf(page)).not.toContain("100%");
    expect(await lastRowOpacity(page)).toBe("0");
    if (url.includes("intro")) await page.locator(".intro .iplay").click();
    await expect(page.locator(".intro")).toHaveCount(0);
    await expect(graph).toHaveClass(MOTION); // #333 le clic qui ferme l'intro ne passe pas la suite
    await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight));
    await expect.poll(() => lastRowOpacity(page)).toBe("1");
  });

test("#331 un clic pose tout le graph tout de suite", async ({ page }) => {
  await seed(page, { "poo-1": { best: 900, stars: 2, plays: 1 } });
  await page.goto("./#/");
  const graph = page.locator(".gitgraph");
  await expect(graph).toHaveClass(MOTION);
  await toGraph(page);
  await page.mouse.click(5, 5);
  await expect(graph).not.toHaveClass(MOTION, { timeout: 5000 });
  await expect(graph.locator(".gg-row > .gg-node").first()).toBeVisible();
});

test("#331 avec « réduire les animations », le graph apparaît tout de suite", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await seed(page, { "poo-1": { best: 900, stars: 2, plays: 1 } });
  await page.goto("./#/");
  const graph = page.locator(".gitgraph");
  await toGraph(page);
  await expect(graph).not.toHaveClass(MOTION, { timeout: 2000 });
  await expect(graph.locator(".gg-trunk")).toBeVisible();
  expect(await graph.locator(".gg-trunk").evaluate((el) => getComputedStyle(el).clipPath)).not.toContain("100%");
});

// #166 Le jeu ne renvoie plus vers le dépôt GitHub
test("#166 #244 l'accueil n'a plus de lien vers le dépôt, ni de pied de page avec le nombre de grilles", async ({ page }) => {
  await seed(page, {});
  await page.goto("./#/");
  await expect(page.locator(".gitgraph")).toBeVisible();
  await expect(page.locator("footer")).toHaveCount(0);
  await expect(page.locator(".hero")).not.toContainText(/\d+ grilles/);
  await expect(page.locator('a[href*="github.com"]')).toHaveCount(0);
});
