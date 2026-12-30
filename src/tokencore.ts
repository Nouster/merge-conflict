// #277 #671 Économie des debugs ◆ : stock de départ réduit, un ◆ de série par grille, plafond de 5 en main.
// La logique pure, sans navigateur (testée par node --test).
import { SCORE, SERIES_WORDS } from "./scorecore.ts";

/** ◆ en main au maximum, ceux des fiches testées compris. */
export const TOKEN_CAP = 5;
/** #497 #633 1 ◆ = 100 points partout : la série tenue quand la main est pleine ou le ◆ déjà donné. */
export const TOKEN_POINTS = 100; // = SCORE.tokenLeft (scorecore.ts), vérifié par tokens.test.mjs
/** #671 Mots d'affilée pour gagner le ◆ de la grille : l'arrivée au palier maximal du combo. */
export const GOAL = SCORE.combo.length - 1;

/** #497 Place libre en main pour les ◆ des fiches testées : les autres restent en réserve pour la grille suivante. */
export const tokenRoom = (tokens: number) => Math.max(0, TOKEN_CAP - Math.max(0, tokens));

/** Début de grille : le stock du niveau plus les ◆ des fiches testées, plafonné ; l'excédent reste en réserve (#497). */
export function openingTokens(base: number, banked: number): { tokens: number; overflow: number } {
  const total = Math.max(0, base) + Math.max(0, banked);
  const tokens = Math.min(TOKEN_CAP, total);
  return { tokens, overflow: total - tokens };
}

/** Où en est la série au palier maximal. */
export interface Series {
  /** Mots au palier maximal depuis la dernière récompense. */
  run: number;
  /** Le ◆ de la grille est tombé dans ce lot de mots : il en est la récompense. */
  paid: boolean;
  /** Le ◆ de la grille est déjà tombé (ou changé en points, main pleine). */
  given: boolean;
}

/**
 * Un mot de plus au palier maximal. Le ◆ de la grille tombe dès le premier (le 5e d'affilée, #671), ou +100 si la main est pleine (« full ») ;
 * il remplace la récompense du 8e mot. Ensuite +100 tous les 4 mots, aux mêmes mots qu'avant (12e, 16e… ; 8e, 12e… si le ◆ est tombé dans une série perdue).
 */
export function seriesStep(s: Series, tokens: number): Series & { reward: "token" | "full" | "points" | null } {
  const run = s.run + 1;
  const first = !s.given;
  const paid = s.paid || first;
  const full = run >= SERIES_WORDS;
  const reward = first ? (tokens >= TOKEN_CAP ? "full" : "token") : full && !paid ? "points" : null;
  return { run: full ? 0 : run, paid: full ? false : paid, given: true, reward };
}

/** #671 Mots déjà enchaînés vers le ◆ de la grille ; null s'il est déjà tombé ou si la main est pleine. */
export const roadToToken = (streak: number, given: boolean, tokens: number): number | null => (given || tokens >= TOKEN_CAP ? null : Math.min(streak, GOAL));

/** #671 Hauteur de remplissage du losange, entre surface égale et hauteur égale : chaque mot fait un pas aussi visible (0,26 · 0,42 · 0,58 · 0,74 · plein). */
export function gemLevel(words: number): number {
  const f = words / GOAL;
  if (f <= 0) return 0;
  if (f >= 1) return 1;
  return (f + (f <= 0.5 ? Math.sqrt(f / 2) : 1 - Math.sqrt((1 - f) / 2))) / 2;
}
