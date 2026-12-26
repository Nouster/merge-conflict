// #585 Cherry-pick et courant doré : parcours communs à l'ordinateur et au téléphone
import { readdirSync, readFileSync } from "node:fs";
import { expect, type Page } from "@playwright/test";
import { allGrids, open, solveWord } from "./helpers";
import { cherryPick } from "../src/depcore";
import type { Grid, Word } from "../src/types";

const related = (theme: string) =>
  new Map(
    readdirSync(`content/fiches/${theme}`).map((f) => {
      const md = readFileSync(`content/fiches/${theme}/${f}`, "utf8");
      return [md.match(/^mot: *(\S+)/m)![1], (md.match(/^voir_aussi: *\[(.*)\]/m)?.[1] ?? "").split(",").map((s) => s.trim())] as const;
    }),
  );
const cellsOf = (w: Word) => [...w.answer].map((_, i) => (w.dir === "across" ? `${w.row},${w.col + i}` : `${w.row + i},${w.col}`));

export interface Plan {
  g: Grid;
  /** Quatre mots pour monter le combo, puis celui qui cherry-pick. */
  before: Word[];
  source: Word;
  target: Word;
  cell: string;
}

/** Une grille et un ordre de mots où le 5e offre une lettre ; `far` : la cible la plus basse sous la source. */
export function plan(far = false): Plan {
  const all: (Plan & { gap: number })[] = [];
  for (const g of allGrids().filter((x) => x.theme === "git")) {
    const links = related(g.theme);
    const words = g.words.map((w) => ({ w, answer: w.answer, cells: cellsOf(w), solved: false }));
    for (const s of words) {
      const pick = cherryPick({ ...s, solved: true }, words, links.get(s.answer) ?? [], { combo: 3, given: 0, open: () => true, answerAt: (c) => words.map((x) => x.answer[x.cells.indexOf(c)]).find(Boolean)!, valueAt: () => "" });
      if (!pick) continue;
      const others = words.filter((x) => x !== s && x !== pick.word && !x.cells.includes(pick.cell));
      // Aucun des mots de montée ne doit servir une lettre : ils sont joués sous ×3
      all.push({ g, before: others.slice(0, 4).map((x) => x.w), source: s.w, target: pick.word.w, cell: pick.cell, gap: pick.word.w.row - s.w.row });
    }
  }
  if (far) all.sort((a, b) => b.gap - a.gap);
  return all[0];
}

export async function climb(page: Page, p: Plan) {
  await open(page, p.g);
  for (const w of p.before) await solveWord(page, p.g, w);
  await expect(page.locator(".cell.gift")).toHaveCount(0);
}

export const sounds = (page: Page) => page.evaluate(() => (window as unknown as { __mcSound: { events: string[] } }).__mcSound.events);

export const giftCell = (page: Page, p: Plan) => page.locator(`.cell[data-r="${p.cell.split(",")[0]}"][data-c="${p.cell.split(",")[1]}"]`);

// #638 La case dorée réagit sur place
/** Le premier mot de la grille qui passe par la première case dorée. */
export function goldWord(g: Grid): Word {
  const [r, c] = g.mystery.cells[0]!;
  return g.words.find((w) => cellsOf(w).includes(`${r},${c}`))!;
}
/** Note les animations nommées jouées dans la page. */
export const spyAnimations = (page: Page) =>
  page.addInitScript(() => {
    const ids: string[] = ((window as unknown as { anims: string[] }).anims = []);
    const animate = Element.prototype.animate;
    Element.prototype.animate = function (k, o) {
      if (typeof o === "object" && o.id) ids.push(o.id);
      return animate.call(this, k, o);
    };
  });
export const animations = (page: Page) => page.evaluate(() => (window as unknown as { anims: string[] }).anims.filter((id) => id.startsWith("gold")));
