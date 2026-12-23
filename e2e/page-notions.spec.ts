import { readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";
import { expect, test, type Page } from "@playwright/test";
import { ficheCount, guessMystery, loadGrid, open, openThemes, ordered, solveWord } from "./helpers";

// #23 Page Notions : réviser toutes les fiches débloquées
// #169 Une branche (git checkout ▾) et un niveau (onglets) à la fois
const g1 = loadGrid("poo", 1);
const TOTAL = ficheCount();

/** Mots des fiches d'une branche, par niveau (lus dans content/fiches). */
const motsOf = (theme: string, level: number) =>
  readdirSync(join(process.cwd(), "content", "fiches", theme))
    .filter((f) => f.endsWith(".md"))
    .map((f) => readFileSync(join(process.cwd(), "content", "fiches", theme, f), "utf8"))
    .filter((s) => new RegExp(`^niveau: ${level}$`, "m").test(s))
    .map((s) => s.match(/^mot: (.*)$/m)![1].trim().replace(/^"(.*)"$/, "$1")); // #260 « "NULL" » : YAML lit NULL non guillemeté comme vide

const seedNotions = (page: Page, unlocked: Record<string, string[]>, extra: Record<string, string> = {}) =>
  page.addInitScript(
    ([u, x]) => {
      if (sessionStorage.getItem("seeded")) return;
      sessionStorage.setItem("seeded", "1");
      localStorage.setItem("merge-conflict:notions:v1", JSON.stringify(u));
      for (const [k, v] of Object.entries(x)) localStorage.setItem(k, v);
    },
    [unlocked, extra] as const,
  );

test("page vide : compteur à zéro, niveau 1 de POO verrouillé sans titre, lien vers la première grille", async ({ page }) => {
  await page.goto("./#/notions");
  await expect(page.locator(".intro")).toHaveCount(0); // l'intro ne se joue pas sur #/notions
  await expect(page.getByRole("heading", { name: "Notions", level: 1 })).toBeVisible();
  await expect(page.locator("#notion-count")).toHaveText(`0 / ${TOTAL} notions débloquées`);
  await expect(page.locator(".nb-branch")).toContainText("feature/poo");
  await expect(page.getByRole("tab", { name: /Niveau 1/ })).toHaveAttribute("aria-selected", "true");
  await expect(page.locator(".notion.locked")).toHaveCount(motsOf("poo", 1).length);
  await expect(page.locator("main.notions")).not.toContainText(/Héritage|Classe|Polymorphisme/);
  await page.getByRole("link", { name: "Jouer la première grille →" }).click();
  await expect(page).toHaveURL(/#\/poo\/1$/);
  await expect(page.locator(".grid")).toBeVisible();
});

test("lien depuis l'accueil avec compteur", async ({ page }) => {
  await page.addInitScript(() => sessionStorage.setItem("merge-conflict:intro-seen", "1")); // #221 l'intro attend un geste
  await page.goto("./#/");
  const link = page.getByRole("link", { name: /^Notions/ });
  await expect(link).toContainText(`0 / ${TOTAL}`);
  await link.click();
  await expect(page).toHaveURL(/#\/notions$/);
  await page.getByRole("link", { name: "Retour à l'accueil" }).click();
  await expect(page.locator(".gitgraph")).toBeVisible();
});

test("après une partie : notions débloquées et non lues, fiche ouverte depuis la page, lien de fin de partie", async ({ page }) => {
  await open(page, g1);
  for (const w of ordered(g1)) await solveWord(page, g1, w);
  await guessMystery(page, g1.mystery.answer);
  const end = page.locator("dialog.end");
  await expect(end).toBeVisible();
  await end.getByRole("link", { name: /nouvelles? notions?/ }).click();
  await expect(page).toHaveURL(/#\/notions$/);
  await expect(end).toHaveCount(0);

  const unlocked = g1.words.length + 1; // les mots + le merge final
  await expect(page.locator("#notion-count")).toHaveText(`${unlocked} / ${TOTAL} notions débloquées`);
  const answers = new Set([...g1.words.map((w) => w.answer), g1.mystery.answer]);
  const level1 = motsOf("poo", 1);
  const inLevel1 = level1.filter((m) => answers.has(m)).length;
  await expect(page.locator(".nb-branch")).toContainText("feature/poo");
  await expect(page.getByRole("tab", { name: /Niveau 1/ })).toHaveAttribute("aria-selected", "true");
  await expect(page.locator("button.notion")).toHaveCount(inLevel1);
  await expect(page.locator(".notion.locked")).toHaveCount(level1.length - inLevel1);
  await expect(page.locator(".notions-empty")).toHaveCount(0);
  // fraîchement débloquées : toutes « non lues »
  await expect(page.locator("button.notion .nb-unread")).toHaveCount(inLevel1);

  const heritage = page.getByRole("button", { name: /^Héritage/ });
  await heritage.click();
  await expect(page.locator(".fiche-panel h2")).toHaveText("Héritage");
  await page.getByRole("button", { name: "Fermer la fiche" }).click();
  await expect(page.locator(".fiche-overlay")).toHaveCount(0);
  await expect(heritage).toBeFocused();
  await expect(heritage.locator(".nb-unread")).toHaveCount(0); // lue
  await expect(page.locator("button.notion .nb-unread")).toHaveCount(inLevel1 - 1);
  await page.reload();
  await expect(page.getByRole("button", { name: /^Héritage/ }).locator(".nb-unread")).toHaveCount(0);

  // l'accueil reflète le même compteur
  await page.goto("./#/");
  await expect(page.getByRole("link", { name: /^Notions/ })).toContainText(`${unlocked} / ${TOTAL}`);
});

test("#169 choix de la branche : liste avec compteurs, branche retenue", async ({ page }) => {
  const git1 = motsOf("git", 1);
  await seedNotions(page, { poo: motsOf("poo", 1).slice(0, 3), git: git1.slice(0, 2) });
  await page.goto("./#/notions");
  const pick = page.locator(".nb-branch");
  await expect(pick).toHaveAttribute("aria-expanded", "false");
  await pick.click();
  await expect(pick).toHaveAttribute("aria-expanded", "true");
  const options = page.getByRole("option");
  await expect(options).toHaveCount(openThemes().length);
  const gitOpt = page.locator('.nb-opt[data-theme="git"]');
  const gitTotal = motsOf("git", 1).length + motsOf("git", 2).length + motsOf("git", 3).length;
  await expect(gitOpt).toContainText(`feature/git`);
  await expect(gitOpt).toContainText(`2/${gitTotal}`);
  await gitOpt.click();
  await expect(page.getByRole("listbox")).toHaveCount(0);
  await expect(pick).toContainText("feature/git");
  await expect(page.getByRole("tab", { name: /Niveau 1/ })).toContainText(`2/${git1.length}`);
  await expect(page.locator("button.notion")).toHaveCount(2);
  await page.reload();
  await expect(page.locator(".nb-branch")).toContainText("feature/git"); // retenue
  // Échap ferme la liste et rend le focus au bouton
  await page.locator(".nb-branch").click();
  await page.keyboard.press("Escape");
  await expect(page.getByRole("listbox")).toHaveCount(0);
  await expect(page.locator(".nb-branch")).toBeFocused();
});

test("#169 onglets : un niveau à la fois, clavier, niveau complet", async ({ page }) => {
  const l1 = motsOf("poo", 1), l2 = motsOf("poo", 2);
  await seedNotions(page, { poo: [...l1, l2[0]] }, { "merge-conflict:notions-full:v1": "[]" });
  await page.goto("./#/notions");
  const tabs = page.getByRole("tab");
  await expect(tabs).toHaveCount(3);
  // le dernier niveau commencé est affiché
  await expect(tabs.nth(1)).toHaveAttribute("aria-selected", "true");
  // #178 un niveau à la fois : seules les notions du niveau affiché (la POO en a plus de 19 depuis ses grilles 2 à 5)
  await expect(page.locator(".nb-list > li")).toHaveCount(l2.length);
  await expect(tabs.nth(0)).toHaveClass(/full/);
  await expect(tabs.nth(0)).toContainText(`✓ ${l1.length}/${l1.length}`);
  await tabs.nth(1).focus();
  await page.keyboard.press("ArrowLeft");
  await expect(tabs.nth(0)).toHaveAttribute("aria-selected", "true");
  await expect(tabs.nth(0)).toBeFocused();
  // niveau complété depuis la dernière visite : son onglet brille une fois
  await expect(tabs.nth(0)).toHaveClass(/shine/);
  await expect(page.locator("button.notion")).toHaveCount(l1.length);
  const l3 = motsOf("poo", 3);
  for (const [i, n] of [[1, l2.length], [2, l3.length]]) {
    await tabs.nth(i).click();
    await expect(page.locator(".nb-list > li")).toHaveCount(n);
  }
  await page.reload();
  await page.getByRole("tab", { name: /Niveau 1/ }).click();
  await expect(page.getByRole("tab", { name: /Niveau 1/ })).not.toHaveClass(/shine/);
});

test("#169 notions débloquées avant la mise à jour : comptées comme lues", async ({ page }) => {
  // pas encore de liste « lues » : tout ce qui est déjà débloqué est considéré comme lu
  await seedNotions(page, { poo: motsOf("poo", 1).slice(0, 4) });
  await page.goto("./#/notions");
  await expect(page.locator("button.notion")).toHaveCount(4);
  await expect(page.locator(".nb-unread")).toHaveCount(0);
});

test("#435 retour à l'accueil : la carte « +N » file dans le bouton Notions, une seule fois", async ({ page }) => {
  await page.addInitScript(() => sessionStorage.setItem("merge-conflict:intro-seen", "1"));
  await seedNotions(page, { poo: motsOf("poo", 1).slice(0, 3) }, { "merge-conflict:notions-home:v1": "1" });
  await page.goto("./#/");
  const link = page.getByRole("link", { name: /^Notions/ });
  await expect(page.locator(".nbtn-card").first()).toBeAttached();
  await expect(link).toContainText(`3 / ${TOTAL}`);
  await expect(page.locator(".nbtn-card")).toHaveCount(0);
  await page.reload();
  await expect(link).toContainText(`3 / ${TOTAL}`);
  await expect(page.locator(".nbtn-card")).toHaveCount(0);
});
