import { expect, test, type Page } from "@playwright/test";
import { levelIds } from "./helpers";

// #262 Un niveau de la branche git est un ensemble de grilles qui se déplie sur le git graph
const ids = levelIds("git", 1);
const res = (n = 0) => ({ best: 1000 + n, stars: 2, plays: 1 });
const done = (count: number) => Object.fromEntries(ids.slice(0, count).map((id, i) => [id, res(i)]));
const seed = (page: Page, progress: Record<string, unknown>, seen?: Record<string, unknown>) =>
  page.addInitScript(
    ([p, s]) => {
      sessionStorage.setItem("merge-conflict:intro-seen", "1");
      sessionStorage.setItem("merge-conflict:graph-drawn", "1");
      if (!sessionStorage.getItem("seeded")) {
        localStorage.setItem("merge-conflict:progress:v1", JSON.stringify(p));
        if (s) localStorage.setItem("merge-conflict:home-seen:v1", JSON.stringify(s));
        sessionStorage.setItem("seeded", "1");
      }
    },
    [progress, seen ?? null] as const,
  );
const lvl = (page: Page, n: number) => page.locator(`.gitgraph .gg-lvl[data-theme="git"][data-level="${n}"]`);

test("niveau à plusieurs grilles : anneau, grille suivante, suivante libre, niveau d'après verrouillé", async ({ page }) => {
  expect(ids.length).toBe(5);
  await seed(page, {});
  await page.goto("./#/");
  const l1 = lvl(page, 1);
  await expect(l1).toHaveAttribute("aria-expanded", "true"); // le niveau en cours est déplié
  await expect(l1).toContainText("0/5 grilles");
  await expect(l1.locator(".gg-ring .arc")).toHaveCount(5);
  await expect(l1.locator(".gg-ring .arc.on")).toHaveCount(0);
  const first = page.locator('.gitgraph a.level[data-theme="git"][data-level="1"]');
  await expect(first).toHaveCount(2); // la grille 1 et la suivante non jouée : toutes deux jouables, jamais toutes les grilles d'un coup
  await expect(first.first()).toContainText("HEAD · Jouer");
  await expect(first.first()).toHaveClass(/gg-headrow/);
  await expect(page.locator(".gg-gridlock")).toHaveCount(0); // plus de verrou dans un niveau ouvert
  await expect(first.nth(1)).toHaveAttribute("href", "#/git/1/2");
  await expect(page.locator('.gg-lvlock[data-theme="git"][data-level="2"]')).toContainText("🔒 encore 5 grilles");
  await expect(page.locator('.gitgraph a.level[href="#/git/2"]')).toHaveCount(0);
});

test("grilles jouées repliées, la suivante à jouer, le niveau d'après reste verrouillé jusqu'à la 5e", async ({ page }) => {
  await seed(page, done(2));
  await page.goto("./#/");
  await expect(lvl(page, 1)).toContainText("2/5 grilles");
  await expect(lvl(page, 1).locator(".gg-ring .arc.on")).toHaveCount(2);
  const sum = page.locator(".gg-sum");
  await expect(sum).toContainText("✓ 2 grilles jouées");
  const next = page.locator(".gitgraph a.level.next");
  await expect(next).toHaveAttribute("href", "#/git/1/3");
  await expect(next).toContainText("grille 3 · ");
  await expect(page.locator('.gg-lvlock[data-theme="git"][data-level="2"]')).toContainText("🔒 encore 3 grilles");
  await sum.click(); // on montre toutes les grilles jouées
  await expect(page.locator('.gitgraph a.level.done[data-theme="git"][data-level="1"]')).toHaveCount(2);
  await page.locator(".gg-sum").click();
  await expect(page.locator('.gitgraph a.level.done[data-theme="git"][data-level="1"]')).toHaveCount(0);

  // 4 grilles sur 5 : le niveau 2 reste verrouillé, les checks n'y changent rien
  await page.evaluate((p) => localStorage.setItem("merge-conflict:progress:v1", JSON.stringify(p)), Object.fromEntries(ids.slice(0, 4).map((id) => [id, { best: 100, stars: 3, plays: 1 }])));
  await page.reload();
  await expect(page.locator('.gg-lvlock[data-theme="git"][data-level="2"]')).toContainText("🔒 encore 1 grille");
  await page.evaluate((p) => localStorage.setItem("merge-conflict:progress:v1", JSON.stringify(p)), done(5));
  await page.reload();
  await expect(page.locator('.gg-lvlock[data-theme="git"][data-level="2"]')).toHaveCount(0);
  await expect(lvl(page, 2)).toContainText("0/5 grilles");
});

test("un clic sur l'en-tête du niveau plie et déplie ses grilles", async ({ page }) => {
  await seed(page, done(1));
  await page.goto("./#/");
  const l1 = lvl(page, 1);
  await l1.click();
  await expect(l1).toHaveAttribute("aria-expanded", "false");
  await expect(page.locator('.gitgraph a.level[data-theme="git"][data-level="1"]')).toHaveCount(0);
  await l1.click();
  await expect(l1).toHaveAttribute("aria-expanded", "true");
  await expect(page.locator('.gitgraph a.level.next[data-theme="git"]')).toHaveAttribute("href", "#/git/1/2");
});

test("ordinateur : la grille suivante est déjà choisie ; un clic sur une autre grille montre son détail, un second la lance", async ({ page }) => {
  await seed(page, done(1));
  await page.goto("./#/");
  const next = page.locator(".gitgraph a.level.next");
  await expect(next).toHaveClass(/sel/);
  await expect(page.locator(".gg-detail h3")).toContainText("Niveau 1 · grille 2 · ");
  await page.locator(".gg-sum").click();
  const g1 = page.locator('.gitgraph a.level[data-grid="1"][data-theme="git"][data-level="1"]');
  await g1.click();
  await expect(page).toHaveURL(/#\/$/); // pas de navigation au premier clic
  await expect(page.locator(".gg-detail h3")).toContainText("Niveau 1 · grille 1 · ");
  await expect(g1).toHaveAttribute("aria-current", "true");
  await g1.click();
  await expect(page).toHaveURL(/#\/git\/1$/);
  await expect(page.locator(".grid")).toBeVisible();
});

test("les 5 grilles finies : la sous-branche revient dans le niveau (merge), le message et le son", async ({ page }) => {
  await seed(page, done(5), done(4));
  await page.goto("./#/");
  await expect(lvl(page, 1)).toContainText("✓ merged 5/5");
  await expect(page.locator(".gg-toast")).toHaveText("⇄ niveau 1 mergé · 5/5 · 🔓 niveau 2 débloqué"); // un seul message
  await expect(page.locator(".gitgraph")).toHaveAttribute("data-events", /merge/);
  await expect(page.locator('.gg-lvlock[data-theme="git"][data-level="2"]')).toHaveCount(0); // le niveau 2 est ouvert
  await lvl(page, 1).click();
  await expect(page.locator(".gg-lvmerge")).toContainText("Merge niveau-1 · 5/5 grilles");
  await expect(page.locator('.gitgraph a.level.done[data-theme="git"][data-level="1"]')).toHaveCount(5);
});

test("grille 3 d'un niveau lançable par son adresse", async ({ page }) => {
  await seed(page, {});
  await page.goto("./#/git/1/3");
  await expect(page.locator(".grid")).toBeVisible();
  await expect(page).toHaveTitle(new RegExp(ids.length ? "Merge Conflict" : ""));
  await page.goto("./#/git/1/9");
  await expect(page.locator(".gitgraph")).toBeVisible(); // pas de grille 9 : retour à l'accueil
});

test("animations réduites : l'arc de la dernière grille ne s'anime pas", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await seed(page, done(2), done(1));
  await page.goto("./#/");
  const arc = lvl(page, 1).locator(".gg-ring .arc.new");
  await expect(arc).toHaveCount(1);
  expect(await arc.evaluate((el) => getComputedStyle(el).animationName)).toBe("none");
});

// #267 HEAD sur la grille à jouer
test("HEAD suit la grille suivante, passe au niveau quand il est replié, au dernier niveau quand tout est fini", async ({ page }) => {
  await seed(page, done(2));
  await page.goto("./#/");
  await expect(page.locator(".gg-headrow")).toHaveCount(1);
  await expect(page.locator(".gg-headrow")).toHaveAttribute("href", "#/git/1/3");
  await expect(page.locator(".gg-headrow")).toHaveAttribute("aria-label", "HEAD · Jouer grille 3 du niveau 1");
  await lvl(page, 1).click(); // replié : HEAD monte sur la ligne du niveau
  await expect(page.locator(".gg-headrow")).toHaveCount(1);
  await expect(lvl(page, 1)).toHaveClass(/gg-headrow/);
  await expect(lvl(page, 1).locator(".gg-headbtn")).toContainText("HEAD");
});

const shownBefore = (page: Page) => page.addInitScript(() => { if (!sessionStorage.getItem("shown")) { sessionStorage.setItem("shown", "1"); localStorage.setItem("merge-conflict:head-shown:v1", "git:1:1"); } });

test("#267 #319 animations réduites : HEAD change de ligne par un simple fondu", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await shownBefore(page);
  await seed(page, done(2), done(1));
  await page.goto("./#/");
  const head = page.locator(".gg-headrow");
  await expect(head).toHaveCount(1);
  await expect(head).toHaveClass(/gg-head-moved/);
  expect(await head.evaluate((el) => getComputedStyle(el).animationName)).toBe("hf-fade");
});

test("#319 HEAD se déplace sur la nouvelle ligne : la barre se déploie", async ({ page }) => {
  await shownBefore(page);
  await seed(page, done(2), done(1));
  await page.goto("./#/");
  const head = page.locator(".gg-headrow");
  await expect(head).toHaveClass(/gg-head-moved/);
  expect(await head.evaluate((el) => getComputedStyle(el).animationName)).toBe("gghead-bar");
});
