// #692 Les 3 checks d'une grille, nommés : lesquels la meilleure partie a gagnés.
// La logique pure, sans navigateur (testée par scripts/lib/checkcore.test.mjs).
import { checkDots, maxErrors } from "./endcore.ts";

/** Ce qu'une sauvegarde retient : le nombre de checks et, depuis #692, lesquels (un bit par check, dans l'ordre de l'écran de fin). */
export interface Checks {
  stars: number;
  /** Absent : sauvegarde d'avant #692. */
  won?: number;
}

const FINISHED = 1;
const ALL = 7;
const bits = (mask: number) => (mask & 1) + ((mask >> 1) & 1) + ((mask >> 2) & 1);

/** Les checks d'une partie finie sur une grille de `words` mots. */
export function checksOf(r: { errors: number; mysteryEarly: boolean }, words: number): Required<Checks> {
  const won = checkDots(r, words).reduce((m, d, i) => m | (d.ok ? 1 << i : 0), 0);
  return { stars: bits(won), won };
}

/** Relit le champ d'une sauvegarde : ignoré s'il ne va pas avec le nombre de checks. */
export const readWon = (stars: number, raw: unknown): Pick<Checks, "won"> =>
  typeof raw === "number" && Number.isInteger(raw) && raw >= 0 && raw <= ALL && raw & FINISHED && bits(raw) === stars ? { won: raw } : {};

const only = (c: Checks): Checks => ({ stars: c.stars, ...(c.won === undefined ? {} : { won: c.won }) });

/** Une nouvelle partie ne remplace les checks gardés que si elle en a plus (ou si l'on ne savait pas lesquels) : jamais d'addition. */
export const afterGame = (kept: Checks | undefined, game: Checks): Checks =>
  only(!kept || game.stars > kept.stars || (game.stars === kept.stars && kept.won === undefined) ? game : kept);

/**
 * Deux appareils : le côté qui a le plus de checks, sans jamais réunir les deux. À égalité, celui qui sait lesquels,
 * puis le plus grand masque (merge anticipé avant peu d'erreurs) : les deux appareils gardent le même.
 */
export const mergeChecks = (a: Checks, b: Checks): Checks =>
  only(a.stars !== b.stars ? (a.stars > b.stars ? a : b) : (a.won ?? -1) >= (b.won ?? -1) ? a : b);

/** État de chaque check d'une grille finie ; null : 2 checks d'une ancienne sauvegarde, on ne sait pas lequel manque. */
export function checkFlags(c: Checks): boolean[] | null {
  if (c.stars >= 3) return [true, true, true];
  if (c.stars <= 1) return [true, false, false];
  return c.won === undefined ? null : [0, 1, 2].map((i) => Boolean(c.won! & (1 << i)));
}

/** Les checks affichés : quand on ne sait pas lequel manque, c'est le troisième. */
export const shownFlags = (c: Checks): boolean[] => checkFlags(c) ?? [true, true, false];

/** Noms des 3 checks, comme sur l'écran de fin, avec la vraie limite d'erreurs de la grille. */
export const checkNames = (words: number) => ["Grille finie", `${maxErrors(words)} erreurs max`, "Merge anticipé"];

/** « merge anticipé », « 3 erreurs max + merge anticipé », ou « 1 check » quand on ne sait pas lequel. */
export function missingText(c: Checks, words: number): string {
  const flags = checkFlags(c);
  return flags ? checkNames(words).filter((_, i) => !flags[i]).map((n) => n.toLowerCase()).join(" + ") : "1 check";
}

/** « Grille finie : gagné, 3 erreurs max : gagné, Merge anticipé : à gagner ». */
export function checksText(c: Checks, words: number): string {
  const flags = checkFlags(c);
  return flags ? checkNames(words).map((n, i) => `${n} : ${flags[i] ? "gagné" : "à gagner"}`).join(", ") : "2 checks gagnés, 1 check à gagner";
}
