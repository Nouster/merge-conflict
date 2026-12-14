import { expect, test } from "@playwright/test";

// #302 Accroche animée à la place du paragraphe d'intro
const seed = (page: import("@playwright/test").Page) =>
  page.addInitScript(() => sessionStorage.setItem("merge-conflict:intro-seen", "1"));

test("accueil : sur-titre et accroche, plus de paragraphe, état final après l'animation", async ({ page }) => {
  await seed(page);
  await page.goto("./#/");
  await expect(page.locator(".hero .lead")).toHaveCount(0);
  await expect(page.locator(".tl-kicker")).toHaveText("mots croisés · pour devs");
  await expect(page.locator(".tl-line")).toHaveText(/^Résous les .*conflits.*, trouve le merge\.$/);
  await expect(page.locator(".tagline")).toHaveClass(/tl-done/, { timeout: 4000 });
  await expect(page.locator(".tl-mk").first()).toHaveAttribute("aria-hidden", "true");
  await expect(page.locator(".tl-ico")).toHaveAttribute("aria-hidden", "true");
});

test("mouvement réduit : état final direct, sans animation", async ({ page }) => {
  await seed(page);
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("./#/");
  await expect(page.locator(".tagline")).toHaveClass(/tl-done/);
  await expect(page.locator(".tagline")).toHaveClass(/tl-static/);
  await expect(page.locator(".tagline")).not.toHaveClass(/tl-play/);
});

test("360 px : l'accroche tient sans débordement", async ({ page }) => {
  await seed(page);
  await page.setViewportSize({ width: 360, height: 740 });
  await page.goto("./#/");
  const w = await page.locator(".tl-line").evaluate((e) => [e.scrollWidth, e.clientWidth]);
  expect(w[0]).toBeLessThanOrEqual(w[1]);
});

// #335 clochette quand l'icône merge apparaît
test("clochette jouée une fois quand l'icône merge apparaît", async ({ page }) => {
  await page.addInitScript(() => {
    sessionStorage.setItem("merge-conflict:intro-seen", "1");
    localStorage.setItem("merge-conflict:sound:v1", JSON.stringify({ ambiance: false, effets: true, asked: true, hinted: true }));
  });
  await page.goto("./#/");
  await page.mouse.click(5, 5);
  const ev = () => page.evaluate(() => (window as unknown as { __mcSound: { events: string[] } }).__mcSound.events.filter((e) => e === "tlbell").length);
  await expect.poll(ev, { timeout: 5000 }).toBe(1);
});
