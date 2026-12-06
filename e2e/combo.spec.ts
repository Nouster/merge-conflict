import { expect, test } from "@playwright/test";
import { loadGrid, open, ordered, solveWord, typeWord } from "./helpers";

// #127 Jauge du combo : une chaîne de commits et des paliers git
const g = loadGrid("poo", 2);
const gauge = (page: import("@playwright/test").Page) => page.locator(".cluebar .combo-gauge");

test("la chaîne se remplit mot après mot, avec le nom du palier", async ({ page }) => {
  const words = ordered(g);
  await open(page, g);
  await expect(gauge(page).locator(".cg-dot")).toHaveCount(5);
  await expect(gauge(page).locator(".cg-dot.on")).toHaveCount(0);
  await expect(gauge(page).locator(".cg-tier")).toBeHidden();

  const expected = [
    ["", 1],
    ["fast-forward", 2],
    ["--amend", 3],
    ["--no-verify", 4],
    ["git push --force", 5],
    ["git push --force", 5], // la chaîne est pleine : elle le reste
  ] as const;
  for (let i = 0; i < expected.length; i++) {
    await solveWord(page, g, words[i]);
    const [tier, dots] = expected[i];
    await expect(gauge(page).locator(".cg-dot.on")).toHaveCount(dots);
    if (tier) await expect(gauge(page).locator(".cg-tier")).toHaveText(tier);
  }
  await expect(gauge(page).locator(".cg-dot.max")).toHaveCount(1);
  await expect(gauge(page)).toHaveAttribute("aria-label", /palier git push --force/);
});

test("en montant d'un palier, un message court qui disparaît", async ({ page }) => {
  const [a, b, c] = ordered(g);
  await open(page, g);
  await solveWord(page, g, a);
  await expect(gauge(page).locator(".cg-msg.show")).toHaveCount(0); // ×1 : pas de palier
  await solveWord(page, g, b);
  await expect(gauge(page).locator(".cg-msg.show")).toHaveText("combo ×1.5");
  await expect(gauge(page).locator(".cg-msg.show")).toHaveCount(0, { timeout: 5000 });
  await solveWord(page, g, c);
  await expect(gauge(page).locator(".cg-msg.show")).toHaveText("combo ×2");
});

test("une erreur vide la chaîne", async ({ page }) => {
  const [a, b, c] = ordered(g);
  await open(page, g);
  await solveWord(page, g, a);
  await solveWord(page, g, b);
  await expect(gauge(page).locator(".cg-dot.on")).toHaveCount(2);
  await typeWord(page, g, c, "X".repeat(c.answer.length));
  await page.keyboard.press("Enter");
  await expect(gauge(page).locator(".cg-dot.on")).toHaveCount(0, { timeout: 3000 });
  await expect(gauge(page).locator(".cg-tier")).toBeHidden();
});
