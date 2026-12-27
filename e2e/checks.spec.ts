import { expect, test, type Page } from "@playwright/test";
import { everyGrid, guessMystery, loadGrid, open, ordered, solveWord } from "./helpers";

// #146 Les étoiles deviennent des checks partout ; la progression enregistrée reste un nombre de 0 à 3
const progress = { "poo-1": { best: 1240, stars: 3, plays: 2 }, "poo-1-2": { best: 980, stars: 2, plays: 1 }, "poo-1-3": { best: 700, stars: 1, plays: 1 } };
// le profil compte une grille par niveau (la grille 1) : la même progression, sur trois niveaux
const profileProgress = { "poo-1": { best: 1240, stars: 3, plays: 2 }, "poo-2": { best: 980, stars: 2, plays: 1 }, "poo-3": { best: 700, stars: 1, plays: 1 } };
const seed = (page: Page, p = progress) =>
  page.addInitScript((p) => {
    sessionStorage.setItem("merge-conflict:intro-seen", "1");
    localStorage.setItem("merge-conflict:progress:v1", JSON.stringify(p));
  }, p);

const noStar = async (page: Page, where: string) => {
  // #550 Le bouton d'examen garde sa propre ★ : il apparaît dès la première grille de 32 mots
  await page.locator(".exam-star").evaluateAll((els) => els.forEach((e) => e.remove()));
  const text = await page.locator("body").innerText();
  expect(text, where).not.toMatch(/[★☆]|[ée]toile/i);
  const labels = await page.locator("[aria-label], [title]").evaluateAll((els) => els.map((e) => `${e.getAttribute("aria-label") ?? ""} ${e.getAttribute("title") ?? ""}`).join(" "));
  expect(labels, where).not.toMatch(/[★☆]|[ée]toile/i);
};

test("accueil : petits checks sur le git graph, détail du niveau et règles", async ({ page }) => {
  await seed(page, Object.fromEntries(Object.entries(progress).map(([k, v]) => [k.replace("poo", "git"), v])) as typeof progress);
  await page.goto("./#/");
  await page.locator(".gg-sum").click(); // #262 la grille déjà jouée du niveau Git sont repliées sous « ✓ 3 grilles jouées » (#288 le test ne dépend plus du nombre de grilles des autres branches)
  for (const [id, n] of [["git/1", 3], ["git/1/2", 2], ["git/1/3", 1]] as const) {
    const row = page.locator(`.gitgraph a.level[href="#/${id}"] .checks`);
    await expect(row).toHaveAttribute("aria-label", `${n} check${n > 1 ? "s" : ""} sur 3`);
    await expect(row.locator(".mck")).toHaveCount(3);
    await expect(row.locator(".mck.on")).toHaveCount(n);
    await expect(row.locator(".mck.on svg.ck path")).toHaveCount(n);
  }
  await expect(page.locator('.gitgraph a.level[href="#/git/1/4"] .checks')).toHaveCount(0); // pas encore joué
  // panneau de détail (ordinateur)
  await page.locator('.gitgraph a.level[href="#/git/1/2"]').click();
  await expect(page.locator(".gg-detail")).toContainText("2/3 checks · record 980 · 1 partie");
  await expect(page.locator(".gg-detail .checks .mck.on")).toHaveCount(2);
  // règles (#174 dans git help)
  await page.locator(".appnav .ab-me").click(); // #300 git help est dans le menu de l'avatar
  await page.getByRole("menuitem", { name: "git help" }).click();
  await page.getByRole("button", { name: /^Progresser/ }).click();
  await expect(page.locator("#gh-progresser")).toContainText("Checks : grille finie, 2 erreurs au plus (3 sur une grille de plus de 20 mots), merge trouvé avant le dernier mot.");
  await page.getByRole("button", { name: "Fermer git help" }).click();
  await noStar(page, "accueil");
});

test("profil : checks au lieu d'étoiles, progression enregistrée inchangée", async ({ page }) => {
  await seed(page, profileProgress);
  await page.goto("./#/stats");
  await expect(page.locator(".st-count")).toContainText(`6/${everyGrid().length * 3} checks`);
  const poo = page.locator('.st-item[data-theme="poo"]');
  await poo.locator(".st-br").click();
  await expect(poo.locator(".st-row").first().getByRole("img")).toHaveAttribute("aria-label", "3 checks sur 3");
  await noStar(page, "profil");
  expect(JSON.parse((await page.evaluate(() => localStorage.getItem("merge-conflict:progress:v1")))!)).toEqual(profileProgress);
});

test("partie et écran de fin : aucune étoile, et le nombre de checks est enregistré tel quel", async ({ page }) => {
  await page.addInitScript(() => sessionStorage.setItem("merge-conflict:intro-seen", "1"));
  const g = loadGrid("poo", 1);
  await open(page, g);
  await expect(page.locator(".side")).not.toContainText("Checks :");
  await noStar(page, "grille");
  await guessMystery(page, g.mystery.answer);
  for (const w of ordered(g)) await solveWord(page, g, w);
  await expect(page.locator("dialog.end")).toBeVisible(); // #481 après la cascade du dernier mot
  await expect(page.locator("dialog.end .end-count")).toHaveText("3/3");
  await noStar(page, "fin");
  const saved = JSON.parse((await page.evaluate(() => localStorage.getItem("merge-conflict:progress:v1")))!);
  expect(saved["poo-1"].stars).toBe(3);
  await page.locator("dialog.end").getByRole("link", { name: "Retour à l'accueil" }).click();
  await expect(page.locator('.gitgraph a.level[href="#/poo/1"] .checks .mck.on')).toHaveCount(3);
});
