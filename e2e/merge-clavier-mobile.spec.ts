import { expect, test } from "@playwright/test";
import { loadGrid, open } from "./helpers";

// #457 Téléphone 360 px : tout se fait au doigt, sans clavier du téléphone
test.use({ viewport: { width: 360, height: 740 } });

test("merge final au clavier du jeu : cibles de 44 px, bouton sans débordement, carte à l'écran", async ({ page }) => {
  const g = loadGrid("poo", 1);
  await open(page, g);
  const chip = page.locator(".merge-chip");
  const [c, d] = [(await chip.boundingBox())!, (await page.locator(".dbg-btn").boundingBox())!];
  expect(c.x >= d.x + d.width - 1 || c.x + c.width <= d.x + 1).toBe(true); // pas sur « Debug ◆ »
  await chip.tap();
  const back = (await page.getByRole("button", { name: "Retour à la grille" }).boundingBox())!;
  expect(Math.min(back.width, back.height)).toBeGreaterThanOrEqual(44);
  for (const ch of g.mystery.answer) await page.locator(".typing .key", { hasText: new RegExp(`^${ch}$`) }).tap();
  const push = (await page.locator(".push-bar").boundingBox())!;
  expect(push.y + push.height).toBeLessThanOrEqual(740);
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(360);
  await page.locator(".push-bar").tap();
  const card = page.locator(".mystery.as-overlay");
  await expect(card.locator(".fx-pill")).toHaveText("Merged");
  const box = (await card.boundingBox())!;
  expect(box.x).toBeGreaterThanOrEqual(0);
  expect(box.x + box.width).toBeLessThanOrEqual(360);
  await card.tap();
  await expect(card).toHaveCount(0);
});

test("#461 toucher la carte sous la grille ouvre la saisie, à l'écran", async ({ page }) => {
  await open(page, loadGrid("poo", 1));
  await page.locator(".mystery .slots").tap();
  await expect(page.locator(".merge-bar")).toBeInViewport();
  await expect(page.locator(".typing .key").first()).toBeInViewport();
});
