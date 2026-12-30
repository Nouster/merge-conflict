// #742 La cascade grandit avec les étapes de la barre : parcours communs à l'ordinateur et au téléphone
import { expect, test, type Page } from "@playwright/test";
import { loadGrid, open, playable, score, solveWord } from "./helpers";
import type { Word } from "../src/types";

const g = loadGrid("git", 1);
const REACH = [0, 3.5, 7, Infinity];

const keys = (w: Word) => [...w.answer].map((_, i) => (w.dir === "across" ? `${w.row},${w.col + i}` : `${w.row + i},${w.col}`));
const all = [...new Set(g.words.flatMap(keys))];
/** L'ordre joué : chaque mot croise un mot déjà trouvé, pour qu'une cascade se joue à chaque pas (le mot verrouillé à la fin). */
const words = (() => {
  const rest = playable(g), order = [rest.shift()!];
  while (rest.length) {
    const seen = new Set(order.flatMap(keys));
    const i = rest.findIndex((w) => keys(w).some((k) => seen.has(k)));
    order.push(...rest.splice(Math.max(i, 0), 1));
  }
  return order;
})();

const far = (a: string, b: string) => {
  const [r, c] = a.split(",").map(Number), [r2, c2] = b.split(",").map(Number);
  return Math.hypot(r - r2, c - c2);
};

/** Ce que doit faire le `k`-ième mot trouvé dans l'ordre : ses liaisons et les cases qui sautent. */
function expected(k: number) {
  const word = keys(words[k - 1]), before = words.slice(0, k - 1);
  const links = word.flatMap((cell) => before.filter((o) => keys(o).includes(cell)).map((other) => ({ cell, other })));
  const tier = [8, 16, 24].filter((at) => k >= at).length;
  const hops = new Set<string>();
  if (tier) for (const l of links) for (const c of all) if (far(c, l.cell) <= REACH[tier] || keys(l.other).includes(c)) hops.add(c);
  return { links: links.length, tier, hops: [...hops].sort() };
}

/** Note les cases qui sautent. */
export async function watchHops(page: Page) {
  await page.addInitScript(() => {
    const seen = new Set<string>();
    (window as unknown as { hops: Set<string> }).hops = seen;
    setInterval(() => {
      for (const a of document.getAnimations()) {
        const el = (a.effect as KeyframeEffect).target as HTMLElement;
        if (a.id === "cx-hop") seen.add(`${el.dataset.r},${el.dataset.c}`);
      }
    }, 50);
  });
}
export const hops = (page: Page) => page.evaluate(() => [...(window as unknown as { hops: Set<string> }).hops].sort());
const forget = (page: Page) => page.evaluate(() => (window as unknown as { hops: Set<string> }).hops.clear());

/** La cascade est finie : plus d'explosion, plus de case en l'air. */
const settled = (page: Page) =>
  expect.poll(() => page.evaluate(() => document.querySelectorAll(".cx-layer").length + document.getAnimations().filter((a) => a.id === "cx-hop").length), { timeout: 15_000 }).toBe(0);

const upTo = async (page: Page, from: number, to: number) => {
  for (const w of words.slice(from, to)) await solveWord(page, g, w);
};

export function paliersTests() {
  test("#742 aucun saut au palier 1, les cases proches au palier 2, toute la grille au palier 4 ; les points ne changent pas", async ({ page, browser }) => {
    test.setTimeout(150_000);
    await watchHops(page);
    await open(page, g);
    // Le 2e mot (palier 1), puis les mots qui franchissent chaque étape de la barre
    const checks = [2, 8, 16, 24];
    for (const k of checks) expect(expected(k).links).toBeGreaterThan(0);
    expect(checks.map((k) => expected(k).tier)).toEqual([0, 1, 2, 3]);
    expect(expected(2).hops).toEqual([]);
    expect(expected(8).hops.length).toBeGreaterThan(0);
    expect(expected(8).hops.length).toBeLessThan(all.length);
    expect(expected(24).hops.length).toBe(all.length);
    let done = 0;
    for (const k of checks) {
      await upTo(page, done, k - 1);
      await settled(page);
      await forget(page);
      await solveWord(page, g, words[k - 1]);
      await settled(page);
      expect(await hops(page), `mot ${k}`).toEqual(expected(k).hops);
      done = k;
    }
    // Les mêmes mots sans saut (mouvement réduit) donnent le même score
    const points = await score(page);
    const context = await browser.newContext({ reducedMotion: "reduce" });
    const still = await context.newPage();
    await open(still, g);
    for (const w of words.slice(0, done)) await solveWord(still, g, w);
    expect(await score(still)).toBe(points);
    await context.close();
    // Aucune case laissée hors de sa place, aucun défilement horizontal
    expect(await page.evaluate(() => [...document.querySelectorAll(".grid .cell")].filter((c) => !["none", "matrix(1, 0, 0, 1, 0, 0)"].includes(getComputedStyle(c).transform)).length)).toBe(0);
    expect(await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)).toBeLessThanOrEqual(0);
  });

  test("#742 grille reprise : le palier vient des mots déjà trouvés, et le mot qui franchit l'étape en profite", async ({ page }) => {
    test.setTimeout(90_000);
    await watchHops(page);
    await open(page, g);
    // Le 8e mot doit relier un mot déjà trouvé pour que l'étape se voie
    expect(expected(8).links).toBeGreaterThan(0);
    await upTo(page, 0, 7);
    await page.goto("./#/");
    await expect(page.locator(".gitgraph")).toBeVisible();
    await open(page, g);
    await forget(page);
    await solveWord(page, g, words[7]);
    await settled(page);
    expect(await hops(page)).toEqual(expected(8).hops);
  });
}
