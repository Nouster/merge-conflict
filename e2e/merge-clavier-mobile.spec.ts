import { expect, test } from "@playwright/test";
import { everyGrid, loadGrid, open } from "./helpers";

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
  const card = page.locator(".pr-card");
  await expect(card.locator(".fx-pill")).toHaveText("Open");
  const box = (await card.boundingBox())!;
  expect(box.x).toBeGreaterThanOrEqual(0);
  expect(box.x + box.width).toBeLessThanOrEqual(360);
  expect(box.y + box.height).toBeLessThanOrEqual(740);
  expect((await card.locator(".pr-go").boundingBox())!.height).toBeGreaterThanOrEqual(44);
  await page.waitForTimeout(700);
  await card.locator(".pr-go").tap();
  await expect(card).toHaveCount(0);
});

test("#732 pas de carte sous la grille ; 13 lettres tiennent à 360 px", async ({ page }) => {
  const g = everyGrid().find((x) => x.mystery.answer.length >= 13) ?? everyGrid().sort((a, b) => b.mystery.answer.length - a.mystery.answer.length)[0];
  await open(page, g);
  await expect(page.locator(".mystery")).toHaveCount(0);
  await page.locator(".merge-chip").tap();
  for (const slot of await page.locator(".merge-bar .slot").all()) {
    const b = (await slot.boundingBox())!;
    expect(b.x).toBeGreaterThanOrEqual(0);
    expect(b.x + b.width).toBeLessThanOrEqual(360);
  }
});
