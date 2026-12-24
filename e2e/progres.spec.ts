import { expect, test, type Page } from "@playwright/test";
import { guessMystery, levelIds, loadGridK, open, ordered, solveWord } from "./helpers";

// #288 Toutes les branches ouvertes ont 5 grilles par niveau : ces tests suivent POO (T) et Git (C).
// Un niveau déplié ne montre que la grille suivante et celle d'après ; les grilles jouées sont repliées sous « ✓ N grilles jouées »,
// sauf quand le niveau est fini. Les tests choisissent donc des grilles visibles.
const T = "poo";
const C = "git";

// #148 Le git graph montre la progression depuis la dernière fois que l'accueil a été affiché
type P = Record<string, { best: number; stars: number; plays: number }>;
const seed = (page: Page, seen: P | null, progress: P) =>
  page.addInitScript(
    ([s, p]) => {
      sessionStorage.setItem("merge-conflict:intro-seen", "1");
      sessionStorage.setItem("merge-conflict:graph-drawn", "1"); // pas de dessin d'ouverture (#147)
      if (!sessionStorage.getItem("seeded")) {
        if (s) localStorage.setItem("merge-conflict:home-seen:v1", JSON.stringify(s));
        localStorage.setItem("merge-conflict:progress:v1", JSON.stringify(p));
        sessionStorage.setItem("seeded", "1");
      }
    },
    [seen, progress] as const,
  );
const row = (page: Page, id: string) => page.locator(`.gitgraph .gg-li:has(a.level[href="#/${id}"])`);

const res = (ids: string[], best: number, stars: number, plays = 1): P => Object.fromEntries(ids.map((id) => [id, { best, stars, plays }]));

test("après une partie finie, la rangée de la grille s'anime, pas les autres", async ({ page }) => {
  await seed(page, {}, {});
  await page.goto("./#/");
  await expect(page.locator(".gg-just")).toHaveCount(0);
  const g = loadGridK(T, 1, 2); // la grille 2 reste visible sous la grille 1 à jouer
  await open(page, g);
  await guessMystery(page, g.mystery.answer);
  for (const w of ordered(g)) await solveWord(page, g, w);
  await page.locator("dialog.end").getByRole("link", { name: "Retour à l'accueil" }).click();
  await expect(page.locator(".gitgraph")).toHaveClass(/gg-progress/);
  await expect(page.locator(".gg-just")).toHaveCount(1);
  await expect(row(page, `${T}/1/2`)).toHaveClass(/gg-just/);
  await expect(row(page, `${T}/1/2`).locator(".checks .mck.on")).toHaveCount(3);
  expect(await row(page, `${T}/1/2`).locator(".gg-node").evaluate((el) => getComputedStyle(el).animationName)).toBe("ggfill");
  expect(await row(page, `${T}/1/2`).locator(".checks .mck.on .ck").first().evaluate((el) => getComputedStyle(el).animationName)).toBe("ggck");
  await expect(page.locator(".gg-seg.gg-jseg")).toHaveCount(1);
  await expect(page.locator(".gg-just-merge, .gg-toast")).toHaveCount(0); // le niveau n'est pas fini
  // de nouveau l'accueil : rien n'a changé, rien ne s'anime
  await page.goto("./#/notions");
  await page.goto("./#/");
  await expect(page.locator(".gitgraph a.level.done")).toHaveCount(1);
  await expect(page.locator(".gg-just")).toHaveCount(0);
  await expect(page.locator(".gitgraph")).not.toHaveClass(/gg-progress/);
});

test("dernier niveau de la branche : la ligne de merge revient sur main, avec un message", async ({ page }) => {
  const before = { ...res(levelIds(T, 1), 1240, 3), ...res(levelIds(T, 2), 980, 2) };
  await seed(page, before, { ...before, ...res(levelIds(T, 3), 1120, 2) });
  await page.goto("./#/");
  await expect(page.locator(".gg-li.gg-just.gg-ev")).toHaveCount(1); // le niveau 3 vient d'être mergé (replié : tout est fini)
  const merge = page.locator(".gg-merge.gg-just-merge");
  await expect(merge).toHaveCount(1);
  await expect(merge).toContainText(`feature/${T}`);
  await expect(page.locator(".gg-seg.gg-jmerge")).not.toHaveCount(0);
  await expect(page.locator(".gg-toast")).toHaveText(`⇄ feature/${T} mergée dans main · 3/3 niveaux`);
  await expect(page.locator(".gg-toast")).toHaveCount(0, { timeout: 10_000 }); // le message s'efface
});

// La grille 2 de POO reste visible (sous la grille 1 à jouer) : on y compare trois résultats
for (const [name, now, animated] of [
  ["un check de plus", { best: 900, stars: 3, plays: 2 }, true],
  ["un nouveau record", { best: 1100, stars: 2, plays: 2 }, true],
  ["rejoué sans faire mieux", { best: 900, stars: 2, plays: 3 }, false],
  ["rejoué moins bien (le meilleur reste)", { best: 900, stars: 2, plays: 2 }, false],
] as const) {
  test(`plus de checks ou nouveau record : animé ; même résultat ou moins bien : rien (${name})`, async ({ page }) => {
    await seed(page, { [`${T}-1-2`]: { best: 900, stars: 2, plays: 1 } }, { [`${T}-1-2`]: now });
    await page.goto("./#/");
    if (animated) await expect(row(page, `${T}/1/2`)).toHaveClass(/gg-just/);
    else await expect(row(page, `${T}/1/2`)).not.toHaveClass(/gg-just/);
    await expect(page.locator(".gg-just-merge")).toHaveCount(0); // aucun niveau ne vient d'être fini
  });
}

test("premier accueil (rien d'enregistré) : pas d'animation de progression", async ({ page }) => {
  await seed(page, null, { [`${T}-1-2`]: { best: 900, stars: 2, plays: 1 } });
  await page.goto("./#/");
  await expect(page.locator(".gitgraph a.level.done")).toHaveCount(1);
  await expect(page.locator(".gg-just")).toHaveCount(0);
});

test("animations réduites : état final tout de suite", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  const before = { ...res(levelIds(T, 1), 1240, 3), ...res(levelIds(T, 2), 980, 2) };
  await seed(page, before, { ...before, ...res(levelIds(T, 3), 1120, 2) });
  await page.goto("./#/");
  const lv = page.locator(".gg-li.gg-just.gg-ev");
  await expect(lv).toHaveCount(1);
  expect(await lv.locator(".gg-node").first().evaluate((el) => getComputedStyle(el).animationName)).toBe("none");
  await expect(page.locator(".gg-merge.gg-just-merge")).toBeVisible();
});

test("avec le dessin d'ouverture (#147), la progression attend la fin du dessin", async ({ page }) => {
  const before = { [`${T}-1-2`]: { best: 1240, stars: 3, plays: 1 } };
  await page.addInitScript(([b, id]) => {
    sessionStorage.setItem("merge-conflict:intro-seen", "1");
    if (!sessionStorage.getItem("seeded")) {
      localStorage.setItem("merge-conflict:home-seen:v1", JSON.stringify(b));
      localStorage.setItem("merge-conflict:progress:v1", JSON.stringify({ ...b, [id as string]: { best: 900, stars: 1, plays: 1 } }));
      sessionStorage.setItem("seeded", "1");
    }
  }, [before, `${T}-1-3`] as const);
  await page.goto("./#/");
  await expect(page.locator(".gitgraph")).toHaveClass(/gg-motion/);
  await expect(page.locator(".gitgraph")).toHaveClass(/gg-progress/);
  expect(await page.locator(".gitgraph").evaluate((el) => el.style.getPropertyValue("--pd"))).toBe("600ms");
});
