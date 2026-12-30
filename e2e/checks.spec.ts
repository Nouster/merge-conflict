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

test("accueil : petits checks sur la carte et règles", async ({ page }) => {
  await seed(page, Object.fromEntries(Object.entries(progress).map(([k, v]) => [k.replace("poo", "git"), v])) as typeof progress);
  await page.goto("./#/");
  for (const [k, n] of [[1, 3], [2, 2], [3, 1]]) {
    const dot = page.locator(`.gg-dot[data-key="git:1:${k}"]`);
    await expect(dot).toHaveAccessibleName(new RegExp(`${n} checks? sur 3$`));
    await expect(dot.locator(".mck")).toHaveCount(3);
    await expect(dot.locator(".mck.on")).toHaveCount(n);
  }
  await expect(page.locator('.gg-dot[data-key="git:1:4"] .checks')).toHaveCount(0); // pas encore joué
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
  await expect(poo.locator(".st-row").first().getByRole("img")).toHaveAttribute("aria-label", "Grille finie : gagné, 3 erreurs max : gagné, Merge anticipé : gagné");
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
  await page.locator("dialog.end").getByRole("link", { name: "Retour aux branches" }).click();
  await expect(page.locator('.gg-dot[data-key="poo:1:1"] .mck.on')).toHaveCount(3);
});
