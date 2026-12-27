// #481 Cascade : parcours communs à l'ordinateur et au téléphone
import { expect, test, type Page } from "@playwright/test";
import { loadGrid, loadGridK, open, score, selectWord, solveWord, typeWord } from "./helpers";
import type { Grid } from "../src/types";

const word = (g: Grid, answer: string) => g.words.find((w) => w.answer === answer)!;

/** Trouve ces mots dans l'ordre. */
export async function solveAll(page: Page, g: Grid, answers: string[]) {
  for (const a of answers) await solveWord(page, g, word(g, a));
}

const COMBO = [1, 1, 1.5, 2, 2.5, 3];
/** Points d'un mot sans aide, au `streak`-ième mot d'affilée (#633 base 25 / 50 / 75 selon le niveau, + 5 par lettre). */
const pts = (answer: string, streak: number, base = 25) => Math.round((base + 5 * answer.length) * COMBO[Math.min(streak, 5)]);

/** La pastille est dans l'écran, entre la barre du haut et le clavier fixe s'il y en a un, et pas sur son mot. */
async function expectTagVisible(page: Page) {
  const seen = await page.evaluate(async () => {
    // Taille finale : la pastille rebondit en arrivant (la brillance du niveau 6 ne s'arrête jamais)
    await Promise.all(document.querySelector(".cx-tag")!.getAnimations().filter((a) => a.effect!.getComputedTiming().iterations === 1).map((a) => a.finished));
    const t = document.querySelector(".cx-tag")!.getBoundingClientRect();
    const typing = document.querySelector<HTMLElement>(".typing")!;
    const fixed = getComputedStyle(typing).position === "fixed";
    const over = [...document.querySelectorAll(".cell.in-word")].some((c) => {
      const r = c.getBoundingClientRect();
      return r.left < t.right - 1 && r.right > t.left + 1 && r.top < t.bottom - 1 && r.bottom > t.top + 1;
    });
    return {
      inside: t.left >= 0 && t.right <= window.innerWidth && t.top >= document.querySelector(".topbar")!.getBoundingClientRect().bottom && (!fixed || t.bottom <= typing.getBoundingClientRect().top),
      over,
    };
  });
  expect(seen).toEqual({ inside: true, over: false });
}

const expectNoScroll = async (page: Page) =>
  expect(await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)).toBeLessThanOrEqual(0);

export function cascadeTests() {
  const git = loadGrid("git", 1), sql = loadGridK("sql", 2, 5);
  const three = ["REVERT", "VERSIONING", "OPTION"], six = ["STRINGAGG", "SUBTOTAL", "TUPLE", "REVERSE", "REGEXP", "ANTI"];
  const tag = (page: Page) => page.locator(".cx-tag");

  test("3 mots reliés : la pastille annonce le bonus déjà multiplié par le combo, puis « octopus merge » et le score", async ({ page }) => {
    await open(page, git);
    await expect(tag(page)).toHaveCount(0);
    await solveAll(page, git, ["REVERT"]);
    await selectWord(page, git, word(git, "REMOVE"));
    await expect(tag(page)).toHaveText("merge 1 commit +15"); // 2e mot d'affilée : ×1,5
    await expect(tag(page)).toHaveClass(/\bt1\b/);
    await solveAll(page, git, three.slice(1));
    // REVERT ne croise pas les deux autres : aucun bonus jusqu'ici
    const before = await score(page);
    expect(before).toBe(three.reduce((n, a, i) => n + pts(a, i + 1), 0));

    await selectWord(page, git, word(git, "REMOVE"));
    await expect(tag(page)).toHaveText("merge 3 commits +150"); // #633 60 × 2,5 : 4e mot d'affilée
    await expect(tag(page)).toHaveClass(/\bt3\b/);
    await expect(tag(page).locator(".dots i")).toHaveCount(3);
    await expectTagVisible(page);
    await typeWord(page, git, word(git, "REMOVE"));
    await expectTagVisible(page);
    await page.keyboard.press("Enter");
    await expect(tag(page)).toHaveCount(0);
    await expect(page.locator(".sr-only[aria-live]").last()).toContainText("Merge de 3 commits : bonus 150.");
    await expect(page.locator(".cx-stamp .cx-name")).toHaveText("octopus merge");
    await expect(page.locator(".cx-stamp .cx-sub")).toHaveText("3 commits +150");
    await expect(page.locator(".cx-arms path")).toHaveCount(3);
    await expectNoScroll(page);
    expect(await score(page)).toBe(before + pts("REMOVE", 4) + 150);
    await expect(page.locator(".cx-stamp, .cx-layer, .cx-arm, .cx-glow, .cx-clip")).toHaveCount(0);
  });

  test("#675 pastille écartée d'un toucher : la sélection reste, elle revient en revenant sur le mot", async ({ page, hasTouch }) => {
    await open(page, git);
    await solveAll(page, git, ["REVERT"]);
    await selectWord(page, git, word(git, "REMOVE"));
    await expect(tag(page)).toBeVisible();
    await page.waitForTimeout(400); // fin du « pop » d'arrivée
    const cells = () => page.locator(".cell").evaluateAll((els) => els.map((e) => e.className.replace(/ fx-[\w-]+/g, "")).join("|")); // sans les animations passagères
    const before = await cells();
    const box = (await tag(page).boundingBox())!;
    // Juste au-dessus de la pastille : dans sa zone tactile élargie
    const at = [box.x + box.width / 2, box.y - 5] as const;
    if (hasTouch) await page.touchscreen.tap(...at);
    else await page.mouse.click(...at);
    await expect(tag(page)).toHaveCount(0);
    expect(await cells()).toBe(before);
    const first = word(git, "REMOVE");
    await page.keyboard.type(first.answer[0]); // saisir dans le mot ne la ramène pas
    await page.waitForTimeout(200);
    await expect(tag(page)).toHaveCount(0);
    const other = word(git, three[1]);
    await selectWord(page, git, other);
    await selectWord(page, git, first);
    await expect(tag(page)).toBeVisible();
  });

  test("6 mots reliés : « cthulhu merge » et +630 à ×3", async ({ page }) => {
    await open(page, sql);
    await solveAll(page, sql, six);
    const before = await score(page);
    await selectWord(page, sql, word(sql, "GREATEST"));
    await expect(tag(page)).toHaveText("merge 6 commits +630"); // #633 210 × 3
    await expect(tag(page)).toHaveClass(/\bt6\b/);
    await expectTagVisible(page);
    await solveAll(page, sql, ["GREATEST"]);
    await expect(page.locator(".cx-stamp.rare .cx-name")).toHaveText("cthulhu merge");
    await expect(page.locator(".cx-stamp.rare .cx-sub")).toHaveText("6 commits +630");
    await expectNoScroll(page);
    // 7e mot d'affilée au palier ×3 (#497 le combo multiplie aussi la cascade), niveau 2
    expect(await score(page)).toBe(before + pts("GREATEST", 7, 50) + 630);
  });
}
