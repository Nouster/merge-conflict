import { expect, test, type Page } from "@playwright/test";
import { AT, GRADES, NEED, exam, holdAbort, playable as examPlayable, seedExam, startExam } from "./examen-helpers";
import { everyGrid, guessMystery, loadGrid, loadGridK, open, playable, solveWord } from "./helpers";

// #808 La carte dorée du boss à l'accueil, et la pastille « Tenter » au profil et en fin de grille
const boss = (page: Page) => page.locator(".exam-boss");

/** Rien ne dépasse de l'écran, ni d'un bouton d'examen. */
async function fits(page: Page, where: string) {
  const bad = await page.evaluate(() => {
    const out: string[] = [];
    if (document.documentElement.scrollWidth > innerWidth) out.push("page");
    for (const el of document.querySelectorAll<HTMLElement>(".exam-boss, .exam-boss .exam-t, .exam-boss .exam-t *, .cl-ready, .cl-ready .cl-bname *, button.exam-pill")) {
      const r = el.getBoundingClientRect();
      if (r.width && (r.left < -0.5 || r.right > innerWidth + 0.5 || el.scrollWidth > el.clientWidth + 1 && getComputedStyle(el).display !== "inline")) out.push(`${el.className} ${el.textContent}`);
    }
    const pill = document.querySelector(".cl-ready button.exam-pill")?.getBoundingClientRect();
    const name = document.querySelector(".cl-ready .cl-bname")?.getBoundingClientRect();
    if (pill && name && pill.left < name.right - 0.5 && pill.top < name.bottom - 0.5 && pill.bottom > name.top + 0.5) out.push("pastille sur le nom");
    return out;
  });
  expect(bad, where).toEqual([]);
}

export function bossJourneys() {
  test.describe.configure({ timeout: 120_000 });

  test("carte du boss : sous la carte de HEAD, même largeur ; toute la carte ouvre la consigne", async ({ page }) => {
    await seedExam(page, { exam: 1 });
    await page.goto("./#/");
    await expect(boss(page)).toHaveAccessibleName(`Tenter l'examen ${GRADES[1]}, Code review`);
    await expect(boss(page)).toContainText(`Examen ${GRADES[1]}`);
    await expect(page.locator(".gg-card .exam-boss, .gg-exam")).toHaveCount(0);
    // #810 La carte se pose après le réveil du boss : mesurer une fois posée
    await boss(page).evaluate((el) => Promise.all(el.getAnimations().map((x) => x.finished)));
    const at = await page.evaluate(() => {
      const b = document.querySelector(".exam-boss")!.getBoundingClientRect();
      const card = document.querySelector(".exam-slot")!.previousElementSibling!.getBoundingClientRect();
      return { dx: b.x - card.x, dw: b.width - card.width, gap: b.y - card.bottom, height: b.height };
    });
    expect(Math.abs(at.dx)).toBeLessThan(1);
    expect(Math.abs(at.dw)).toBeLessThan(1);
    expect(Math.round(at.gap)).toBe(12);
    expect(at.height).toBeGreaterThanOrEqual(68);
    await boss(page).locator(".exam-t").click();
    await expect(exam.card(page)).toContainText("Code review");
  });

  test("examen en pause : la carte reprend, et le profil aussi", async ({ page }) => {
    await seedExam(page, { exam: 1 });
    await startExam(page, 1);
    await page.getByRole("link", { name: /Retour/ }).first().click();
    await expect(boss(page)).toContainText(/En pause · 0\/\d+/);
    await expect(boss(page)).toHaveAccessibleName(/^Reprendre l'examen Alternant·e, Code review, 0 mot sur \d+$/);
    await page.goto("./#/profil");
    await page.getByRole("button", { name: /^Reprendre l'examen/ }).click();
    await examPlayable(page);
  });

  test("après un refus : la même carte, éteinte et sans bouton", async ({ page }) => {
    await seedExam(page, { exam: 1, refused: { attempt: 1, done: [] } });
    await page.goto("./#/");
    const wait = page.getByRole("region", { name: `Examen ${GRADES[1]}` });
    await expect(wait).toContainText("Code review");
    await expect(wait).toContainText(`Encore ${NEED} grilles`);
    await expect(wait.getByRole("button")).toHaveCount(0);
    await expect(boss(page)).toHaveCount(0);
  });

  test("l'examen rouvre : l'étape se joue, puis la carte redevient dorée et l'hexagone se rallume", async ({ page }) => {
    const done = everyGrid().filter((g) => g.theme === "git").map((g) => g.id).slice(0, NEED);
    await seedExam(page, { exam: 1, refused: { attempt: 1, done } });
    await page.goto("./#/");
    await expect(boss(page)).toHaveClass(/relit/, { timeout: 20_000 });
  });

  test("animations réduites : ni battement ni arrivée", async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await seedExam(page, { exam: 1 });
    await page.goto("./#/");
    await expect(boss(page)).toBeVisible();
    expect(await boss(page).evaluate((el) => el.getAnimations({ subtree: true }).length)).toBe(0);
  });

  test("les 12 examens tiennent à 360 px, à l'accueil et au profil", async ({ page, context }) => {
    for (let i = 1; i < GRADES.length; i++) {
      const p = await context.newPage();
      await p.setViewportSize({ width: 360, height: 740 });
      await seedExam(p, { exam: i });
      await p.goto("./#/");
      await expect(boss(p)).toBeVisible();
      await fits(p, `accueil, ${GRADES[i]}`);
      await p.goto("./#/profil");
      await expect(p.getByRole("button", { name: `Tenter l'examen ${GRADES[i]}` })).toBeVisible();
      await fits(p, `profil, ${GRADES[i]}`);
      await p.close();
    }
    await page.close();
  });

  test("fin de grille : la pastille sur la carte en or, la grille suivante attend pendant l'examen", async ({ page }) => {
    const g = loadGrid("poo", 1);
    const known = everyGrid().filter((x) => x.theme !== "poo").flatMap((x) => [...x.words, x.mystery].map((w) => [x.theme, w.answer] as const));
    const words: Record<string, string[]> = {};
    let n = 0;
    for (const [t, a] of known) {
      if (n >= AT[1]) break;
      if (words[t]?.includes(a)) continue;
      (words[t] ??= []).push(a);
      n++;
    }
    await seedExam(page, { exam: 1 });
    await page.addInitScript((w) => {
      localStorage.setItem("merge-conflict:notions:v1", JSON.stringify(w));
      const help = JSON.parse(localStorage.getItem("merge-conflict:onboarding:v1") ?? "{}");
      localStorage.setItem("merge-conflict:onboarding:v1", JSON.stringify({ ...help, met: ["exam:1.0"] }));
    }, words);
    await open(page, g);
    await guessMystery(page, g.mystery.answer);
    for (const w of playable(g)) await solveWord(page, g, w);
    const line = page.locator("dialog.end .xp-card .exam-end");
    await expect(line).toContainText("Code review", { timeout: 20_000 });
    await expect(line).toContainText(`Examen ${GRADES[1]}`);
    await line.getByRole("button", { name: `Tenter l'examen ${GRADES[1]}` }).click();
    await exam.card(page).getByRole("button", { name: `Commencer l'examen ${GRADES[1]}` }).click();
    await examPlayable(page);
    await holdAbort(page);
    await expect(exam.card(page).getByRole("button", { name: `Grille suivante : ${loadGridK("poo", 1, 2).title} 2/5` })).toBeVisible();
  });
}
