import { expect, test, type Page } from "@playwright/test";
import { loadGrid, loadGridK, open, ordered, selectWord, solveWord, typeWord } from "./helpers";
import type { Grid, Word } from "../src/types";

// #206 Ne pas confondre : bulle hint: après un mot faux d'une paire, carte git diff, section de la fiche

// #615 grilles denses : MOCK et STUB sont chacun dans leur grille du niveau 1
const mockGrid = loadGridK("tests", 1, 5);
const stubGrid = loadGrid("tests", 1);
const poo2 = loadGrid("poo", 2);
const git3 = loadGridK("git", 3, 2); // #615 RESET est dans la grille 2
const word = (g: Grid, a: string) => g.words.find((w) => w.answer === a)!;
const hint = (page: Page) => page.locator(".tip-bubble.cf-hint");
const commit = async (page: Page, g: Grid, w: Word, text: string) => {
  await typeWord(page, g, w, text);
  await page.keyboard.press("Enter");
};
/** Un mot faux de la bonne longueur, différent à chaque essai. */
const wrong = (w: Word, n = 0) => String.fromCharCode(90 - n).repeat(w.answer.length);

test("l'autre mot de la paire tapé : la bulle tout de suite, avec le bouton comparer", async ({ page }) => {
  await open(page, mockGrid);
  await commit(page, mockGrid, word(mockGrid, "MOCK"), "STUB");
  await expect(hint(page)).toBeVisible();
  await expect(hint(page)).toHaveAttribute("role", "status");
  await expect(hint(page)).toContainText("hint: Celle-ci vérifie comment on l'a appelée.");
  const btn = hint(page).getByRole("button", { name: "Comparer MOCK et STUB" });
  await expect(btn).toHaveText("comparer avec STUB", { useInnerText: true });
  // arrondie : selon sa position, la boîte flottante d'un bouton de 44 px peut mesurer 43,99997 px (vu sur la CI)
  expect(Math.round((await btn.boundingBox())!.height)).toBeGreaterThanOrEqual(44);
});

test("un autre mot faux : rien au 1er commit, la bulle au 2e ; une seule fois par mot et par partie", async ({ page }) => {
  const w = word(poo2, "AGREGATION");
  await open(page, poo2);
  await commit(page, poo2, w, wrong(w, 0));
  await page.waitForTimeout(400);
  await expect(hint(page)).toHaveCount(0);
  await commit(page, poo2, w, wrong(w, 1));
  await expect(hint(page)).toContainText("hint: Ici, la partie vit sans le tout : on la lui prête, elle existe déjà ailleurs.");
  // La bulle disparaît à la touche suivante, et ne revient pas
  await page.keyboard.press("A");
  await expect(hint(page)).toHaveCount(0);
  await commit(page, poo2, w, wrong(w, 2));
  await page.waitForTimeout(400);
  await expect(hint(page)).toHaveCount(0);
});

test("un mot sans paire : jamais de bulle", async ({ page }) => {
  const w = ordered(mockGrid).find((x) => !x.confusion)!;
  await open(page, mockGrid);
  await commit(page, mockGrid, w, wrong(w, 0));
  await commit(page, mockGrid, w, wrong(w, 1));
  await page.waitForTimeout(400);
  await expect(hint(page)).toHaveCount(0);
});

test("la bulle se ferme seule après 6 s", async ({ page }) => {
  await page.clock.install();
  await open(page, mockGrid);
  await commit(page, mockGrid, word(mockGrid, "MOCK"), "STUB");
  await expect(hint(page)).toBeVisible();
  await page.clock.fastForward(6100);
  await expect(hint(page)).toHaveCount(0);
});

test("carte git diff : définitions −/+, code, moyen mnémotechnique ; Compris remet sur le mot", async ({ page }) => {
  const mock = word(mockGrid, "MOCK");
  await open(page, mockGrid);
  await commit(page, mockGrid, mock, "STUB");
  await hint(page).getByRole("button", { name: "Comparer MOCK et STUB" }).click();
  const dlg = page.getByRole("dialog", { name: "Ne pas confondre" });
  await expect(dlg).toBeVisible();
  await expect(dlg.locator(".dh")).toHaveText("diff --notions a/STUB b/MOCK");
  await expect(dlg.locator(".dl.del").first()).toContainText("STUB : Doublure qui renvoie des réponses toutes prêtes");
  await expect(dlg.locator(".dl.del").first()).toContainText("à ne pas confondre");
  await expect(dlg.locator(".dl.add").first()).toContainText("MOCK : Doublure dont on vérifie les appels");
  await expect(dlg.locator(".dl.add").first()).toContainText("ce mot");
  await expect(dlg.locator(".hk")).toHaveText(["@@ définition @@", "@@ en Java @@"]);
  await expect(dlg.locator(".cmp-key")).toContainText("pour s'en souvenir");
  for (const l of await dlg.locator(".dl").all()) await expect(l).toHaveCSS("opacity", "1");
  await expect(dlg.getByRole("button", { name: "Compris, je corrige" })).toBeFocused();
  // Les touches ne vont pas à la grille tant que la carte est ouverte
  await page.keyboard.press("Q");
  await dlg.getByRole("button", { name: "Compris, je corrige" }).click();
  await expect(dlg).toHaveCount(0);
  await expect(page.locator(".clue-list li.active")).toContainText(mock.clue);
  // Le bon mot : le conflit se résout comme d'habitude
  await solveWord(page, mockGrid, mock);
  await expect(page.locator(".clue-list li.done")).toHaveCount(1);
});

test("carte : se ferme avec ✕ et avec Échap", async ({ page }) => {
  const dlg = page.getByRole("dialog", { name: "Ne pas confondre" });
  await open(page, mockGrid);
  await commit(page, mockGrid, word(mockGrid, "MOCK"), "STUB");
  await hint(page).getByRole("button", { name: "Comparer MOCK et STUB" }).click();
  await dlg.getByRole("button", { name: "Fermer" }).click();
  await expect(dlg).toHaveCount(0);
  await open(page, stubGrid);
  await commit(page, stubGrid, word(stubGrid, "STUB"), "MOCK");
  await hint(page).getByRole("button", { name: "Comparer STUB et MOCK" }).click();
  await expect(dlg.locator(".dh")).toHaveText("diff --notions a/MOCK b/STUB");
  await page.keyboard.press("Escape");
  await expect(dlg).toHaveCount(0);
});

test("« Voir la fiche » : la fiche du mot attendu, avec son git diff (cette notion / à ne pas confondre)", async ({ page }) => {
  await open(page, mockGrid);
  await commit(page, mockGrid, word(mockGrid, "MOCK"), "STUB");
  await hint(page).getByRole("button", { name: "Comparer MOCK et STUB" }).click();
  await page.getByRole("button", { name: "Voir la fiche MOCK" }).click();
  const fiche = page.locator(".fiche-panel");
  await expect(fiche).toBeVisible();
  const sec = fiche.locator(".fiche-cmp");
  await expect(sec.locator("h3")).toHaveText("Ne pas confondre");
  await expect(sec.locator(".dh")).toHaveText("diff --notions a/STUB b/MOCK");
  await expect(sec.locator(".dl.add").first()).toContainText("cette notion");
  await expect(sec.locator(".dl.del").first()).toContainText("à ne pas confondre");
  // Les lignes doivent se voir : toContainText passe aussi sur un bloc transparent
  for (const l of await sec.locator(".dl").all()) await expect(l).toHaveCSS("opacity", "1");
});

test("le fond de la carte la ferme", async ({ page }) => {
  await open(page, mockGrid);
  await commit(page, mockGrid, word(mockGrid, "MOCK"), "STUB");
  await hint(page).getByRole("button", { name: "Comparer MOCK et STUB" }).click();
  await page.locator(".cmp-overlay").click({ position: { x: 5, y: 5 } });
  await expect(page.getByRole("dialog", { name: "Ne pas confondre" })).toHaveCount(0);
});

test("niveau 3 : la bulle au 2e commit faux d'un mot d'une paire", async ({ page }) => {
  await open(page, git3);
  const reset = word(git3, "RESET");
  await commit(page, git3, reset, wrong(reset, 0));
  await expect(hint(page)).toHaveCount(0);
  await commit(page, git3, reset, wrong(reset, 1));
  await expect(hint(page)).toContainText("hint: Ici, la branche recule : l'historique est modifié.");
  await expect(hint(page).getByRole("button", { name: "Comparer RESET et REVERT" })).toBeVisible();
});

test("fiche : la section Ne pas confondre se voit aussi depuis l'écran de fin", async ({ page }) => {
  await open(page, stubGrid);
  for (const w of ordered(stubGrid)) await solveWord(page, stubGrid, w);
  await page.locator(".log .gitshow[aria-label='Ouvrir la fiche STUB']").dispatchEvent("click");
  await expect(page.locator(".fiche-panel .fiche-cmp .dh")).toHaveText("diff --notions a/MOCK b/STUB");
});

// #185 Six nouvelles paires, dont une avec un mot mystère (REBASE / MERGE)
test("nouvelles paires : WHERE tapé HAVING, REBASE comparé à MERGE, et MERGE devenu mot de grille (#189)", async ({ page }) => {
  const sql1 = loadGridK("sql", 1, 3);
  await open(page, sql1);
  const where = word(sql1, "WHERE");
  await commit(page, sql1, where, "HAVIN".slice(0, where.answer.length).padEnd(where.answer.length, "G"));
  await commit(page, sql1, where, wrong(where, 1));
  await expect(hint(page)).toContainText("hint: Ici, on filtre les lignes une à une, avant tout regroupement.");
  await hint(page).getByRole("button", { name: "Comparer WHERE et HAVING" }).click();
  await expect(page.locator(".cmp-sheet")).toContainText("GROUP BY");

  // #615 Depuis les grilles croisées, REBASE est au niveau 1 (grille 4) et MERGE au niveau 2 (grille 5)
  const git14 = loadGridK("git", 1, 4);
  await open(page, git14);
  const rebase = word(git14, "REBASE");
  await commit(page, git14, rebase, wrong(rebase, 0));
  await commit(page, git14, rebase, wrong(rebase, 1));
  await hint(page).getByRole("button", { name: "Comparer REBASE et MERGE" }).click();
  await expect(page.locator(".cmp-sheet")).toContainText("MERGE");
  await page.keyboard.press("Escape");

  const git25 = loadGridK("git", 2, 5);
  await open(page, git25);
  const merge = word(git25, "MERGE");
  await commit(page, git25, merge, wrong(merge, 0));
  await commit(page, git25, merge, wrong(merge, 1));
  await expect(hint(page)).toContainText("hint: Ici, un commit de fusion réunit les deux branches.");
  await expect(hint(page).getByRole("button", { name: "Comparer MERGE et REBASE" })).toBeVisible();
});
