import { expect, test, type Page } from "@playwright/test";
import { AT, GRADES, noSideScroll, seedExam, stored } from "./examen-helpers";
import { everyGrid } from "./helpers";

// #822 Profil : le grade, les 4 chiffres qui ouvrent Stats, et la ligne de la barre qui déplie les grades
const card = (page: Page) => page.locator("a.pf-card.kf");
const figures = (page: Page) => card(page).locator(".kf-c b");
const line = (page: Page) => page.locator(".appnav .cb-line");
const opener = (page: Page) => line(page).locator(".cb-open");
const panel = (page: Page) => page.getByRole("dialog", { name: "Grades" });
/** Un appui sur la ligne, à côté de l'avatar. */
const tapLine = (page: Page) => line(page).locator(".cb-s.cur, .cb-d.done").first().click({ force: true });

/** `n` grilles finies avec 3 checks. */
const seedGrids = (page: Page, n: number) =>
  page.evaluate((ids) => localStorage.setItem("merge-conflict:progress:v1", JSON.stringify(Object.fromEntries(ids.map((id) => [id, { stars: 3, best: 1000 }])))), everyGrid().slice(0, n).map((g) => g.id));

export function profilChiffres() {
  test("les chiffres sont ceux de Stats ; seuls ceux qui ont monté défilent, une seule fois", async ({ page }) => {
    await seedExam(page, { exam: 3, missing: 40 });
    await page.goto("./#/profil");
    await expect(figures(page)).toHaveCount(4);
    await expect(card(page).locator("em")).toHaveCount(0); // première visite
    const notions = await figures(page).nth(3).textContent();
    await seedGrids(page, 2);
    await page.reload();
    await expect(card(page).locator("em")).toHaveCount(3); // points, grilles, à 3 checks
    await expect(card(page).locator(".kf-c.hit")).toHaveCount(3);
    await expect(figures(page).nth(1)).toHaveText("2");
    await expect(figures(page).nth(2)).toHaveText("2");
    await expect(figures(page).nth(3)).toHaveText(notions!);
    const points = (await figures(page).first().textContent())!;
    await expect(card(page)).toHaveAccessibleName(`Stats : ${points} points, 2 grilles, 2 à 3 checks, ${notions} notions`.replace(/\u00a0/g, " "));
    await page.reload();
    await expect(card(page).locator("em")).toHaveCount(0);

    await card(page).click();
    await expect(page).toHaveURL(/#\/stats$/);
    await expect(page.locator(".st-num")).toHaveText(points);
    await expect(page.locator(".st-count")).toContainText("2/");
    await page.getByRole("link", { name: /Retour/ }).click();
    await expect(page).toHaveURL(/#\/profil$/);
  });

  test("le profil : le grade, et plus de carrière, de dernières notions ni d'examen", async ({ page }) => {
    await seedExam(page, { exam: 3 });
    await page.goto("./#/profil");
    await expect(page.locator(".kf-grade")).toHaveText(GRADES[2]);
    await expect(page.locator(".career, .cl-commit, .exam-pill, .exam-boss, .cb-line")).toHaveCount(0);
    await noSideScroll(page);
  });

  for (const [what, exam, current, next] of [
    ["sans grade", 0, null, GRADES[0]],
    ["au milieu", 5, GRADES[4], GRADES[5]],
    ["au dernier grade", GRADES.length, GRADES[GRADES.length - 1], null],
  ] as const) {
    test(`le panneau des grades, ${what}`, async ({ page }) => {
      await page.addInitScript(([grade]) => {
        sessionStorage.setItem("merge-conflict:intro-seen", "1");
        localStorage.setItem("merge-conflict:grade-seen:v2", String(grade));
        localStorage.setItem("merge-conflict:exams:v1", "{}");
      }, [exam - 1]);
      await page.goto("./#/");
      await tapLine(page);
      await expect(panel(page)).toBeVisible();
      await expect(panel(page).locator(".gp-r")).toHaveCount(13);
      await expect(panel(page).locator("[aria-current]")).toHaveText(current ? [current] : []);
      await expect(panel(page).locator(".gp-r.next span")).toHaveText(next ? [next] : []);
      await expect(panel(page).locator(".gp-r.done")).toHaveCount(Math.max(0, exam - 1));
      await noSideScroll(page);
    });
  }

  test("le suivant : le compte de notions, « Examen prêt », ou les grilles à finir", async ({ page }) => {
    await seedExam(page, { exam: 3, missing: 40 });
    await page.goto("./#/notions");
    await tapLine(page);
    await expect(panel(page).locator(".gp-r.next small")).toHaveText(new RegExp(`^${(AT[3] - 40).toLocaleString("fr-FR")} / .* notions$`));
  });

  for (const [what, refused, note] of [["prêt", undefined, "Examen prêt"], ["refusé", { attempt: 1, done: [] }, /^Examen dans \d+ grilles?$/]] as const) {
    test(`le suivant, examen ${what}`, async ({ page }) => {
      await seedExam(page, { exam: 3, refused: refused && { ...refused, done: [] } });
      await page.addInitScript(() => {
        const key = "merge-conflict:onboarding:v1", o = JSON.parse(localStorage.getItem(key)!);
        localStorage.setItem(key, JSON.stringify({ ...o, met: ["exam:wake:3"] }));
      });
      await page.goto("./#/notions");
      await tapLine(page);
      await expect(panel(page).locator(".gp-r.next small")).toHaveText(note);
    });
  }

  test("un appui, Échap ou le retour referment, sans changer d'écran ; clavier", async ({ page }) => {
    await seedExam(page, { exam: 3, missing: 40 });
    // Le geste retour d'Android passe par CloseWatcher : on en joue un à la main (comme stores.spec)
    await page.addInitScript(() => {
      const open: { onclose: (() => void) | null }[] = [];
      class Fake {
        onclose: (() => void) | null = null;
        constructor() {
          open.push(this);
        }
        destroy() {
          const i = open.indexOf(this);
          if (i >= 0) open.splice(i, 1);
        }
      }
      Object.assign(window, { CloseWatcher: Fake, back: () => open.at(-1)?.onclose?.(), watching: () => open.length });
    });
    await page.goto("./#/");
    await page.goto("./#/notions");
    await expect(page.getByRole("heading", { name: "Notions", exact: true })).toBeVisible(); // l'écran attend le texte des fiches
    await tapLine(page);
    await expect(panel(page)).toBeFocused();
    await expect(opener(page)).toHaveAttribute("aria-expanded", "true");
    await panel(page).locator(".gp-r").first().click();
    await expect(page.locator(".gp-veil")).toHaveCount(0);
    await expect(page).toHaveURL(/#\/notions$/);

    await opener(page).focus();
    await expect(opener(page)).toHaveAccessibleName(/notions vers .+, voir les grades$/);
    await page.keyboard.press("Enter");
    await expect(panel(page)).toBeFocused();
    await page.keyboard.press("Escape");
    await expect(page.locator(".gp-veil")).toHaveCount(0);
    await expect(opener(page)).toBeFocused();
    await expect(opener(page)).toHaveAttribute("aria-expanded", "false");

    await tapLine(page);
    await expect(panel(page)).toBeVisible();
    await page.evaluate(() => (window as unknown as { back: () => void }).back());
    await expect(page.locator(".gp-veil")).toHaveCount(0);
    await expect(page).toHaveURL(/#\/notions$/);
    expect(await page.evaluate(() => (window as unknown as { watching: () => number }).watching())).toBe(0);
    // un changement d'écran referme aussi
    await tapLine(page);
    await page.goBack();
    await expect(page.locator(".gp-veil")).toHaveCount(0);
    await expect(page).toHaveURL(/#\/$/);
  });

  test("l'avatar et le bouton « Examen » n'ouvrent pas le panneau", async ({ page }) => {
    await seedExam(page, { exam: 3 });
    await page.goto("./#/notions");
    await expect(line(page).locator("button.cb-exam")).toBeVisible({ timeout: 20_000 });
    await line(page).locator(".ab-av").click();
    await expect(page.getByRole("menu")).toBeVisible();
    await expect(panel(page)).toHaveCount(0);
    await page.keyboard.press("Escape");
    await line(page).locator("button.cb-exam").click();
    await expect(page.locator(".exam-ov [role=dialog]")).toBeVisible();
    await expect(panel(page)).toHaveCount(0);
    expect(await stored(page, "onboarding:v1")).toBeTruthy();
  });

  test("mouvement réduit : valeurs et panneau posés d'emblée", async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await seedExam(page, { exam: 3, missing: 40 });
    await page.goto("./#/profil");
    await seedGrids(page, 1);
    await page.reload();
    await expect(card(page).locator("em").first()).toBeVisible();
    await expect(figures(page).nth(1)).toHaveText("1");
    await page.goto("./#/");
    await tapLine(page);
    expect(await panel(page).evaluate((el) => el.closest(".gp-veil")!.getAnimations({ subtree: true }).length)).toBe(0);
  });

  test("à 360 x 548, les 13 grades tiennent sans défiler", async ({ page }) => {
    await page.setViewportSize({ width: 360, height: 548 });
    await seedExam(page, { exam: 3, missing: 40 });
    await page.goto("./#/");
    await tapLine(page);
    await panel(page).evaluate((el) => Promise.all(el.getAnimations({ subtree: true }).map((a) => a.finished)));
    const box = (await panel(page).boundingBox())!;
    expect(box.x).toBeGreaterThanOrEqual(8);
    expect(box.x + box.width).toBeLessThanOrEqual(352);
    expect(box.y + box.height).toBeLessThanOrEqual(548);
    await noSideScroll(page);
  });
}
