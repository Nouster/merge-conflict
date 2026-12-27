// #652 Mots à trous : les lettres déjà posées à l'ouverture d'une grille, sans navigateur.
// Tout se déduit de la grille : les mêmes lettres pour tous les joueurs, rien à enregistrer dans son fichier.
import { crossings } from "./lockcore.ts";
import type { Grid } from "./types";

/** Mots à trous aux niveaux 1, 2 et 3, pour une grille de `FULL` mots ; les plus petites en ont en proportion. */
export const HOLE_WORDS = [10, 8, 5];
const FULL = 32;
/** Un mot garde toujours au moins ce nombre de cases à trouver, croisements compris. */
const MIN_FREE = 2;

/** Places données selon la longueur : la 1re lettre, puis une sur deux. */
export const holePattern = (length: number) => (length < 5 ? [0] : length < 7 ? [0, 2] : [0, 2, 4]);

export const holeWords = (g: Pick<Grid, "level" | "words">) => Math.round((HOLE_WORDS[Math.min(Math.max(g.level, 1), HOLE_WORDS.length) - 1] * Math.min(g.words.length, FULL)) / FULL);

type HoleGrid = Pick<Grid, "level" | "words" | "lock"> & { mystery: Pick<Grid["mystery"], "cells"> };

/** Mots à trous et cases données : jamais une case dorée, ni le mot verrouillé, ni ses mots clés, ni un mot à ne pas confondre (la lettre trahirait lequel). */
export function pickHoles(g: HoleGrid): { words: number[]; cells: string[] } {
  const cells = g.words.map((w) => [...w.answer].map((_, i) => (w.dir === "across" ? `${w.row},${w.col + i}` : `${w.row + i},${w.col}`)));
  const middle = g.words.map((w) => (w.dir === "across" ? [w.row, w.col + (w.answer.length - 1) / 2] : [w.row + (w.answer.length - 1) / 2, w.col]));
  const cross = crossings(g.words);
  const banned = new Set(g.mystery.cells.map(([r, c]) => `${r},${c}`));
  const off = new Set([...(g.lock ? [g.lock.word, ...g.lock.keys] : []), ...g.words.flatMap((w, i) => (w.confusion ? [i] : []))]);
  for (const i of off) for (const c of cells[i]) banned.add(c);

  const given = new Set<string>();
  const chosen: number[] = [];
  /** Les lettres que ce mot recevrait en plus, sans trop remplir un des mots qu'elles touchent. */
  const offer = (i: number) => {
    const plus = new Set<string>();
    for (const at of holePattern(cells[i].length)) {
      const key = cells[i][at];
      if (banned.has(key) || given.has(key)) continue;
      plus.add(key);
      if (cells.some((w) => w.includes(key) && w.filter((c) => !given.has(c) && !plus.has(c)).length < MIN_FREE)) plus.delete(key);
    }
    return [...plus];
  };
  const far = (i: number) => Math.min(...chosen.map((j) => Math.abs(middle[i][0] - middle[j][0]) + Math.abs(middle[i][1] - middle[j][1])), Infinity);

  const total = holeWords(g);
  while (chosen.length < total) {
    // D'abord les mots qui reçoivent tout leur motif et ne croisent pas un mot déjà servi, puis les plus éloignés
    const best = g.words
      .map((_, i) => ({ i, plus: offer(i) }))
      .filter(({ i, plus }) => plus.length && !off.has(i) && !chosen.includes(i))
      .map((x) => ({ ...x, missing: holePattern(cells[x.i].length).length - x.plus.length, touch: cross[x.i].filter((j) => chosen.includes(j)).length, far: far(x.i) }))
      .sort((a, b) => a.touch - b.touch || a.missing - b.missing || (b.far === a.far ? a.i - b.i : b.far - a.far))[0];
    if (!best) break;
    chosen.push(best.i);
    for (const key of best.plus) given.add(key);
  }
  return { words: chosen, cells: [...given] };
}
