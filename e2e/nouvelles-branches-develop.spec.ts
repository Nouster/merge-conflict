import { expect, test } from "@playwright/test";
import { guessMystery, loadGrid, open, ordered, solveWord } from "./helpers";

// #186 #193 #194 Web/API, Sécurité et IaC : en préparation (« preview »), jouables sur /develop/ seulement
const NEW = [
  { id: "web", name: "Web & API", branch: "feature/web", color: "rgb(247, 120, 186)" },
  { id: "securite", name: "Sécurité", branch: "feature/securite", color: "rgb(255, 166, 87)" },
  { id: "iac", name: "Infrastructure as Code", branch: "feature/iac", color: "rgb(162, 217, 85)" },
  // Spring Boot : pas de piste à elle, elle joue celle de git (pas de toast « Nouvelle piste »)
  { id: "spring", name: "Spring Boot", branch: "feature/spring", color: "rgb(109, 179, 63)", track: false },
];

test("develop : les nouvelles branches sont sur le git graph, avec leur nom et leur couleur", async ({ page }) => {
  await page.goto("./");
  for (const b of NEW) {
    const row = page.locator(".gg-branch", { hasText: b.name });
    await expect(row).toBeVisible();
    await expect(row).not.toHaveClass(/locked/);
    await expect(row).toContainText(/0\/\d+ notions/);
    expect(await row.evaluate((el) => getComputedStyle(el).getPropertyValue("--c").trim())).not.toBe("");
  }
});

test("develop : page Notions, le sélecteur propose les nouvelles branches", async ({ page }) => {
  await page.goto("./#/notions");
  await page.locator(".nb-branch").click();
  for (const b of NEW) await expect(page.getByRole("option", { name: new RegExp(b.branch) })).toBeVisible();
});

for (const b of NEW)
  test(`develop : ${b.branch} niveau 1 se termine (merge final, CI) et révèle sa piste`, async ({ page }) => {
    const g = loadGrid(b.id, 1);
    await open(page, g);
    if (b.track !== false) await expect(page.locator(".track-toast")).toHaveText(`♪ Nouvelle piste : ${b.branch}`);
    await guessMystery(page, g.mystery.answer);
    for (const w of ordered(g)) await solveWord(page, g, w);
    await expect(page.locator("dialog.end .ci-pill")).toHaveText(/\d\/3 checks/, { timeout: 20_000 });
  });

test("develop, téléphone 360 px : la grille de Sécurité tient sans débordement", async ({ browser }) => {
  const ctx = await browser.newContext({ viewport: { width: 360, height: 740 }, hasTouch: true, isMobile: true, deviceScaleFactor: 2 });
  const page = await ctx.newPage();
  await open(page, loadGrid("securite", 3));
  expect(await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)).toBeLessThanOrEqual(0);
  await ctx.close();
});
