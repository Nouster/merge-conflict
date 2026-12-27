import { expect, test } from "@playwright/test";
import { readdirSync, readFileSync } from "node:fs";
import { answerQuestion, seed } from "./defis-helpers";
import { pipelineTests } from "./pipeline-notions-parcours";

pipelineTests();

for (const width of [360, 390])
  test.describe(`#684 ${width} px`, () => {
    test.use({ viewport: { width, height: 740 } });
    test("build parfait : titre sur une ligne, la page remonte au titre avant le départ du ◆, git switch entier", async ({ page }) => {
      const poo = ["ABSTRACTION", "ATTRIBUTE", "LOOP", "CLASS", "CONSTANT"];
      await seed(page, { poo });
      await page.goto("./#/notions");
      await page.locator(".np-play").click();
      for (let i = 0; i < 5; i++) {
        await answerQuestion(page, "poo", poo, true);
        await page.getByRole("button", { name: /^git commit/ }).click();
      }
      await expect(page.locator(".np-win")).toHaveClass(/done/);
      expect((await page.locator(".np-win p").boundingBox())!.height).toBeLessThan(30);
      await page.getByRole("button", { name: /^git push/ }).click();
      await expect(page.locator(".np-prizefly")).toHaveCount(1);
      expect(await page.evaluate(() => scrollY)).toBe(0);
      const go = page.getByRole("button", { name: /^Jouer la grille / });
      await expect(go).toBeVisible();
      expect(await go.evaluate((e) => [...e.querySelectorAll(".cmd-line, .cmd-sub")].every((x) => x.scrollWidth <= x.clientWidth + 1))).toBe(true);
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
    });
  });

const mots = (theme: string) =>
  readdirSync(`content/fiches/${theme}`).filter((f) => f.endsWith(".md")).map((f) => readFileSync(`content/fiches/${theme}/${f}`, "utf8").match(/^mot: (.*)$/m)![1].trim().replace(/^"(.*)"$/, "$1"));

test.describe("360 px", () => {
  test.use({ viewport: { width: 360, height: 740 } });
  test("#475 trois puces par ligne, 8 au départ, onglets côte à côte, noms entiers, sans défilement horizontal", async ({ page }) => {
    await seed(page, { sql: mots("sql") });
    await page.goto("./#/notions");
    const chips = page.locator("button.notion");
    await expect(chips).toHaveCount(8);
    const y = (i: number) => chips.nth(i).evaluate((e) => e.getBoundingClientRect().top);
    expect(await y(2)).toBe(await y(0));
    expect(await y(3)).toBeGreaterThan(await y(0));
    // les cinq branches tiennent sur une ligne, sans défilement
    const branches = await page.locator(".np-branch").evaluateAll((all) => all.map((b) => ({ r: b.getBoundingClientRect().toJSON() as DOMRect, cut: b.scrollWidth > b.clientWidth })));
    expect(new Set(branches.slice(0, 5).map((b) => b.r.top)).size).toBe(1);
    for (const b of branches) expect(b.r.height >= 56 && b.r.right <= 360 && !b.cut).toBe(true);
    const tabs = page.getByRole("tab");
    expect(Math.abs((await tabs.nth(0).boundingBox())!.y - (await tabs.nth(2).boundingBox())!.y)).toBeLessThan(2);
    for (let i = 0; i < 3; i++) {
      await tabs.nth(i).click();
      await page.getByRole("button", { name: /^Voir / }).click();
      await expect
        .poll(() => page.locator(".np-name").evaluateAll((all) => all.filter((n) => n.scrollWidth > n.clientWidth + 1 || n.getBoundingClientRect().width > n.parentElement!.clientWidth + 0.5 || parseFloat(getComputedStyle(n).fontSize) < 10.99).map((n) => n.textContent)))
        .toEqual([]);
    }
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(360);
  });
});
