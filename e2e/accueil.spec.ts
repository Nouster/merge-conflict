import { expect, test } from "@playwright/test";
import { allGrids, levelIds, loadGrid } from "./helpers";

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
  await expect(first).toHaveAttribute("href", "#/poo/1");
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
  await expect(detail.locator("h3")).toHaveText(/^Niveau 1 · (grille 1 · )?Les fondations$/);
  await expect(detail.getByRole("link", { name: /Jouer/ })).toHaveAttribute("href", "#/poo/1");

  // Une branche dont le niveau 2 tient encore en une seule grille (les branches à 5 grilles par niveau le verrouillent)
  const niveau2 = page.locator('.gitgraph a.level:not(.sgrid)[href$="/2"]').first();
  const theme = (await niveau2.getAttribute("data-theme"))!;
  await niveau2.click();
  await expect(page).toHaveURL(/#\/$/);                      // pas de navigation au premier clic
  await expect(niveau2).toHaveClass(/sel/);
  await expect(niveau2).toHaveAttribute("aria-current", "true");
  await expect(detail.locator("h3")).toHaveText(`Niveau 2 · ${loadGrid(theme, 2).title}`);
  await expect(detail).toContainText(`feature/${theme}`);
  await niveau2.click();                                          // second clic : on joue
  await expect(page).toHaveURL(new RegExp(`#/${theme}/2$`));
  await expect(page.locator(".grid")).toBeVisible();
});

test("ordinateur : bouton du panneau et clavier (Entrée pour choisir, Entrée pour jouer)", async ({ page }) => {
  await seed(page, {});
  await page.goto("./#/");
  // Une branche dont le niveau 3 tient encore en une seule grille (les branches à 5 grilles par niveau le verrouillent)
  const niveau3 = page.locator('.gitgraph a.level:not(.sgrid)[href$="/3"]').first();
  const theme = (await niveau3.getAttribute("data-theme"))!;
  await niveau3.focus();
  await page.keyboard.press("Enter");
  await expect(page.locator(".gg-detail h3")).toHaveText(`Niveau 3 · ${loadGrid(theme, 3).title}`);
  await expect(page).toHaveURL(/#\/$/);
  await page.keyboard.press("Enter");
  await expect(page).toHaveURL(new RegExp(`#/${theme}/3$`));

  await page.goto("./#/");
  await page.locator(`.gitgraph a.level[href="#/${theme}/1"]`).click();
  await page.locator(".gg-detail .gg-play").click();
  await expect(page).toHaveURL(new RegExp(`#/${theme}/1$`));
});

test("#267 HEAD marque ce qu'il reste à jouer, un seul marqueur, y compris quand tout est fini", async ({ page }) => {
  await seed(page, {});
  await page.goto("./#/");
  await expect(page.locator(".gg-headrow")).toHaveCount(1);
  await expect(page.locator(".gg-headrow .gg-headbtn")).toHaveText("HEAD · Jouer ▸");
  await expect(page.locator(".gg-headrow")).toHaveAttribute("aria-label", /^HEAD · Jouer grille 1 du niveau 1$/);
  await expect(page.locator(".gg-pill.gg-head, .gg-go")).toHaveCount(0); // l'ancienne pastille HEAD et les pastilles dorées ont disparu
  const bg = await page.locator(".gg-headrow").evaluate((el) => getComputedStyle(el).backgroundColor);
  expect(bg).toBe("rgba(230, 237, 243, 0.08)");
});

// #147 Le git graph se dessine à l'ouverture, une fois par visite
test("#147 le graph se dessine à la première ouverture de la visite, pas à la suivante", async ({ page }) => {
  await seed(page, { "poo-1": { best: 900, stars: 2, plays: 1 } });
  await page.goto("./#/");
  const graph = page.locator(".gitgraph");
  await expect(graph).toHaveClass(/gg-draw/);
  await expect(graph.locator(".gg-trunk")).toHaveCount(1);
  // chaque ligne part après la précédente
  const delays = await graph.locator(".gg-list > li").evaluateAll((els) => els.map((el) => parseInt((el as HTMLElement).style.getPropertyValue("--dl"))));
  expect(delays[0]).toBe(0);
  for (let i = 1; i < delays.length; i++) expect(delays[i]).toBeGreaterThan(delays[i - 1]);
  expect(delays[delays.length - 1]).toBeLessThanOrEqual(1200);
  // les niveaux pas encore joués restent en pointillés
  expect(await graph.locator(".gg-seg.gg-dash").count()).toBeGreaterThan(0);
  // retour à l'accueil dans la même visite : pas de nouveau dessin
  await page.goto("./#/notions");
  await page.goto("./#/");
  await expect(page.locator(".gitgraph")).not.toHaveClass(/gg-draw/);
  await page.reload();
  await expect(page.locator(".gitgraph")).not.toHaveClass(/gg-draw/);
});

test("#147 animations réduites : le graph s'affiche directement", async ({ page }) => {
  await seed(page, {});
  await page.addInitScript(() => localStorage.setItem("merge-conflict:settings:v1", JSON.stringify({ reducedMotion: true })));
  await page.goto("./#/");
  await expect(page.locator(".gitgraph a.level").first()).toBeVisible();
  await expect(page.locator(".gitgraph")).not.toHaveClass(/gg-draw/);
});

test("#147 pendant l'intro, le dessin attend", async ({ page }) => {
  await page.goto("./?intro#/");
  await expect(page.locator(".intro")).toBeVisible();
  const state = await page.locator(".gitgraph.gg-draw .gg-trunk").evaluate((el) => getComputedStyle(el).animationPlayState);
  expect(state).toBe("paused");
  await page.locator(".iskip").click();
  await expect(page.locator(".intro")).toHaveCount(0);
  expect(await page.locator(".gitgraph.gg-draw .gg-trunk").evaluate((el) => getComputedStyle(el).animationPlayState)).toBe("running");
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
