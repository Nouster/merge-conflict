import { expect, test, type Page } from "@playwright/test";
import { loadGrid, open, ordered, solveWord, typeWord } from "./helpers";

// #103 Le pseudo du joueur comme auteur, à la place de « toi »
const as = (page: Page, name?: string) =>
  page.addInitScript((n) => {
    sessionStorage.setItem("merge-conflict:intro-seen", "1");
    if (n) localStorage.setItem("merge-conflict:profile:v1", JSON.stringify({ name: n }));
  }, name);

test("par défaut : ghost partout", async ({ page }) => {
  await as(page);
  await page.goto("./#/");
  await expect(page.locator(".markers .theirs")).toHaveText(">>>>>>> feature/ghost");
  const g = loadGrid("poo", 1);
  await open(page, g);
  await solveWord(page, g, ordered(g)[0]);
  await expect(page.locator(".log .author").first()).toHaveText("Author: ghost");
});

test("avec un pseudo : commits signés, marqueurs de conflit et accueil à son nom", async ({ page }) => {
  await as(page, "Zoé Martin");
  await page.goto("./#/");
  await expect(page.locator(".markers .theirs")).toHaveText(">>>>>>> feature/Zoe-Martin");

  const g = loadGrid("poo", 2);
  const [a, b] = ordered(g);
  await open(page, g);
  await solveWord(page, g, a);
  await expect(page.locator(".log .author").first()).toHaveText("Author: Zoé Martin");
  await expect(page.locator(".log .author .avatar").first()).toBeVisible();

  await typeWord(page, g, b, b.answer.slice(0, -1) + (b.answer.endsWith("Z") ? "Y" : "Z"));
  await page.keyboard.press("Enter");
  await expect(page.locator(".cf-mark.theirs")).toHaveText(">>>>>>> Zoé Martin");
});

test("profil : l'aperçu git log --author suit le pseudo tapé", async ({ page }) => {
  await as(page);
  await page.goto("./#/profil");
  await expect(page.locator(".pf-author")).toHaveText("Author: ghost");
  await page.getByLabel("name =").fill("Nouster");
  await expect(page.locator(".pf-author")).toHaveText("Author: Nouster");
});

test("intro : la branche du joueur", async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem("merge-conflict:profile:v1", JSON.stringify({ name: "Nouster" })));
  await page.goto("./");
  await expect(page.locator(".intro .il.theirs")).toHaveText(">>>>>>> feature/Nouster");
});
