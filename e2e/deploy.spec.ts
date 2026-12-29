import { expect, test } from "@playwright/test";
import { guessMystery, loadGrid, open, ordered, pressMerge, score, solveWord } from "./helpers";

// #142 Fin de partie : « Deployed to production » quand la grille est complète et le merge final trouvé
const g = loadGrid("poo", 1);

test("grille d'abord : la pull request s'ouvre seule, la fusion ne rapporte rien, puis le bandeau paie la grille", async ({ page }) => {
  await open(page, g);
  for (const w of ordered(g)) await solveWord(page, g, w);
  await expect(page.locator(".pr-card")).toBeVisible({ timeout: 30_000 });
  await expect(page.locator(".push-bar")).toBeHidden();
  await expect(page.locator(".deploy")).toHaveCount(0); // pas avant la fusion
  const before = await score(page);
  await pressMerge(page);
  const banner = page.locator(".deploy-dock .deploy");
  await expect(banner).toContainText("Deployed to production");
  await expect(banner.locator(".dp-pts")).toHaveText(/^\+1\s000$/);
  expect(await score(page)).toBeGreaterThanOrEqual(before + 1000);
  await expect(page.locator(".fact-title")).toContainText(`Merge final : ${g.mystery.answer}`);
  await expect(page.locator(".fact-title")).not.toContainText("+"); // #447 les points ne sont pas dans la carte
  await expect(page.locator("dialog.end")).toBeVisible();
});

test("merge final d'abord : le déploiement attend la grille, puis le bandeau arrive au dernier mot", async ({ page }) => {
  await open(page, g);
  await guessMystery(page, g.mystery.answer, { wait: false });
  await expect(page.locator(".merged-chip")).toHaveText("Merged. Termine la grille pour déployer");
  await expect(page.locator("html")).not.toHaveClass(/merge-cine/);
  const words = ordered(g);
  for (const w of words.slice(0, -1)) await solveWord(page, g, w);
  await expect(page.locator(".deploy")).toHaveCount(0); // pas avant le dernier mot
  await solveWord(page, g, words[words.length - 1]);
  await expect(page.locator(".deploy-dock .deploy")).toContainText("Deployed to production");
  await expect(page.locator(".pr-card")).toHaveCount(0); // déjà fusionnée
  await expect(page.locator("dialog.end")).toBeVisible();
});

test("animations réduites : bandeau puis écran de fin", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await open(page, g);
  await guessMystery(page, g.mystery.answer);
  for (const w of ordered(g)) await solveWord(page, g, w);
  await expect(page.locator(".deploy")).toBeVisible();
  await expect(page.locator("dialog.end")).toBeVisible();
});
