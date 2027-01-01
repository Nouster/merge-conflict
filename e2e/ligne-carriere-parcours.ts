import { expect, test, type Page } from "@playwright/test";
import { AT, GRADES, exam, noSideScroll, seedExam, stored } from "./examen-helpers";

// #810 La ligne de carrière dans la barre des onglets, et le réveil du boss
const line = (page: Page) => page.locator(".appnav .cb-line");
const avatar = (page: Page) => line(page).locator(".ab-av");
const examButton = (page: Page) => line(page).locator("button.cb-exam");
const wake = (page: Page) => page.locator(".cb-wake");

/** L'examen est déjà annoncé : le bouton est là tout de suite. */
const woken = (page: Page, i: number) =>
  page.addInitScript((i) => {
    const key = "merge-conflict:onboarding:v1";
    const o = JSON.parse(localStorage.getItem(key)!);
    if (!o.met.includes(`exam:wake:${i}`)) localStorage.setItem(key, JSON.stringify({ ...o, met: [...o.met, `exam:wake:${i}`] }));
  }, i);

async function insideScreen(page: Page) {
  const menu = page.getByRole("menu");
  await expect(menu).toBeVisible();
  await expect.poll(() => menu.evaluate((el) => {
    const r = el.getBoundingClientRect();
    return r.left >= 0 && r.right <= innerWidth;
  })).toBe(true);
}

export function ligneCarriere() {
  test("la ligne est sur les 4 onglets, pas en partie ni sur le profil", async ({ page }) => {
    await seedExam(page, { exam: 3, missing: 40 });
    for (const path of ["./#/", "./#/daily", "./#/notions", "./#/setup"]) {
      await page.goto(path);
      await expect(line(page)).toBeVisible();
      await expect(line(page).locator(".cb-d")).toHaveCount(GRADES.length - 1);
      await expect(line(page).locator(".cb-text")).toContainText(`sur ${AT[3].toLocaleString("fr-FR")} notions vers ${GRADES[3]}`);
      await expect(examButton(page)).toHaveCount(0);
      await noSideScroll(page);
    }
    for (const path of ["./#/profil", "./#/poo/1"]) {
      await page.goto(path);
      await expect(page.locator(".appnav, .topbar").first()).toBeVisible();
      await expect(page.locator(".cb-line")).toHaveCount(0);
    }
  });

  test("un appui sur la ligne ouvre le profil", async ({ page }) => {
    await seedExam(page, { exam: 3, missing: 40 });
    await page.goto("./#/");
    await line(page).locator(".cb-s.cur").click({ force: true });
    await expect(page).toHaveURL(/#\/profil$/);
  });

  for (const i of [0, GRADES.length - 1]) {
    test(`le menu de l'avatar reste dans l'écran (${i ? "dernier grade" : "sans grade"})`, async ({ page }) => {
      await page.addInitScript((grade) => {
        sessionStorage.setItem("merge-conflict:intro-seen", "1");
        localStorage.setItem("merge-conflict:grade-seen:v2", String(grade));
        localStorage.setItem("merge-conflict:exams:v1", "{}");
      }, i ? i : -1);
      await page.goto("./#/");
      await expect(line(page).locator(".cb-boss")).toHaveCount(0);
      await avatar(page).click();
      await insideScreen(page);
    });
  }

  test("après une grille, la ligne avance avec les notions gagnées", async ({ page }) => {
    await seedExam(page, { exam: 3, missing: 40 });
    await page.addInitScript((n) => {
      if (localStorage.getItem("merge-conflict:bar-notions:v1") === null) localStorage.setItem("merge-conflict:bar-notions:v1", String(n));
    }, AT[3] - 70);
    await page.goto("./#/notions");
    await expect(page.locator(".cb-plus")).toHaveText("+30");
    const want = (AT[3] - 40) / AT[3];
    await expect.poll(() => line(page).evaluate((el) => Number((el as HTMLElement).style.getPropertyValue("--k")))).toBeCloseTo(want, 4);
    await page.reload();
    await expect(line(page)).toBeVisible();
    await expect(page.locator(".cb-fly")).toHaveCount(0);
  });

  test("le boss se réveille une fois ; un appui abrège et le bouton « Examen » ouvre la consigne", async ({ page }) => {
    await seedExam(page, { exam: 3 });
    await page.goto("./#/notions");
    await expect(wake(page)).toContainText(`Examen prêt${GRADES[3]}`);
    await expect(wake(page)).toHaveAttribute("role", "status");
    await page.mouse.click(5, 300);
    await expect(wake(page)).toHaveCount(0);
    await expect(examButton(page)).toHaveAccessibleName(new RegExp(`^Tenter l'examen ${GRADES[3]}, `));
    expect((await examButton(page).boundingBox())!.height).toBeGreaterThanOrEqual(44);
    await noSideScroll(page);
    expect((await stored(page, "onboarding:v1")).met).toContain("exam:wake:3");
    await page.reload();
    await expect(examButton(page)).toBeVisible();
    await page.waitForTimeout(1200);
    await expect(wake(page)).toHaveCount(0);
    await examButton(page).click();
    await expect(exam.card(page)).toBeVisible();
  });

  test("à l'accueil, la carte du boss se pose après le réveil", async ({ page }) => {
    await seedExam(page, { exam: 3 });
    await page.goto("./#/");
    await expect(wake(page)).toBeVisible();
    await expect(page.locator(".exam-boss")).toHaveCount(0);
    await expect(wake(page)).toHaveCount(0);
    await expect(page.locator(".exam-boss")).toBeVisible();
    await expect(examButton(page)).toBeVisible();
  });

  test("après un refus : hexagone gris sans bouton, puis le bouton revient sans rejouer le réveil", async ({ page }) => {
    await seedExam(page, { exam: 3, refused: { attempt: 1, done: [] } });
    await page.goto("./#/notions");
    await expect(line(page).locator(".cb-boss.wait")).toBeVisible();
    await expect(examButton(page)).toHaveCount(0);
    await page.evaluate(() => localStorage.setItem("merge-conflict:exams:v1", JSON.stringify({ 3: { attempt: 1, done: ["a", "b"] } })));
    await page.reload();
    await expect(examButton(page)).toBeVisible();
    await page.waitForTimeout(1200);
    await expect(wake(page)).toHaveCount(0);
  });

  test("examen en pause : « Reprendre », sans réveil", async ({ page }) => {
    await seedExam(page, { exam: 3 });
    await woken(page, 3);
    await page.goto("./#/examen");
    await expect(page.locator(".game.exam")).toBeVisible();
    await page.goto("./#/notions");
    await expect(examButton(page)).toHaveAccessibleName(/^Reprendre l'examen/);
    await expect(wake(page)).toHaveCount(0);
  });

  test("mouvement réduit : annonce fixe, sans battement", async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await seedExam(page, { exam: 3 });
    await page.goto("./#/notions");
    await expect(wake(page)).toHaveClass(/still/);
    await expect(page.locator(".cb-bit, .cb-ring")).toHaveCount(0);
    await expect(wake(page)).toHaveCount(0);
    expect(await examButton(page).evaluate((el) => getComputedStyle(el).animationName)).toBe("none");
  });

  test("à 360 px, les 13 grades et le bouton tiennent dans la barre", async ({ page }) => {
    await page.setViewportSize({ width: 360, height: 740 });
    await seedExam(page, { exam: 3 });
    await woken(page, 3);
    await page.goto("./#/");
    await expect(examButton(page)).toBeVisible();
    const sound = (await page.locator(".appnav .mutebtn").boundingBox())!;
    expect(sound.x + sound.width).toBeLessThanOrEqual(360);
    const last = (await line(page).locator(".cb-d").last().boundingBox())!;
    expect(last.x + last.width).toBeLessThanOrEqual(sound.x);
    await noSideScroll(page);
  });
}
