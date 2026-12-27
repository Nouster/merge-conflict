import { expect, test, type Page } from "@playwright/test";
import { seed } from "./defis-helpers";
import { commitWord, seedHotfix, startHotfix } from "./hotfix-helpers";

// #255 « Voir aussi » en mini git graph : HEAD, branche latérale des notions voisines, merge quand tout est débloqué
const log = (page: Page) => page.evaluate(() => (window as unknown as { __mcSound: { events: string[] } }).__mcSound.events);
const seedSound = (page: Page) =>
  page.addInitScript(() => localStorage.setItem("merge-conflict:sound:v1", JSON.stringify({ ambiance: false, effets: true, asked: true, hinted: true })));

async function openRevert(page: Page) {
  await page.goto("./#/notions");
  await page.getByRole("tab", { name: /Niveau 1/ }).click(); // REVERT est une notion de niveau 1 (#615)
  await page.locator('button.notion[data-mot="REVERT"]').click();
  await expect(page.locator(".fiche-panel h2")).toHaveText("git revert");
}

test("états des voisines, toast sans spoiler, ≠ vers « Ne pas confondre »", async ({ page }) => {
  await seed(page, { git: ["REVERT", "RESET", "CHERRYPICK"] }, { cards: { "git/RESET": { seen: [0], tested: true } }, hinted: true });
  await openRevert(page);
  const sec = page.locator(".ngraph");
  await expect(sec.locator("h3")).toContainText("git log --graph · notions voisines");
  await expect(sec.locator(".nv-cnt")).toHaveText("2/3 débloquées");
  await expect(sec.locator(".nv-cnt")).not.toHaveClass(/full/);
  await expect(sec.locator(".nv-row").first()).toContainText("REVERT");
  await expect(sec.locator(".nv-row").first()).toContainText("HEAD");
  await expect(sec.locator('.nv-row[data-mot="RESET"]')).toContainText("✓ testée");
  await expect(sec.locator('.nv-row[data-mot="RESET"] .n-tst')).toBeVisible();
  await expect(sec.locator('.nv-row[data-mot="CHERRYPICK"] .n-on')).toBeVisible();
  const locked = sec.locator(".nv-row.locked");
  await expect(locked).toHaveCount(1);
  await expect(locked).toContainText("???");
  await expect(locked).toContainText("à trouver dans feature/git · niveau");
  await expect(sec).not.toContainText("BACKPORT");
  await locked.click();
  const toast = page.locator(".nv-toast");
  await expect(toast).toHaveAttribute("role", "status");
  await expect(toast).toContainText("Trouve-la en jouant : feature/git · niveau");
  await expect(toast).not.toContainText("BACKPORT");
  await expect(toast).toHaveCount(0, { timeout: 4000 });
  // pas de merge tant qu'une voisine manque
  await expect(sec.locator(".nv-mrow")).toHaveCount(0);
  // ≠ : sur la ligne de RESET, ouvre « Ne pas confondre »
  const neq = sec.getByRole("button", { name: "Ne pas confondre RESET et REVERT" });
  await expect(neq).toHaveText("RESET ≠ REVERT");
  expect((await neq.boundingBox())!.height).toBeGreaterThanOrEqual(40);
  await neq.click();
  await expect(page.locator('.fiche-cmp[data-other="RESET"]')).toBeInViewport();
});

test("$ git checkout : la voisine s'ouvre, « ‹ git checkout - » revient", async ({ page }) => {
  await seed(page, { git: ["REVERT", "RESET", "CHERRYPICK"] });
  await openRevert(page);
  await page.locator('.nv-row[data-mot="CHERRYPICK"]').click();
  await expect(page.locator(".nv-cmd")).toHaveText("$ git checkout CHERRYPICK");
  await expect(page.locator(".fiche-panel h2")).not.toHaveText("git revert");
  const back = page.getByRole("button", { name: /Revenir à la fiche REVERT/ });
  await expect(back).toHaveText("‹ git checkout -");
  await expect(back).toBeFocused();
  // la voisine a sa propre carte : REVERT y est HEAD ? non, CHERRYPICK l'est
  await expect(page.locator(".ngraph .nv-row").first()).toContainText("CHERRYPICK");
  await back.click();
  await expect(page.locator(".fiche-panel h2")).toHaveText("git revert");
  await expect(page.locator(".nv-cmd")).toHaveCount(0);
});

test("toutes les voisines débloquées : merge dans HEAD une fois, avec son son", async ({ page }) => {
  await seedSound(page);
  await seed(page, { git: ["REVERT", "RESET", "CHERRYPICK", "BACKPORT"] });
  await openRevert(page);
  const sec = page.locator(".ngraph");
  await expect(sec.locator(".nv-cnt")).toHaveText("3/3 débloquées");
  await expect(sec.locator(".nv-cnt")).toHaveClass(/full/);
  await expect(sec.locator(".nv-graph")).toHaveClass(/merging/);
  const merge = sec.locator(".nv-mrow");
  await expect(merge).toContainText("Merge");
  await expect(merge).toContainText("3/3 notions voisines · branche complète");
  await expect(merge.locator(".n-mg svg")).toBeVisible();
  await expect(sec.locator(".nv-mpath")).toBeAttached();
  expect(await log(page)).toContain("ngmerge");
  // deuxième ouverture : le merge reste, sans animation ni son
  await page.keyboard.press("Escape");
  await page.evaluate(() => ((window as unknown as { __mcSound: { events: string[] } }).__mcSound.events.length = 0));
  await page.getByRole("tab", { name: /Niveau 1/ }).click(); // REVERT est une notion de niveau 1 (#615)
  await page.locator('button.notion[data-mot="REVERT"]').click();
  await expect(sec.locator(".nv-mrow")).toBeVisible();
  await expect(sec.locator(".nv-graph")).not.toHaveClass(/merging/);
  expect(await log(page)).not.toContain("ngmerge");
});

test("Hotfix : la fiche s'ouvre sans la carte des notions voisines", async ({ page }) => {
  await seedHotfix(page);
  await page.goto("./");
  const inc = await startHotfix(page);
  await commitWord(page, inc, 0);
  await page.locator(".log .gitshow").first().click();
  await expect(page.locator(".fiche-panel h2")).toBeVisible();
  await expect(page.locator(".ngraph")).toHaveCount(0);
});

test("hors Hotfix : plus de puces « Voir aussi »", async ({ page }) => {
  await seed(page, { git: ["REVERT"] });
  await openRevert(page);
  await expect(page.locator(".ngraph")).toHaveCount(1);
  await expect(page.locator(".fiche-links, .fiche-chip")).toHaveCount(0);
});
