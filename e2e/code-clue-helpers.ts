import { expect, type Page } from "@playwright/test";
import { loadGrid, open, ordered, selectWord } from "./helpers";

// #555 Niveau 3 de Git : définitions en code seul, sur plusieurs lignes
export async function checkCodeClue(page: Page) {
  const g = loadGrid("git", 3);
  const w = ordered(g).find((x) => x.clue.includes("\n"))!;
  await open(page, g);
  await selectWord(page, g, w);
  const code = page.locator(".clue-text code.code-block");
  await expect(code).toHaveText(w.clue.slice(1, -1), { useInnerText: true });
  await expect(code).toHaveCSS("white-space", "pre-wrap");
  // tout l'extrait est visible : ni coupé ni à faire défiler
  const [scroll, client] = await page.locator(".clue-text").evaluate((e) => [e.scrollHeight, e.clientHeight]);
  expect(scroll).toBeLessThanOrEqual(client + 1);
  expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(0);
  const n = (await page.locator(".clue-text .n, .clue-text .sense").boundingBox())!;
  expect(n.x + n.width).toBeLessThanOrEqual((await code.boundingBox())!.x + 1);
}
