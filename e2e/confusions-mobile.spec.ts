import { expect, test } from "@playwright/test";
import { loadGridK, open, selectWord } from "./helpers";

// #206 Téléphone : bulle « ≠ STUB » au-dessus du clavier, carte en bas de l'écran, lisible sur 360 px
test.use({ viewport: { width: 360, height: 740 } });

test("téléphone 360 px : bulle courte, carte en bas, sans débordement", async ({ page }) => {
  const g = loadGridK("tests", 1, 5);
  const mock = g.words.find((w) => w.answer === "MOCK")!;
  await open(page, g);
  await selectWord(page, g, mock);
  for (const ch of "STUB") await page.locator(".key", { hasText: new RegExp(`^${ch}$`) }).tap();
  await page.locator(".key.enter").tap();
  const tip = page.locator(".tip-bubble.cf-hint");
  await expect(tip).toBeVisible();
  const btn = tip.getByRole("button", { name: "Comparer MOCK et STUB" });
  await expect(btn).toHaveText("≠ STUB", { useInnerText: true });
  const t = (await tip.boundingBox())!;
  expect(t.x).toBeGreaterThanOrEqual(0);
  expect(t.x + t.width).toBeLessThanOrEqual(360);
  const kb = (await page.locator(".keyboard").boundingBox())!;
  expect(t.y + t.height).toBeLessThanOrEqual(kb.y + 1);
  expect((await btn.boundingBox())!.height).toBeGreaterThanOrEqual(44);
  await btn.tap();
  const sheet = page.locator(".cmp-sheet");
  await expect(sheet).toBeVisible();
  await expect.poll(async () => { const b = (await sheet.boundingBox())!; return Math.round(b.y + b.height); }).toBe(740); // collée en bas
  const s = (await sheet.boundingBox())!;
  expect(s.width).toBeLessThanOrEqual(360);
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(360);
  await page.locator(".cmp-sheet").screenshot({ path: test.info().outputPath("carte.png") });
  await sheet.getByRole("button", { name: "Compris, je corrige" }).tap();
  await expect(sheet).toHaveCount(0);
});
