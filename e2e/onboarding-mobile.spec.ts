import { expect, test } from "@playwright/test";

// #174 git init sur un petit téléphone (360 px) : la bulle ne cache ni le mot en cours ni le clavier
test.use({ storageState: { cookies: [], origins: [] }, viewport: { width: 360, height: 740 } });

const overlap = (a: { x: number; y: number; width: number; height: number }, b: { x: number; y: number; width: number; height: number }) =>
  Math.max(0, Math.min(a.x + a.width, b.x + b.width) - Math.max(a.x, b.x)) * Math.max(0, Math.min(a.y + a.height, b.y + b.height) - Math.max(a.y, b.y));

test("téléphone 360 px : les bulles évitent le mot en cours et le clavier", async ({ page }) => {
  await page.addInitScript(() => {
    sessionStorage.setItem("merge-conflict:intro-seen", "1");
    localStorage.setItem("merge-conflict:sound:v1", JSON.stringify({ ambiance: false, effets: false, asked: true }));
  });
  await page.goto("./#/");
  await expect(page).toHaveURL(/#\/init$/);
  const tip = page.locator(".tip-bubble");
  const check = async () => {
    await page.waitForTimeout(400);
    const t = (await tip.boundingBox())!;
    expect(t.x).toBeGreaterThanOrEqual(0);
    expect(t.x + t.width).toBeLessThanOrEqual(360);
    const kb = (await page.locator(".keyboard").boundingBox())!;
    expect(overlap(t, kb)).toBe(0);
    for (const c of await page.locator(".cell.in-word").all()) expect(overlap(t, (await c.boundingBox())!)).toBe(0);
    const okBtn = (await tip.locator(".tp-ok").boundingBox())!;
    expect(okBtn.height).toBeGreaterThanOrEqual(44);
  };
  await expect(tip).toContainText("1/9");
  await check();
  await tip.locator(".tp-ok").tap();
  await page.keyboard.type("COMMIT");
  await page.keyboard.press("Enter");
  await expect(tip).toContainText("2/9");
  await check();
  await tip.locator(".tp-ok").tap();
  await page.keyboard.type("GIT");
  await page.keyboard.press("Enter");
  await expect(tip).toContainText("3/9");
  await check();
  await tip.locator(".tp-ok").tap(); // combo → conflit
  await tip.locator(".tp-ok").tap();
  await page.keyboard.type("BRANCH");
  await page.keyboard.press("Enter");
  await expect(tip).toContainText("5/9");
  await page.keyboard.type("HEAD");
  await page.keyboard.press("Enter");
  await expect(tip).toContainText("6/9");
  await check();
  const badge = page.locator(".cx-tag");
  await expect(badge).toContainText("merge 3 commits +360"); // #497 × combo : 5e mot d'affilée, ×3
  expect(overlap((await tip.boundingBox())!, (await badge.boundingBox())!)).toBe(0);
  await page.screenshot({ path: test.info().outputPath("cascade.png") });
  const skip = (await page.getByRole("button", { name: "Passer" }).boundingBox())!;
  expect(skip.height).toBeGreaterThanOrEqual(44);
});
