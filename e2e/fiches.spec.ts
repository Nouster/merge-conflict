import { expect, test } from "@playwright/test";
import { cell, guessMystery, loadGrid, open, ordered, score, selectWord, solveWord } from "./helpers";

// #22 Fiche notion par-dessus le jeu, ouverte depuis le git log (sans spoiler)
const g1 = loadGrid("poo", 1);
const W = ordered(g1);
const byAnswer = (a: string) => g1.words.find((w) => w.answer === a)!;

test("lien « git show » seulement pour les mots trouvés, qui ouvre la bonne fiche", async ({ page }) => {
  await open(page, g1);
  await expect(page.locator(".gitshow")).toHaveCount(0);
  await solveWord(page, g1, byAnswer("INTERFACE"));
  const link = page.locator(".log .gitshow");
  await expect(link).toHaveCount(1);
  await expect(link).toHaveText("git show");
  await link.click();
  const fiche = page.locator(".fiche-panel");
  await expect(fiche).toBeVisible();
  await expect(fiche.locator("h2")).toHaveText("Interface");
  for (const s of ["Définition", "Analogie", "En Java", "Pièges courants", "À retenir"]) await expect(fiche.getByRole("heading", { name: s })).toBeVisible();
  await expect(fiche.locator('pre.code[data-lang="java"] .tk-k').first()).toBeVisible();
});

test("la croix, Échap et un clic dehors ferment la fiche", async ({ page }) => {
  await open(page, g1);
  await solveWord(page, g1, byAnswer("INTERFACE"));
  const link = page.locator(".log .gitshow");
  await link.click();
  await page.getByRole("button", { name: "Fermer la fiche" }).click();
  await expect(page.locator(".fiche-overlay")).toHaveCount(0);
  await link.click();
  await page.keyboard.press("Escape");
  await expect(page.locator(".fiche-overlay")).toHaveCount(0);
  await link.click();
  await page.locator(".fiche-overlay").click({ position: { x: 5, y: 5 } });
  await expect(page.locator(".fiche-overlay")).toHaveCount(0);
});

test("« Voir la fiche » depuis la carte Le savais-tu ? (mot et merge final)", async ({ page }) => {
  await open(page, g1);
  await expect(page.locator(".fact-more")).toBeHidden();
  await solveWord(page, g1, byAnswer("CLASS"));
  await page.locator(".fact-more").click();
  await expect(page.locator(".fiche-panel h2")).toHaveText("Classe");
  await page.keyboard.press("Escape");
  await guessMystery(page, g1.mystery.answer);
  await page.locator(".fact-more").click();
  await expect(page.locator(".fiche-panel h2")).toHaveText("Abstraction");
});

test("notions voisines : verrouillées sans spoiler, puis débloquées (#255)", async ({ page }) => {
  await open(page, g1);
  await solveWord(page, g1, byAnswer("CLASS"));
  await page.locator(".log .gitshow").click();
  const graph = page.locator(".ngraph");
  // OBJECT, ATTRIBUTE, METHOD, CONSTRUCTOR : rien de trouvé → tout verrouillé, aucun mot ni titre affiché
  await expect(graph.locator(".nv-row.locked")).toHaveCount(4);
  await expect(graph).not.toContainText(/OBJECT|ATTRIBUTE|METHOD|CONSTRUCTOR|Object|Attribut|Méthode|Constructeur/);
  await page.keyboard.press("Escape");
  await solveWord(page, g1, byAnswer("ATTRIBUTE"));
  await page.locator(".log .commit").last().click();
  await page.locator(".log li").last().locator(".gitshow").click(); // commit de CLASS (le plus ancien)
  await expect(page.locator(".fiche-panel h2")).toHaveText("Classe");
  await graph.locator('.nv-row[data-mot="ATTRIBUTE"]').click();
  await expect(page.locator(".fiche-panel h2")).toHaveText("Attribut");
  await expect(page.locator(".nv-cmd")).toHaveText("$ git checkout ATTRIBUTE");
  await expect(graph.locator(".nv-row.locked")).toHaveCount(4); // CLASS trouvé, les autres voisines non
});

test("pendant la fiche, le clavier ne touche pas la grille ; la partie reprend à l'identique", async ({ page }) => {
  await open(page, g1);
  await solveWord(page, g1, W[0]);
  const before = { score: await score(page), selected: await page.locator(".cell.selected").getAttribute("data-r") };
  const target = W[1];
  await selectWord(page, g1, target);
  const selBefore = await page.locator(".cell.selected").evaluate((el) => `${el.dataset.r},${el.dataset.c}`);
  await page.locator(".log .gitshow").click();
  await page.keyboard.type("ZZZ");
  await page.keyboard.press("Backspace");
  await page.keyboard.press("Escape");
  await expect(page.locator(".fiche-overlay")).toHaveCount(0);
  expect(await page.locator(`.cell[data-r] .letter`).evaluateAll((els) => els.map((e) => e.textContent).join(""))).not.toContain("Z");
  expect(await page.locator(".cell.selected").evaluate((el) => `${el.dataset.r},${el.dataset.c}`)).toBe(selBefore);
  expect(await score(page)).toBe(before.score);
  // et la saisie fonctionne de nouveau
  await page.keyboard.type(target.answer[0]);
  await expect(cell(page, target.row, target.col).locator(".letter")).toHaveText(target.answer[0]);
});

test("toutes les fiches des mots trouvés s'ouvrent depuis le git log", async ({ page }) => {
  await open(page, g1);
  for (const w of W.slice(0, -1)) await solveWord(page, g1, w); // #723 grille finie, la pull request couvre le git log
  await expect(page.locator(".log .gitshow")).toHaveCount(g1.words.length - 1);
  for (let i = 0; i < g1.words.length - 1; i++) {
    if (i) await page.locator(".log .commit").nth(i).click(); // #711 une seule carte ouverte, la première au départ
    await page.locator(".log .gitshow").nth(i).click();
    await expect(page.locator(".fiche-panel h2")).not.toBeEmpty();
    await expect(page.locator(".fiche-panel pre.code")).toBeVisible();
    await page.keyboard.press("Escape");
  }
});
