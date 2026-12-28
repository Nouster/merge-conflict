import { readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";
import { expect, test, type Page } from "@playwright/test";
import { guessMystery, loadGrid, open, playable, solveWord } from "./helpers";

// #720 Dégradé de deux couleurs. Aucune branche n'en a encore : on donne à POO celles de ML/Data dans le site servi.
const C1 = "#9d8cff", C2 = "#5ef2d6";
const g = loadGrid("poo", 1);
const words = readdirSync(join(process.cwd(), "content", "fiches", "poo"))
  .map((f) => readFileSync(join(process.cwd(), "content", "fiches", "poo", f), "utf8"))
  .filter((s) => /^niveau: 1$/m.test(s))
  .map((s) => s.match(/^mot: (.*)$/m)![1].trim().replace(/^"(.*)"$/, "$1"))
  .slice(0, 4);
const done = Object.fromEntries(["poo-1", "poo-1-2", "poo-1-3", "poo-1-4", "poo-1-5", "poo-2"].map((id) => [id, { best: 6000, stars: 2, plays: 1 }]));

async function twoColours(page: Page) {
  let patched = false;
  await page.route(/\/assets\/.*\.js$/, async (route) => {
    const res = await route.fetch();
    const body = await res.text();
    const out = body.replace('color:"#f2c618"', `color:"${C1}",color2:"${C2}"`);
    patched ||= out !== body;
    await route.fulfill({ response: res, body: out });
  });
  return () => expect(patched, "branche POO trouvée dans le site servi").toBe(true);
}

const seed = (page: Page) =>
  page.addInitScript(
    ([p, n]) => {
      sessionStorage.setItem("merge-conflict:intro-seen", "1");
      if (sessionStorage.getItem("seeded")) return;
      sessionStorage.setItem("seeded", "1");
      localStorage.setItem("merge-conflict:progress:v1", p);
      localStorage.setItem("merge-conflict:notions:v1", n);
    },
    [JSON.stringify(done), JSON.stringify({ poo: words })],
  );

const css = (page: Page, sel: string, prop: string) => page.locator(sel).first().evaluate((el, p) => getComputedStyle(el).getPropertyValue(p), prop);

export function twoColourScreens() {
  test.use({ serviceWorkers: "block" });

  test("accueil, Notions, Stats : le dégradé sur la branche à deux couleurs, les autres inchangées", async ({ page }) => {
    const check = await twoColours(page);
    await seed(page);
    await page.goto("./#/");
    const lv = '.gg-lv[data-theme="poo"]';
    await expect(page.locator(lv).first()).toHaveClass(/\btwo\b/);
    check();
    expect(await css(page, `${lv} .gg-lane.on`, "background-image")).toContain("linear-gradient");
    const tints = await page.locator(lv).evaluateAll((els) => els.map((el) => (el as HTMLElement).style.getPropertyValue("--c")));
    expect(tints).toEqual([17, 50, 83].map((p) => `color-mix(in oklab, ${C1}, ${C2} ${p}%)`));
    await expect(page.locator('.gg-lv[data-theme="git"].two')).toHaveCount(0);
    expect(await css(page, '.gg-lv[data-theme="git"] .gg-lane', "background-image")).toBe("none");

    await page.goto("./#/notions");
    await page.locator('.np-branch[data-theme="poo"]').click();
    await expect(page.locator("main.notions")).toHaveClass(/\btwo\b/);
    expect(await css(page, '.np-branch[aria-pressed="true"]', "background-image")).toContain("linear-gradient");
    await expect(page.locator('.np-branch[aria-pressed="true"] linearGradient')).toHaveCount(1);
    expect(await css(page, ".nb-gauge span", "background-image")).toContain("linear-gradient");
    expect(await css(page, ".np-card", "background-image")).toContain("linear-gradient");
    const chips = await page.locator(".np-board > li:has(button.notion)").evaluateAll((els) => els.map((el) => (el as HTMLElement).style.getPropertyValue("--c")));
    expect(chips[0]).toContain(" 0%)");
    expect(chips.at(-1)).toContain(" 100%)");
    await expect(page.locator(".np-die linearGradient")).toHaveCount(0); // logo d'une puce : une couleur
    await page.locator('.np-branch[data-theme="git"]').click();
    await expect(page.locator("main.notions")).not.toHaveClass(/\btwo\b/);
    expect(await css(page, ".np-card", "background-image")).toBe("none");

    await page.goto("./#/stats");
    const seg = '.st-seg[data-theme="poo"]';
    expect(await css(page, `${seg} .st-fill i`, "background-image")).toContain("linear-gradient");
    await expect(page.locator(`${seg} linearGradient`)).toHaveCount(1);
    expect(await css(page, '.st-seg[data-theme="git"] .st-fill i', "background-image")).toBe("none");
  });

  test("grille et fin de grille : bord, circuit et liseré", async ({ page }) => {
    const check = await twoColours(page);
    await open(page, g);
    check();
    expect(await css(page, ".grid-wrap.two", "background-image")).toContain("135deg");
    const zones = await page.locator(".grid-wrap .cz").evaluateAll((els) => els.map((el) => (el as HTMLElement).style.getPropertyValue("--z")));
    expect(zones).toHaveLength(8);
    expect(zones[0]).toContain(" 0%)");
    expect(zones[7]).toContain(" 100%)");
    await guessMystery(page, g.mystery.answer);
    for (const w of playable(g)) await solveWord(page, g, w);
    const card = page.locator("dialog.end .end-card");
    await expect(card).toBeVisible({ timeout: 20_000 });
    await expect(card).toHaveClass(/\btwo\b/);
    expect(await css(page, "dialog.end .end-card", "background-image")).toContain("linear-gradient");
  });
}
