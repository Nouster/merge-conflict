import { expect, test, type Page } from "@playwright/test";
import { loadGridK, open, ordered, solveWord, typeWord } from "./helpers";
import { commitHash } from "../src/commithash";

// #711 git log de la partie : une carte par mot, une seule anecdote ouverte ; mêmes parcours sur ordinateur et téléphone
const g = loadGridK("poo", 1, 2);
const word = (a: string) => g.words.find((w) => w.answer === a)!;
const [coded, plain] = [word("SCANNER"), word("ARRAY")]; // l'anecdote de SCANNER contient du `code`

export function gitLogTests(phone: boolean) {
  const show = async (page: Page) => { if (phone) await page.locator(".typing .gl-btn").tap(); };
  const head = (page: Page, a: string) => page.locator(".log .commit", { hasText: a });

  test("la dernière carte est ouverte, une seule à la fois, et tout son bandeau la plie", async ({ page }) => {
    await open(page, g);
    await solveWord(page, g, plain);
    await solveWord(page, g, coded);
    await show(page);
    const [a, b] = [head(page, "SCANNER"), head(page, "ARRAY")];
    await expect(page.locator(".log .commit").first()).toContainText("SCANNER");
    await expect(a).toHaveAttribute("aria-expanded", "true");
    await expect(b).toHaveAttribute("aria-expanded", "false");
    await expect(page.locator(".log .fact").nth(1)).toBeHidden();
    await expect(a.locator(".hash")).toHaveText(commitHash("poo", "SCANNER"));
    expect((await b.boundingBox())!.height).toBeGreaterThanOrEqual(48);

    await b.click({ position: { x: 20, y: 20 } });
    await expect(b).toHaveAttribute("aria-expanded", "true");
    await expect(a).toHaveAttribute("aria-expanded", "false");
    await expect(page.locator(".log .fact:visible")).toHaveText([plain.fact]);

    if (!phone) {
      // Après un clic, Entrée valide encore le mot de la grille et ne replie pas la carte
      const next = ordered(g).find((w) => w !== coded && w !== plain && w !== g.words[g.lock?.word ?? -1])!;
      await typeWord(page, g, next, next.answer);
      await b.click();
      await page.keyboard.press("Enter");
      await expect(page.locator(".log .commit")).toHaveCount(3);
      await b.click();
    }
    await b.focus();
    await page.keyboard.press("Enter");
    await expect(page.locator(".log .fact:visible")).toHaveCount(0);
    await page.keyboard.press("Space");
    await expect(b).toHaveAttribute("aria-expanded", "true");
  });

  test("l'anecdote se lit bien : code mis en forme, auteur, git show ouvre la fiche", async ({ page }) => {
    await open(page, g);
    await solveWord(page, g, coded);
    await show(page);
    const fact = page.locator(".log .fact");
    await expect(fact.locator("code")).toHaveText(["nextInt", "nextLine"]);
    await expect(fact).not.toContainText("`");
    expect(await fact.evaluate((e) => parseFloat(getComputedStyle(e).fontSize))).toBeGreaterThanOrEqual(17);
    await expect(page.locator(".log .author")).toHaveText("Author: ghost");
    if (!phone) await expect(page.locator(".fact-text")).not.toContainText("`");
    await page.locator(".log .gitshow").click();
    await expect(page.locator(".fiche-panel")).toBeVisible();
  });

  test("un conflit reste écrit entre les cartes", async ({ page }) => {
    await open(page, g);
    await typeWord(page, g, plain, "ARRAZ");
    await page.keyboard.press("Enter");
    await expect(page.locator(".log .conflict-log")).toHaveText(/^CONFLICT \(content\): Merge conflict in 11→$/);
  });

  test("à la reprise, les cartes reviennent sans s'allumer", async ({ page }) => {
    await open(page, g);
    await solveWord(page, g, ordered(g).find((w) => w === plain)!);
    await expect(page.locator(".gl-card")).toHaveCount(1);
    await page.reload();
    await expect(page.locator(".gl-card")).toHaveCount(1);
    await expect(page.locator(".gl-card.new")).toHaveCount(0);
  });

  if (phone) {
    test("à 360 px, rien ne dépasse et un long pseudo est coupé ; pas de cadre sur ✕ à l'ouverture", async ({ page }) => {
      await page.addInitScript(() => localStorage.setItem("merge-conflict:profile:v1", JSON.stringify({ name: "Wilhelmina-Wolfeschlegel" })));
      await page.setViewportSize({ width: 360, height: 740 });
      await open(page, g);
      await solveWord(page, g, coded);
      await show(page);
      await expect(page.locator("dialog.log-sheet")).toBeFocused();
      const wrap = page.locator(".log-sheet .log-wrap");
      expect(await wrap.evaluate((e) => e.scrollWidth - e.clientWidth)).toBeLessThanOrEqual(0);
      const [who, btn] = [(await page.locator(".log .who").boundingBox())!, (await page.locator(".log .gitshow").boundingBox())!];
      expect(who.x + who.width).toBeLessThanOrEqual(btn.x);
    });
  }
}
