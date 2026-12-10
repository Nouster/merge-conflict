import { expect, test, type Page } from "@playwright/test";
import { allGrids, guessMystery, loadGrid, open, ordered, singleGridThemes, solveWord } from "./helpers";

// #146 Les étoiles deviennent des checks partout ; la progression enregistrée reste un nombre de 0 à 3
const [T] = singleGridThemes(); // une branche qui garde une ligne par niveau
const progress = { "poo-1": { best: 1240, stars: 3, plays: 2 }, [`${T}-2`]: { best: 980, stars: 2, plays: 1 }, [`${T}-1`]: { best: 700, stars: 1, plays: 1 } };
const seed = (page: Page) =>
  page.addInitScript((p) => {
    sessionStorage.setItem("merge-conflict:intro-seen", "1");
    localStorage.setItem("merge-conflict:progress:v1", JSON.stringify(p));
  }, progress);

const noStar = async (page: Page, where: string) => {
  const text = await page.locator("body").innerText();
  expect(text, where).not.toMatch(/[★☆]|[ée]toile/i);
  const labels = await page.locator("[aria-label], [title]").evaluateAll((els) => els.map((e) => `${e.getAttribute("aria-label") ?? ""} ${e.getAttribute("title") ?? ""}`).join(" "));
  expect(labels, where).not.toMatch(/[★☆]|[ée]toile/i);
};

test("accueil : petits checks sur le git graph, détail du niveau et règles", async ({ page }) => {
  await seed(page);
  await page.goto("./#/");
  await page.locator(".gg-sum").click(); // #262 la grille déjà jouée du niveau POO est repliée sous « ✓ 1 grille jouée » (la branche T garde une ligne par niveau)
  for (const [id, n] of [["poo/1", 3], [`${T}/2`, 2], [`${T}/1`, 1]] as const) {
    const row = page.locator(`.gitgraph a.level[href="#/${id}"] .checks`);
    await expect(row).toHaveAttribute("aria-label", `${n} check${n > 1 ? "s" : ""} sur 3`);
    await expect(row.locator(".mck")).toHaveCount(3);
    await expect(row.locator(".mck.on")).toHaveCount(n);
    await expect(row.locator(".mck.on svg.ck path")).toHaveCount(n);
  }
  await expect(page.locator(`.gitgraph a.level[href="#/${T}/3"] .checks`)).toHaveCount(0); // pas encore joué
  // panneau de détail (ordinateur)
  await page.locator(`.gitgraph a.level[href="#/${T}/2"]`).click();
  await expect(page.locator(".gg-detail")).toContainText("2/3 checks · record 980 · 1 partie");
  await expect(page.locator(".gg-detail .checks .mck.on")).toHaveCount(2);
  // règles (#174 dans git help)
  await page.getByRole("button", { name: "git help : règles du jeu" }).click();
  await page.locator('.gh-cmd[data-help="checks"]').click();
  await expect(page.locator("#gh-checks")).toContainText("grille-finie, max-2-erreurs et merge-anticipe (merge final trouvé avant d'avoir validé tous les mots)");
  await page.getByRole("button", { name: "Fermer git help" }).click();
  await noStar(page, "accueil");
});

test("profil : checks au lieu d'étoiles, progression enregistrée inchangée", async ({ page }) => {
  await seed(page);
  await page.goto("./#/profil");
  const tile = page.locator(".pf-tile.t-stars");
  await expect(tile.locator("strong")).toHaveText(`6/${allGrids().length * 3}`);
  await expect(tile).toContainText("checks");
  await expect(page.locator('.pf-crow[data-theme="poo"] .pf-sq').first()).toHaveAttribute("aria-label", "feature/poo niveau 1 : 3 checks sur 3");
  await noStar(page, "profil");
  expect(JSON.parse((await page.evaluate(() => localStorage.getItem("merge-conflict:progress:v1")))!)).toEqual(progress);
});

test("partie et écran de fin : aucune étoile, et le nombre de checks est enregistré tel quel", async ({ page }) => {
  await page.addInitScript(() => sessionStorage.setItem("merge-conflict:intro-seen", "1"));
  const g = loadGrid("poo", 1);
  await open(page, g);
  await expect(page.locator(".stars-rules")).toContainText("Checks : grille finie");
  await noStar(page, "grille");
  await guessMystery(page, g.mystery.answer);
  for (const w of ordered(g)) await solveWord(page, g, w);
  await expect(page.locator("dialog.end .ci-pill")).toHaveText("3/3 checks");
  await noStar(page, "fin");
  const saved = JSON.parse((await page.evaluate(() => localStorage.getItem("merge-conflict:progress:v1")))!);
  expect(saved["poo-1"].stars).toBe(3);
  await page.locator("dialog.end").getByRole("link", { name: "Accueil" }).click();
  await page.locator(".gg-sum").click();
  await expect(page.locator('.gitgraph a.level[href="#/poo/1"] .checks .mck.on')).toHaveCount(3);
});
