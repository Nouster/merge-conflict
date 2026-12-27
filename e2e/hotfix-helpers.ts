import { expect, type Page } from "@playwright/test";
import { incidentTimes, endOfDay } from "../src/hotfixcore";
import type { Grid, Word } from "../src/types";
import { loadGrid, selectWord } from "./helpers";
import { AT } from "./examen-helpers";

// #173 Mode Hotfix : un appareil connu, donc des heures d'incident connues, et un joueur Alternant·e.
export const DEVICE = "e2e-device";
export const DAY = "2026-12-07";
export const [T0, T1] = incidentTimes(DAY, DEVICE);
export const MIDNIGHT = endOfDay(DAY);
export const KEY = "merge-conflict:hotfix:v1";

/** Un peu plus que le seuil Alternant·e (#633 : il suit le catalogue), en notions de niveau 1 sans compléter un niveau ; `few` : 5 notions seulement (Stagiaire). */
export function notionsFor(few = false) {
  const of = (theme: string, n: number) => loadGrid(theme, 1).words.slice(0, n).map((w) => w.answer);
  const each = Math.ceil((AT[1] + 2) / 4);
  return few ? { poo: of("poo", 5) } : { poo: of("poo", each), sql: of("sql", each), git: of("git", each), tests: of("tests", each) };
}

export async function seedHotfix(
  page: Page,
  opts: { few?: boolean; at?: number; state?: object; prefs?: object; sound?: boolean; music?: boolean } = {},
) {
  await page.clock.install({ time: opts.at ?? T0 + 60_000 });
  await page.clock.resume();
  await page.addInitScript(
    ([notions, state, prefs, snd, music]) => {
      sessionStorage.setItem("merge-conflict:intro-seen", "1");
      if (localStorage.getItem("e2e-seeded")) return;
      localStorage.setItem("e2e-seeded", "1");
      localStorage.setItem("merge-conflict:notions:v1", JSON.stringify(notions));
      localStorage.setItem("merge-conflict:progress:v1", JSON.stringify({ "poo-1": { best: 500, stars: 2, plays: 1 } }));
      localStorage.setItem("merge-conflict:hotfix:v1", JSON.stringify(state));
      localStorage.setItem("merge-conflict:sound:v1", JSON.stringify({ ambiance: music, effets: snd, asked: true, hinted: true }));
      if (prefs) localStorage.setItem("merge-conflict:settings:v1", JSON.stringify(prefs));
    },
    [notionsFor(opts.few), { device: DEVICE, count: 11, patch: 8, incidents: [], slots: [], hintSeen: false, ...opts.state }, opts.prefs ?? null, opts.sound ?? false, opts.music ?? false] as const,
  );
}

export interface StoredIncident {
  n: number;
  level: number;
  theme: string;
  status: string;
  deadline?: number;
  words: (Word & { theme: string })[];
  tag?: string;
  sla?: string;
}

export const stored = (page: Page) => page.evaluate((k) => JSON.parse(localStorage.getItem(k)!), KEY);
export const incident = async (page: Page, n = 12): Promise<StoredIncident> => (await stored(page)).incidents.find((i: StoredIncident) => i.n === n);

/** La grille du hotfix, au format des grilles (pour réutiliser les aides de saisie). */
export const asGrid = (inc: StoredIncident) => ({ words: inc.words }) as unknown as Grid;

/** #323 Ouvre la carte de l'incident en touchant la branche hotfix du graph. */
export async function openCard(page: Page) {
  await page.locator("button.gg-hotfix").click();
  await expect(page.locator(".hf-card")).toBeVisible();
}

/** Lance le hotfix depuis la carte et attend la fin du compte à rebours. */
export async function startHotfix(page: Page) {
  await openCard(page);
  // dispatchEvent : sur iPhone SE émulé, la fin de page met le bouton sous la zone visible (viewport de mise en page plus haut)
  await page.locator(".hf-card .hf-go").dispatchEvent("click");
  await expect(page.locator(".hf-cd")).toBeVisible();
  await expect(page.locator(".hf-cd")).toHaveCount(0, { timeout: 6000 });
  return incident(page);
}

export async function commitWord(page: Page, inc: StoredIncident, i: number, text?: string) {
  const g = asGrid(inc);
  await selectWord(page, g, inc.words[i]);
  await page.keyboard.type(text ?? inc.words[i].answer);
  await page.keyboard.press("Enter");
}

/** Un mot faux de la bonne longueur. */
export const wrong = (w: Word) => (w.answer[0] === "Z" ? "Y" : "Z") + w.answer.slice(1);

/** La boîte d'un élément, réduite de 2 px de chaque côté (les captures arrondissent les bords au pixel voisin). */
export const inside = (b: { x: number; y: number; width: number; height: number }) => ({ x: b.x + 2, y: b.y + 2, width: b.width - 4, height: b.height - 4 });
