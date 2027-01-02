import { expect, test, type Page } from "@playwright/test";

// #174 git init sur un petit téléphone : la bulle ne cache ni le mot en cours ni le clavier
test.use({ storageState: { cookies: [], origins: [] } });

const overlap = (a: { x: number; y: number; width: number; height: number }, b: { x: number; y: number; width: number; height: number }) =>
  Math.max(0, Math.min(a.x + a.width, b.x + b.width) - Math.max(a.x, b.x)) * Math.max(0, Math.min(a.y + a.height, b.y + b.height) - Math.max(a.y, b.y));

const open = (page: Page) =>
  page.addInitScript(() => {
    sessionStorage.setItem("merge-conflict:intro-seen", "1");
    localStorage.setItem("merge-conflict:sound:v1", JSON.stringify({ ambiance: false, effets: false, asked: true }));
  });

for (const width of [360, 390]) {
  test(`téléphone ${width} px : les bulles de git init évitent le mot en cours et le clavier`, async ({ page }) => {
    await page.setViewportSize({ width, height: 740 });
    await open(page);
    await page.goto("./#/");
    await expect(page).toHaveURL(/#\/init$/);
    const tip = page.locator(".tip-bubble");
    const commit = async (w: string) => {
      await page.keyboard.type(w);
      await page.keyboard.press("Enter");
    };
    const check = async (text: string) => {
      await expect(tip).toHaveText(text);
      await page.waitForTimeout(600);
      const t = (await tip.boundingBox())!;
      expect(t.x).toBeGreaterThanOrEqual(0);
      expect(t.x + t.width).toBeLessThanOrEqual(width);
      expect(overlap(t, (await page.locator(".keyboard").boundingBox())!)).toBe(0);
      for (const c of await page.locator(".cell.in-word").all()) expect(overlap(t, (await c.boundingBox())!)).toBe(0);
      // une ligne à 390 px, deux au plus à 360
      expect(t.height).toBeLessThanOrEqual(width >= 390 ? 48 : 70);
    };
    await check("hint: Tape le mot, puis commit.");
    await commit("COMMIT");
    await commit("GIT");
    await check("hint: Devine le mot doré avant la fin.");
    await commit("BRANCH");
    await check("hint: Bloqué ? Touche Debug ◆.");
    expect((await page.getByRole("button", { name: "Passer" }).boundingBox())!.height).toBeGreaterThanOrEqual(44);
  });
}

test("#828 téléphone : passer git init montre où est la première grille", async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 640 });
  await open(page);
  await page.goto("./#/");
  await expect(page).toHaveURL(/#\/init$/);
  await page.getByRole("button", { name: "Passer" }).click();
  const tip = page.locator(".tip-bubble");
  // #832 la barre de carrière d'abord, sans couvrir la barre d'onglets
  await expect(tip).toHaveText("hint: Tes mots te font grimper ici.");
  expect(overlap((await tip.boundingBox())!, (await page.locator(".tabbar").boundingBox())!)).toBe(0);
  await page.mouse.click(5, 400);
  await expect(tip).toHaveText("hint: Ta première grille est ici.");
  const play = page.locator(".gg-card").getByText(/Jouer/);
  await expect(play).toBeInViewport({ ratio: 1 });
  expect(overlap((await tip.boundingBox())!, (await play.boundingBox())!)).toBe(0);
  expect(overlap((await tip.boundingBox())!, (await page.locator(".tabbar").boundingBox())!)).toBe(0);
  await play.click();
  await expect(tip).toHaveCount(0);
  await expect(page).toHaveURL(/#\/git\/1$/);
});

test("#832 téléphone : les bulles des onglets ne couvrent pas la barre d'onglets", async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 640 });
  await open(page);
  await page.addInitScript(() => localStorage.setItem("merge-conflict:onboarding:v1", JSON.stringify({ init: "done" })));
  for (const [route, text] of [["daily", "petite grille"], ["notions", "une fiche"], ["setup", "se dépensent"]]) {
    await page.goto(`./#/${route}`);
    const tip = page.locator(".tip-bubble", { hasText: text });
    await expect(tip).toBeVisible();
    const t = (await tip.boundingBox())!;
    expect(t.x).toBeGreaterThanOrEqual(0);
    expect(t.x + t.width).toBeLessThanOrEqual(360);
    expect(overlap(t, (await page.locator(".tabbar").boundingBox())!)).toBe(0);
  }
});
