import { readFileSync } from "node:fs";
import { expect, test, type Page } from "@playwright/test";
import type { Grid } from "../src/types";
import { cell, gems, guessMystery, joker, selectWord } from "./helpers";

// #748 La grille du jour : mêmes parcours sur ordinateur et téléphone

/** Mercredi 30 décembre 2026 à midi. */
const WED = new Date(2026, 11, 30, 12);
const SAT = new Date(2027, 0, 2, 12);
const day = (t: string, on: string, more: object = {}) => ({ t, g: 1, pts: 2701, errors: 2, on, at: 1, ...more });

async function seed(page: Page, days: object = {}, now = WED) {
  await page.clock.setFixedTime(now);
  await page.addInitScript((days) => {
    if (sessionStorage.getItem("daily-seed")) return;
    sessionStorage.setItem("daily-seed", "1");
    sessionStorage.setItem("merge-conflict:intro-seen", "1");
    localStorage.setItem("merge-conflict:daily:v1", JSON.stringify(days));
  }, days);
}
const gridOf = (techno: string, k = 1) => JSON.parse(readFileSync(`src/daily/${techno}-${k}.json`, "utf8")) as Grid;
const tab = (page: Page) => page.locator(".tabbar a[href='#/daily']");
const noSideScroll = async (page: Page) => expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(0);

/** Tape tous les mots qu'aucune lettre offerte n'a déjà finis, puis le merge final. */
async function finish(page: Page, g: Grid) {
  await expect(page.locator(".clue-list li").first()).toBeAttached();
  for (const w of g.words) {
    const last = w.answer.length - 1;
    const cells = [...w.answer].map((_, i) => cell(page, w.dir === "across" ? w.row : w.row + i, w.dir === "across" ? w.col + i : w.col));
    if (!(await page.locator(".clue-list li:not(.done)").count())) break;
    await selectWord(page, g, w);
    for (let i = 0; i <= last; i++) {
      const cls = (await cells[i].getAttribute("class")) ?? "";
      if (/\b(correct|revealed)\b/.test(cls)) continue;
      await cells[i].click();
      await page.keyboard.type(w.answer[i]);
    }
    await selectWord(page, g, w); // toucher une case croisée a pu changer de mot
    await page.keyboard.press("Enter");
  }
  await expect(page.locator(".clue-list li:not(.done)")).toHaveCount(0);
  await guessMystery(page, g.mystery.answer);
}

export function daily() {
  test("choisir une techno, jouer avec les ◆ d'une grille normale, finir : la case et la branche s'allument", async ({ page }) => {
    await seed(page);
    await page.goto("./#/");
    await expect(tab(page)).toHaveAccessibleName("Daily, grille du jour à jouer");
    await tab(page).click();
    await expect(page.locator(".dl-c.now")).toHaveCount(1);
    await expect(page.locator(".tabbar .tb-dot")).toHaveCount(0);
    const options = page.getByRole("radio");
    await expect(options).toHaveCount(3);
    await expect(options.first()).toHaveAttribute("aria-checked", "true");
    await options.nth(1).click();
    await expect(options.nth(1)).toHaveAttribute("aria-checked", "true");
    await expect(options.nth(1).locator("img")).toBeVisible();
    const href = await page.locator(".dl-play").getAttribute("href");
    const techno = href!.split("/").pop()!;
    await page.locator(".dl-play").click();
    await expect(page.locator(".game.daily")).toBeVisible();
    await expect(page.locator(".topbar .hud .abort")).toBeVisible();
    await expect(gems(page)).toHaveCount(3);
    await expect(page.locator(".appnav .back, .game .back")).toHaveAttribute("href", "#/daily");

    const g = gridOf(techno);
    await selectWord(page, g, g.words[2]);
    await joker(page, "Mot");
    await expect(gems(page)).toHaveCount(1);
    await selectWord(page, g, g.words[5]);
    await page.locator(".dbg-btn").click();
    await expect(page.locator(".dbg-item", { hasText: "Mot" })).toBeDisabled();
    await page.locator(".dbg-item", { hasText: "Lettre" }).isEnabled();
    await page.keyboard.press("Escape");
    await noSideScroll(page);

    await finish(page, g);
    await expect(page).toHaveURL(/#\/daily$/);
    await expect(page.locator(".dl-w.cur .dl-c.on")).toHaveCount(1);
    await expect(page.locator(".dl-st.ok")).toHaveCount(1);
    await expect(page.locator(".dl-tags button img")).toHaveCount(1);
    await expect(page.getByRole("radio")).toHaveCount(0);
    await expect(page.locator(".dl-when")).toHaveText("demain");
    await expect(page.locator(".tabbar .tb-done")).toHaveCount(1);
    await expect(page.locator(".dl-head .tb-done")).toHaveCount(1);
    // jamais de points, de grade ni de notion
    const kept = await page.evaluate(() => ["progress:v1", "points-history:v1", "notions:v1", "word-history:v1"].map((k) => localStorage.getItem(`merge-conflict:${k}`)));
    expect(kept.map((x) => (x === null || x === "[]" || x === "{}" ? null : x))).toEqual([null, null, null, null]);
    // chaque score du Daily compte pour les puces du Setup, une fois
    const pts = await page.evaluate(() => Object.values(JSON.parse(localStorage.getItem("merge-conflict:daily:v1")!) as Record<string, { pts: number }>)[0].pts);
    expect(pts).toBeGreaterThan(1000);
    const shown = new RegExp(String(pts).replace(/\B(?=(\d{3})+$)/, "\\s"));
    await page.goto("./#/stats");
    await expect(page.locator(".st-spend")).toContainText(shown);
    await expect(page.locator(".st-daily")).toContainText(shown);
    await page.goto("./#/daily");
    await page.goto(`./#/daily/${techno}`);
    await expect(page).toHaveURL(/#\/daily$/);
  });

  test("les ◆ de la réserve s'ajoutent à l'ouverture, pas une seconde fois à la reprise", async ({ page }) => {
    await seed(page);
    await page.addInitScript(() => {
      if (sessionStorage.getItem("daily-reserve")) return;
      sessionStorage.setItem("daily-reserve", "1");
      localStorage.setItem("merge-conflict:defis:v1", JSON.stringify({ cards: {}, tested: 0, bonus: 2, hinted: false, failNoted: false }));
    });
    await page.goto("./#/daily");
    await page.locator(".dl-play").click();
    await expect(gems(page)).toHaveCount(5);
    // quittée sans rien jouer : la réserve est intacte
    await page.locator(".game .back").click();
    const reserve = () => page.evaluate(() => JSON.parse(localStorage.getItem("merge-conflict:defis:v2") ?? localStorage.getItem("merge-conflict:defis:v1")!).bonus);
    expect(await reserve()).toBe(2);
    await page.locator(".dl-play").click();
    await expect(gems(page)).toHaveCount(5);
    const techno = page.url().split("/").pop()!;
    await selectWord(page, gridOf(techno), gridOf(techno).words[0]);
    await joker(page, "Mot");
    await expect(page.locator(".cell.revealed").first()).toBeVisible(); // l'aide agit quand les ◆ sont arrivés
    await expect(gems(page)).toHaveCount(3);
    await page.locator(".game .back").click();
    await page.locator(".dl-play").click();
    await expect(gems(page)).toHaveCount(3);
    expect(await page.evaluate(() => JSON.parse(localStorage.getItem("merge-conflict:defis:v2")!).bonus)).toBe(0);
  });

  test("même barre du haut qu'une grille normale", async ({ page }) => {
    await seed(page);
    const bar = async () => {
      await expect(page.locator(".topbar .hud .abort")).toBeVisible();
      await page.waitForTimeout(600); // les arrivées de la barre sont finies
      return page.locator(".topbar .hud > *").evaluateAll((els) => els.map((e) => {
        const r = e.getBoundingClientRect();
        return [e.classList[e.classList.length - 1], ...[r.x, r.y, r.width, r.height].map(Math.round)];
      }));
    };
    await page.goto("./#/git/1/1");
    await expect(page.locator(".game")).toBeVisible();
    const normal = await bar();
    await page.goto("./#/daily");
    await page.locator(".dl-play").click();
    await expect(page.locator(".game.daily")).toBeVisible();
    expect(await bar()).toEqual(normal);
  });

  test("changer de techno, abandonner en gardant les erreurs, finir : les deux autres ferment", async ({ page }) => {
    await seed(page);
    await page.goto("./#/daily");
    const radios = page.getByRole("radio");
    const open = async (i: number) => {
      await radios.nth(i).click();
      const techno = (await page.locator(".dl-play").getAttribute("href"))!.split("/").pop()!;
      await page.locator(".dl-play").click();
      await expect(page.locator(".clue-list li").first()).toBeAttached();
      return gridOf(techno);
    };
    const back = () => page.locator(".game .back").click();
    const errors = page.locator(".hud .hc-err strong");
    const reveal = async (g: Grid) => {
      await selectWord(page, g, g.words[0]);
      await joker(page, "Mot");
      await expect(page.locator(".cell.revealed").first()).toBeVisible();
    };

    const a = await open(0);
    await selectWord(page, a, a.words[1]);
    const wrong = a.words[1].answer[0] === "Z" ? "Q" : "Z";
    for (let i = 0; i < a.words[1].answer.length; i++) await page.keyboard.type(wrong);
    await page.keyboard.press("Enter");
    await expect(errors).toHaveText("1");
    await reveal(a);
    if (!(await page.locator(".topbar.compact").count())) await expect(page.locator(".topbar")).toContainText("Daily");
    await back();
    await expect(page.locator(".dl-ci")).toHaveCount(1);
    await expect(radios.nth(0)).toHaveAccessibleName(/grille commencée, 1 mots sur 16/);
    await expect(page.locator(".dl-play")).toHaveText("Reprendre ▸");

    const b = await open(1); // aucun verrou
    await reveal(b);
    await back();
    await expect(page.locator(".dl-ci")).toHaveCount(2);

    await open(0); // A intacte
    await expect(errors).toHaveText("1");
    await expect(page.locator(".cell.revealed").first()).toBeVisible();
    await page.locator(".hud .abort").click({ delay: 1500 });
    await expect(page.locator(".cell.revealed")).toHaveCount(0); // relancée sur place, erreur gardée
    await expect(errors).toHaveText("1");
    await back();
    await expect(page.locator(".dl-ci")).toHaveCount(1);
    await expect(page.locator(".dl-play")).toHaveText("Jouer ▸");
    await page.reload();
    await open(0); // A repart vide, avec son erreur
    await expect(errors).toHaveText("1");
    await expect(page.locator(".cell.revealed")).toHaveCount(0);
    await back();

    await open(1);
    await finish(page, b);
    await expect(page).toHaveURL(/#\/daily$/);
    await expect(radios).toHaveCount(0);
    await expect(page.locator(".dl-ci")).toHaveCount(0);
  });

  test("écusson : le logo de la techno, un anneau qui suit les mots, aucune case couverte", async ({ page }) => {
    await seed(page);
    await page.goto("./#/daily");
    const techno = (await page.locator(".dl-play").getAttribute("href"))!.split("/").pop()!;
    await page.locator(".dl-play").click();
    const badge = page.locator(".grid-wrap .emb");
    await expect(badge.locator(`.tl[data-k="${techno}"] img`)).toBeVisible();
    await selectWord(page, gridOf(techno), gridOf(techno).words[0]);
    await joker(page, "Mot");
    await expect.poll(() => badge.evaluate((e) => Number(e.style.getPropertyValue("--emb-p")))).toBeGreaterThan(0);
    const box = (await badge.boundingBox())!;
    const top = (await page.locator(".cell").first().boundingBox())!;
    expect(box.y + box.height).toBeLessThanOrEqual(top.y);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
  });

  test("grille pas finie : gardée, reprise le jour où sa techno est reproposée", async ({ page }) => {
    await seed(page);
    await page.goto("./#/daily");
    const techno = (await page.locator(".dl-play").getAttribute("href"))!.split("/").pop()!;
    await page.locator(".dl-play").click();
    const g = gridOf(techno);
    await selectWord(page, g, g.words[0]);
    await joker(page, "Mot");
    await expect(page.locator(".cell.revealed").first()).toBeVisible();
    await page.locator(".game .back").click();
    await page.clock.setFixedTime(new Date(2027, 0, 5, 12));
    await page.evaluate((t) => localStorage.setItem("merge-conflict:daily-today:v1", JSON.stringify({ date: "2027-01-05", ids: [t, ...["js", "php", "css"].filter((x) => x !== t)].slice(0, 3), pick: t })), techno);
    await page.reload();
    await expect(page.locator(".dl-play")).toHaveText("Reprendre ▸");
    await page.locator(".dl-play").click();
    await expect(page.locator(".cell.revealed").first()).toBeVisible();
  });

  test("bulles sur chaque sorte de jour et sur un label, à 360 px sans défilement de côté", async ({ page }) => {
    await page.setViewportSize({ width: 360, height: 740 });
    await seed(page, { "2026-12-28": day("java", "2026-12-28") });
    await page.goto("./#/daily");
    const tip = page.locator(".dl-tip");
    for (const [key, text] of [["2026-12-28", /Java.*2\s?701 pts.*2 erreurs/s], ["2026-12-29", /Pas de grille jouée.*Rattrapable ce week-end/s], ["2026-12-30", /Grille du jour, à jouer/], ["2026-12-31", /À venir/]] as const) {
      await page.locator(`.dl-wall [data-day="${key}"]`).click();
      await expect(tip).toContainText(text);
      await page.keyboard.press("Escape");
      await expect(tip).toHaveCount(0);
      await page.locator(`.dl-st[data-day="${key}"]`).focus();
      await page.keyboard.press("Enter");
      await expect(tip).toContainText(text);
      await page.keyboard.press("Escape");
    }
    await page.locator(".dl-tags button").click();
    await expect(tip).toContainText(/1 grille.*Record 2\s?701 pts/s);
    await expect(page.locator(".dl-tags img, .dl-n img").first()).toBeVisible();
    await noSideScroll(page);
    await page.locator(".dl-play").click();
    await page.locator(".hud .hc-score strong").evaluate((e) => (e.textContent = "99\u202f999"));
    await noSideScroll(page);
  });

  test("samedi : le premier jour manqué se rattrape et la case de ce jour s'allume (animations réduites)", async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await seed(page, { "2026-12-28": day("java", "2026-12-28") }, SAT);
    await page.goto("./#/daily");
    await expect(page.locator('.dl-wall [data-day="2026-12-29"]')).toHaveClass(/now/);
    await page.locator('.dl-wall [data-day="2026-12-30"]').click();
    await expect(page.locator(".dl-tip")).toContainText("Rattrapable demain");
    await page.keyboard.press("Escape");
    const techno = (await page.locator(".dl-play").getAttribute("href"))!.split("/").pop()!;
    await page.locator(".dl-play").click();
    await finish(page, gridOf(techno, techno === "java" ? 2 : 1));
    await expect(page).toHaveURL(/#\/daily$/);
    await expect(page.locator('.dl-wall [data-day="2026-12-29"]')).toHaveClass(/\bon\b/);
    await expect(page.locator(".dl-c.wait")).toHaveCount(0);
    await expect(page.getByRole("radio")).toHaveCount(0);
    await expect(page.locator(".dl-when")).toHaveText("demain");
  });
}
