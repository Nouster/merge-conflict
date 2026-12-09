import { expect, test, type Page } from "@playwright/test";
import { guessMystery, loadGrid, open, ordered, singleGridThemes, solveWord } from "./helpers";

// Les niveaux à plusieurs grilles (#262) ont leur propre accueil ; ces tests suivent des branches à une grille par niveau.
const [T, C] = singleGridThemes();
test.skip(!T || !C, "il faut deux branches à une grille par niveau");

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

test("après une partie finie, la rangée du niveau s'anime, pas les autres", async ({ page }) => {
  await seed(page, {}, {});
  await page.goto("./#/");
  await expect(page.locator(".gg-just")).toHaveCount(0);
  const g = loadGrid(T, 1);
  await open(page, g);
  await guessMystery(page, g.mystery.answer);
  for (const w of ordered(g)) await solveWord(page, g, w);
  await page.locator("dialog.end").getByRole("link", { name: "Accueil" }).click();
  await expect(page.locator(".gitgraph")).toHaveClass(/gg-progress/);
  await expect(page.locator(".gg-just")).toHaveCount(1);
  await expect(row(page, `${T}/1`)).toHaveClass(/gg-just/);
  await expect(row(page, `${T}/1`).locator(".checks .mck.on")).toHaveCount(3);
  expect(await row(page, `${T}/1`).locator(".gg-node").evaluate((el) => getComputedStyle(el).animationName)).toBe("ggfill");
  expect(await row(page, `${T}/1`).locator(".checks .mck.on .ck").first().evaluate((el) => getComputedStyle(el).animationName)).toBe("ggck");
  await expect(page.locator(".gg-seg.gg-jseg")).toHaveCount(1);
  await expect(page.locator(".gg-just-merge, .gg-toast")).toHaveCount(0); // la branche n'est pas finie
  // de nouveau l'accueil : rien n'a changé, rien ne s'anime
  await page.goto("./#/notions");
  await page.goto("./#/");
  await expect(page.locator(".gitgraph a.level.done")).toHaveCount(1);
  await expect(page.locator(".gg-just")).toHaveCount(0);
  await expect(page.locator(".gitgraph")).not.toHaveClass(/gg-progress/);
});

test("dernier niveau de la branche : la ligne de merge revient sur main, avec un message", async ({ page }) => {
  const before = { [`${T}-1`]: { best: 1240, stars: 3, plays: 1 }, [`${T}-2`]: { best: 980, stars: 2, plays: 1 } };
  await seed(page, before, { ...before, [`${T}-3`]: { best: 1120, stars: 2, plays: 1 } });
  await page.goto("./#/");
  await expect(row(page, `${T}/3`)).toHaveClass(/gg-just/);
  const merge = page.locator(".gg-merge.gg-just-merge");
  await expect(merge).toHaveCount(1);
  await expect(merge).toContainText(`feature/${T}`);
  await expect(page.locator(".gg-seg.gg-jmerge")).toHaveCount(1);
  await expect(page.locator(".gg-toast")).toHaveText(`⇄ feature/${T} mergée dans main · 3/3 niveaux`);
  await expect(page.locator(".gg-toast")).toHaveCount(0, { timeout: 10_000 }); // le message s'efface
});

test("plus de checks ou nouveau record : animé ; même résultat ou moins bien : rien", async ({ page }) => {
  const before = { [`${T}-1`]: { best: 900, stars: 2, plays: 1 }, [`${T}-2`]: { best: 980, stars: 2, plays: 1 }, [`${C}-1`]: { best: 700, stars: 1, plays: 1 } };
  await seed(page, before, {
    [`${T}-1`]: { best: 900, stars: 3, plays: 2 }, // un check de plus
    [`${T}-2`]: { best: 1100, stars: 2, plays: 2 }, // nouveau record
    [`${C}-1`]: { best: 700, stars: 1, plays: 3 }, // rejoué sans faire mieux
  });
  await page.goto("./#/");
  await expect(row(page, `${T}/1`)).toHaveClass(/gg-just/);
  await expect(row(page, `${T}/2`)).toHaveClass(/gg-just/);
  await expect(row(page, `${C}/1`)).not.toHaveClass(/gg-just/);
  await expect(page.locator(".gg-just-merge")).toHaveCount(0); // poo n'est pas finie
});

test("premier accueil (rien d'enregistré) : pas d'animation de progression", async ({ page }) => {
  await seed(page, null, { [`${T}-1`]: { best: 900, stars: 2, plays: 1 } });
  await page.goto("./#/");
  await expect(page.locator(".gitgraph a.level.done")).toHaveCount(1);
  await expect(page.locator(".gg-just")).toHaveCount(0);
});

test("animations réduites : état final tout de suite", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  const before = { [`${T}-1`]: { best: 1240, stars: 3, plays: 1 }, [`${T}-2`]: { best: 980, stars: 2, plays: 1 } };
  await seed(page, before, { ...before, [`${T}-3`]: { best: 1120, stars: 2, plays: 1 } });
  await page.goto("./#/");
  await expect(row(page, `${T}/3`)).toHaveClass(/gg-just/);
  expect(await row(page, `${T}/3`).locator(".gg-node").evaluate((el) => getComputedStyle(el).animationName)).toBe("none");
  await expect(row(page, `${T}/3`).locator(".gg-rec")).toHaveText("record 1120");
  await expect(page.locator(".gg-merge.gg-just-merge")).toBeVisible();
});

test("avec le dessin d'ouverture (#147), la progression attend la fin du dessin", async ({ page }) => {
  const before = { [`${T}-1`]: { best: 1240, stars: 3, plays: 1 } };
  await page.addInitScript(([b, id]) => {
    sessionStorage.setItem("merge-conflict:intro-seen", "1");
    if (!sessionStorage.getItem("seeded")) {
      localStorage.setItem("merge-conflict:home-seen:v1", JSON.stringify(b));
      localStorage.setItem("merge-conflict:progress:v1", JSON.stringify({ ...b, [id as string]: { best: 900, stars: 1, plays: 1 } }));
      sessionStorage.setItem("seeded", "1");
    }
  }, [before, `${T}-2`] as const);
  await page.goto("./#/");
  await expect(page.locator(".gitgraph")).toHaveClass(/gg-draw/);
  await expect(page.locator(".gitgraph")).toHaveClass(/gg-progress/);
  expect(await page.locator(".gitgraph").evaluate((el) => el.style.getPropertyValue("--pd"))).toBe("1500ms");
});
