import { readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";
import { expect, test, type Page } from "@playwright/test";
import { guessMystery, loadGrid, open, openThemes, ordered, solveWord } from "./helpers";

// #23 Page Notions : réviser toutes les fiches débloquées
// #169 #475 Une branche et un niveau à la fois, une puce par notion (le pipeline : pipeline-notions.spec)
const g1 = loadGrid("poo", 1);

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

test("aucune notion : seulement la jauge et la prise vide, « Jouer » mène à sa première grille", async ({ page }) => {
  await page.goto("./#/notions");
  await expect(page.locator(".intro")).toHaveCount(0); // l'intro ne se joue pas sur #/notions
  await expect(page.getByRole("heading", { name: "Notions", level: 1 })).toBeVisible();
  await expect(page.locator("main.notions .np-grade")).toHaveCount(0); // #562 le grade reste sur l'accueil et le profil
  await expect(page.locator(".np-card h2, .np-card button, .np-card a, button.notion")).toHaveCount(0);
  await expect(page.locator(".np-gauge")).toBeVisible();
  await expect(page.locator(".np-socket")).toContainText(`${motsOf("git", 1).length}à trouver`);
  await expect(page.locator("main.notions")).not.toContainText(/Héritage|Polymorphisme/);
  await page.locator("main.notions").getByRole("link", { name: /Jouer/ }).click();
  await expect(page).toHaveURL(/#\/git\/1$/);
  await expect(page.locator(".grid")).toBeVisible();
});

test("lien depuis l'accueil avec compteur", async ({ page }) => {
  await page.addInitScript(() => sessionStorage.setItem("merge-conflict:intro-seen", "1")); // #221 l'intro attend un geste
  await page.goto("./#/");
  const link = page.getByRole("link", { name: /^Notions/ });
  await expect(link).toContainText("0/5 → Stagiaire");
  await link.click();
  await expect(page).toHaveURL(/#\/notions$/);
  await page.getByRole("link", { name: "Retour à l'accueil" }).click();
  await expect(page.locator(".gitgraph")).toBeVisible();
});

test("après une partie : puces « nouvelles », fiche ouverte depuis la page", async ({ page }) => {
  await open(page, g1);
  for (const w of ordered(g1)) await solveWord(page, g1, w);
  await guessMystery(page, g1.mystery.answer);
  const end = page.locator("dialog.end");
  await expect(end).toBeVisible();
  await end.getByRole("link", { name: "Retour à l'accueil" }).click(); // #679 les Notions s'ouvrent depuis l'accueil
  await page.getByRole("link", { name: /^Notions/ }).click();
  await expect(page).toHaveURL(/#\/notions$/);
  await expect(end).toHaveCount(0);
  await page.locator('.np-branch[data-theme="poo"]').click();

  const answers = new Set([...g1.words.map((w) => w.answer), g1.mystery.answer]);
  const level1 = motsOf("poo", 1);
  const inLevel1 = level1.filter((m) => answers.has(m)).length;
  await expect(page.locator('.np-branch[data-theme="poo"]')).toHaveAttribute("aria-pressed", "true");
  await expect(page.getByRole("tab", { name: /Niveau 1/ })).toHaveAttribute("aria-selected", "true");
  await expect(page.locator("button.notion")).toHaveCount(11); // le reste derrière « Voir les autres »
  await page.getByRole("button", { name: /^Voir / }).click();
  await expect(page.locator("button.notion")).toHaveCount(inLevel1);
  await expect(page.locator(".np-socket b")).toHaveText(String(level1.length - inLevel1));
  const fresh = page.getByRole("button", { name: /, à tester, nouvelle$/ });
  await expect(fresh).toHaveCount(inLevel1);

  const iface = page.locator('button.notion[data-title="Interface"]');
  await iface.click();
  await expect(page.locator(".fiche-panel h2")).toHaveText("Interface");
  await page.getByRole("button", { name: "Fermer la fiche" }).click();
  await expect(page.locator(".fiche-overlay")).toHaveCount(0);
  await expect(iface).toBeFocused();
  await expect(iface).toHaveAttribute("aria-label", "Interface, à tester"); // lue
  await expect(fresh).toHaveCount(inLevel1 - 1);

  // l'accueil reflète la progression
  await page.goto("./#/");
  await expect(page.getByRole("link", { name: /^Notions/ })).toContainText("→");
});

test("choix de la branche : puce avec logo, branche retenue", async ({ page }) => {
  const git1 = motsOf("git", 1);
  await seedNotions(page, { poo: motsOf("poo", 1).slice(0, 3), git: git1.slice(0, 2) });
  await page.goto("./#/notions");
  const chips = page.locator(".np-branch");
  await expect(chips).toHaveCount(openThemes().length);
  for (const path of await page.locator(".np-branch path").all()) expect(await path.getAttribute("d")).toBeTruthy();
  const git = page.locator('.np-branch[data-theme="git"]');
  const total = [1, 2, 3].reduce((n, l) => n + motsOf("git", l).length, 0);
  await expect(git).toHaveAttribute("aria-label", `Git, notions trouvées : 2 sur ${total}, à tester`);
  expect((await git.boundingBox())!.height).toBeGreaterThanOrEqual(44);
  await git.click();
  await expect(git).toHaveAttribute("aria-pressed", "true");
  await expect(page.getByRole("tab", { name: /Niveau 1/ })).toContainText(`2/${git1.length}`);
  await expect(page.locator("button.notion")).toHaveCount(2);
  await page.reload();
  await expect(git).toHaveAttribute("aria-pressed", "true"); // retenue
});

test("onglets : un niveau à la fois, clavier, niveau complet, « Voir les N autres notions »", async ({ page }) => {
  const l1 = motsOf("git", 1), l2 = motsOf("git", 2);
  await seedNotions(page, { git: [...l1, l2[0]] }, { "merge-conflict:notions-full:v1": "[]" });
  await page.goto("./#/notions");
  const tabs = page.getByRole("tab");
  await expect(tabs).toHaveCount(3);
  // le dernier niveau commencé est affiché
  await expect(tabs.nth(1)).toHaveAttribute("aria-selected", "true");
  await expect(page.locator("button.notion")).toHaveCount(1);
  await expect(page.locator(".np-socket b")).toHaveText(String(l2.length - 1));
  await expect(tabs.nth(0)).toHaveClass(/full/);
  await expect(tabs.nth(0)).toContainText(`✓ ${l1.length}/${l1.length}`);
  await tabs.nth(1).focus();
  await page.keyboard.press("ArrowLeft");
  await expect(tabs.nth(0)).toHaveAttribute("aria-selected", "true");
  await expect(tabs.nth(0)).toBeFocused();
  // niveau complété depuis la dernière visite : son onglet brille une fois
  await expect(tabs.nth(0)).toHaveClass(/shine/);
  await expect(page.locator(".np-socket")).toHaveCount(0);
  await expect(page.locator("button.notion")).toHaveCount(11);
  await page.getByRole("button", { name: `Voir les ${l1.length - 11} autres notions` }).click();
  await expect(page.locator("button.notion")).toHaveCount(l1.length);
  await expect(page.locator("button.notion").nth(11)).toBeFocused();
  await page.reload();
  await page.getByRole("tab", { name: /Niveau 1/ }).click();
  await expect(page.getByRole("tab", { name: /Niveau 1/ })).not.toHaveClass(/shine/);
});

test("notions débloquées avant la mise à jour : comptées comme lues", async ({ page }) => {
  // pas encore de liste « lues » : tout ce qui est déjà débloqué est considéré comme lu
  await seedNotions(page, { git: motsOf("git", 1).slice(0, 4) });
  await page.goto("./#/notions");
  await expect(page.locator("button.notion")).toHaveCount(4);
  await expect(page.locator("main.notions")).not.toContainText("nouvelle");
});

test("git grep : cherche les notions trouvées de toutes les branches, sans accents", async ({ page }) => {
  await seedNotions(page, { poo: ["INHERITANCE"], git: ["COMMIT", "MERGE"] });
  await page.goto("./#/notions");
  const input = page.getByRole("searchbox", { name: "Chercher une notion trouvée" });
  await input.fill("herit");
  await expect(page.locator(".np-hit")).toHaveText([/Héritage/]);
  await input.fill("polymorphisme"); // pas encore trouvée : jamais montrée
  await expect(page.locator(".np-hits")).toHaveText("Aucune notion trouvée ne correspond.");
  await page.keyboard.press("Escape");
  await expect(page.locator(".np-hits")).toBeHidden();
  await input.fill("comm");
  await page.locator(".np-hit").first().click();
  await expect(page.locator(".fiche-panel h2")).toHaveText("Commit");
  await page.keyboard.press("Escape");
  await expect(input).toBeFocused();
});

test("#435 retour à l'accueil : la carte « +N » file dans le bouton Notions, une seule fois", async ({ page }) => {
  await page.addInitScript(() => sessionStorage.setItem("merge-conflict:intro-seen", "1"));
  await seedNotions(page, { poo: motsOf("poo", 1).slice(0, 3) }, { "merge-conflict:notions-home:v1": "1" });
  await page.goto("./#/");
  const link = page.getByRole("link", { name: /^Notions/ });
  await expect(page.locator(".nbtn-card").first()).toBeAttached();
  await expect(link).toContainText("3/5 → Stagiaire");
  await expect(page.locator(".nbtn-card")).toHaveCount(0);
  await page.reload();
  await expect(link).toContainText("3/5 → Stagiaire");
  await expect(page.locator(".nbtn-card")).toHaveCount(0);
});
