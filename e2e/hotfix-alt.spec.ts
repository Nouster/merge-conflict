import { expect, test } from "@playwright/test";
import { allGrids } from "./helpers";
import { asGrid, commitWord, seedHotfix, startHotfix, type StoredIncident } from "./hotfix-helpers";
import { selectWord } from "./helpers";

// #177 En Hotfix, les mots déjà vus arrivent avec leur définition alternative ; le post-mortem montre les deux.
const plain = (s: string) => s.replace(/`/g, "");
const source = (inc: StoredIncident, i: number) => {
  const w = inc.words[i];
  return allGrids().find((g) => g.theme === w.theme && g.level === inc.level)!.words.find((x) => x.answer === w.answer)!;
};

test("le hotfix montre la définition alternative, pas la phrase d'origine", async ({ page }) => {
  await seedHotfix(page);
  await page.goto("./#/");
  const inc = await startHotfix(page);
  for (let i = 0; i < inc.words.length; i++) {
    const src = source(inc, i);
    expect(src.alt?.length).toBeGreaterThan(0);
    expect(inc.words[i].clue).toBe(src.alt![0]);
    expect((inc.words[i] as { orig?: string }).orig).toBe(src.clue);
  }
  await selectWord(page, asGrid(inc), inc.words[0]);
  const bar = page.locator(".cluebar .clue-text");
  await expect(bar).toContainText(plain(inc.words[0].clue));
  await expect(bar).not.toContainText(plain(source(inc, 0).clue));
});

test("post-mortem : la définition du hotfix puis la définition d'origine", async ({ page }) => {
  await seedHotfix(page);
  await page.goto("./#/");
  const inc = await startHotfix(page);
  await commitWord(page, inc, 0);
  await page.clock.fastForward(200_000);
  const row = page.locator(".hf-pr.reverted .hf-pmr").first();
  await expect(row).toContainText(inc.words[1].answer);
  await expect(row).toContainText(plain(inc.words[1].clue));
  await expect(row.locator(".hf-orig")).toContainText(`définition d'origine : ${plain(source(inc, 1).clue)}`);
});

test("un incident sans alternative garde la définition d'origine, sans ligne d'origine au post-mortem", async ({ page }) => {
  await seedHotfix(page);
  await page.goto("./#/");
  await expect(page.locator(".hf-pager .hf-go")).toBeVisible();
  // Incident enregistré avant #177 : pas d'« orig », la définition est celle d'origine
  await page.evaluate(() => {
    const s = JSON.parse(localStorage.getItem("merge-conflict:hotfix:v1")!);
    for (const inc of s.incidents) for (const w of inc.words) delete w.orig;
    localStorage.setItem("merge-conflict:hotfix:v1", JSON.stringify(s));
  });
  await page.reload();
  const inc = await startHotfix(page);
  expect(inc.words.every((w) => !(w as { orig?: string }).orig)).toBe(true);
  await page.clock.fastForward(200_000);
  const row = page.locator(".hf-pr.reverted .hf-pmr").first();
  await expect(row).toContainText(plain(inc.words[0].clue));
  await expect(row.locator(".hf-orig")).toHaveCount(0);
});
