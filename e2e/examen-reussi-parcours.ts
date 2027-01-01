import { expect, test, type Page } from "@playwright/test";
import { GRADES, exam, seedExam, solveAll, startExam } from "./examen-helpers";

// Examen réussi : le boss explose, l'avatar passe au nouveau grade
async function pass(page: Page, i: number) {
  await seedExam(page, { exam: i });
  await solveAll(page, await startExam(page, i));
  const screen = exam.passed(page);
  await expect(screen).toBeVisible({ timeout: 30_000 });
  return screen;
}

export function passScreenJourneys() {
  test("appuis : ignoré au début, puis explosion, puis fin ; un double appui ne bloque pas", async ({ page }) => {
    await page.clock.install();
    await page.clock.resume();
    await seedExam(page, { exam: 1 });
    await solveAll(page, await startExam(page, 1));
    const screen = exam.passed(page), boss = page.locator(".ex .ex-gone"), end = page.locator(".ex.end");
    // l'horloge est arrêtée avant l'écran, puis avancée à petits pas : on sait où en est la séquence
    await page.clock.pauseAt((await page.evaluate(() => Date.now())) + 50);
    await expect
      .poll(async () => ((await screen.count()) ? true : (await page.clock.runFor(100), false)), { timeout: 30_000, intervals: [20] })
      .toBe(true);
    const tap = () => page.locator(".ex .xp-skip").dispatchEvent("click");
    await tap(); // moins de 300 ms : rien
    await expect(boss).toHaveCount(0);
    await page.clock.runFor(350);
    await tap();
    await expect(boss).toHaveCount(1);
    await expect(end).toHaveCount(0);
    await tap();
    await expect(end).toHaveCount(1);
    await expect(screen).toContainText(GRADES[1]);
    // les boutons viennent de naître : un appui ne les déclenche pas et ne les perd pas
    const go = screen.getByRole("button", { name: "Continuer" });
    await go.click({ force: true });
    await page.clock.runFor(700);
    await expect(screen).toBeVisible();
    await go.click();
    await page.clock.runFor(700);
    await expect(page.locator(".home")).toBeVisible();
    await expect(screen).toHaveCount(0);
  });

  test("sans appui, les boutons arrivent seuls ; changer de page ferme l'écran", async ({ page }) => {
    const screen = await pass(page, 1);
    await expect(screen.getByRole("button", { name: "Continuer" })).toBeVisible({ timeout: 10_000 });
    await page.evaluate(() => (location.hash = "#/"));
    await expect(screen).toHaveCount(0);
  });

  test("animations réduites, dernier examen : l'état final tout de suite, sans défiler de côté", async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.setViewportSize({ width: 360, height: 640 });
    const screen = await pass(page, 12);
    await expect(page.locator(".ex.end")).toHaveCount(1);
    await expect(screen.getByRole("button", { name: /^Ouvrir l'univers / })).toBeInViewport({ ratio: 1 });
    await expect(screen).toHaveAccessibleName(`Examen réussi, tu passes ${GRADES[12]}`);
    expect(await screen.evaluate((el) => el.scrollWidth - el.clientWidth)).toBeLessThanOrEqual(0);
  });

  test("« Référent·e technique » tient à 360 px", async ({ page }) => {
    await page.setViewportSize({ width: 360, height: 740 });
    await pass(page, 8);
    await expect(page.locator(".ex.named .ex-big")).toHaveText(GRADES[8], { timeout: 10_000 });
    const box = await page.locator(".ex-big").evaluate((el) => el.scrollWidth - el.clientWidth);
    expect(box).toBeLessThanOrEqual(0);
  });
}
