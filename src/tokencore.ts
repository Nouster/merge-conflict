// #277 Économie des jetons : stock de départ réduit, un jeton de combo par grille, plafond de 5 en main.
// La logique pure, sans navigateur ni import (testée par node --test).

/** Jetons en main au maximum, ceux des fiches testées comprises. */
export const TOKEN_CAP = 5;
/** #497 #633 1 ◆ = 100 points partout : la série tenue quand la main est pleine ou le jeton déjà donné, la base du linter. */
export const TOKEN_POINTS = 100; // = SCORE.tokenLeft (scorecore.ts), vérifié par tokens.test.mjs

/** #497 Place libre en main pour les ◆ des fiches testées : les autres restent en réserve pour la grille suivante. */
export const tokenRoom = (tokens: number) => Math.max(0, TOKEN_CAP - Math.max(0, tokens));

/** Début de grille : le stock du niveau plus les ◆ des fiches testées, plafonné ; l'excédent reste en réserve (#497). */
export function openingTokens(base: number, banked: number): { tokens: number; overflow: number } {
  const total = Math.max(0, base) + Math.max(0, banked);
  const tokens = Math.min(TOKEN_CAP, total);
  return { tokens, overflow: total - tokens };
}

/** Ce que rapporte une série tenue à ×3 pendant 4 mots (#633) : le jeton de la grille (une seule fois), « plein » s'il n'y a plus de place, sinon des points. */
export function comboReward(tokens: number, alreadyGiven: boolean): "token" | "full" | "points" {
  if (alreadyGiven) return "points";
  return tokens >= TOKEN_CAP ? "full" : "token";
}

/**
 * #443 Prix du linter : un jeton, ou des points quand il n'y en a plus : 100 × le combo en cours (#497, #633), donc 100 à 300.
 * En Hotfix (`tokensOnly`), le score ne compte pas : jetons seulement.
 */
export const lintPrice = (tokens: number, tokensOnly = false, mult = 1): { tokens: number; points: number } =>
  tokens >= 1 || tokensOnly ? { tokens: 1, points: 0 } : { tokens: 0, points: Math.round(TOKEN_POINTS * mult) };
