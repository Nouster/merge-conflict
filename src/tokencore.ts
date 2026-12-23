// #277 Économie des jetons : stock de départ réduit, un jeton de combo par grille, plafond de 5 en main.
// La logique pure, sans navigateur (testée par node --test).

/** Jetons en main au maximum, ceux des fiches testées comprises. */
export const TOKEN_CAP = 5;
/** Un jeton en trop (ou un deuxième jeton de combo) se change en points. */
export const TOKEN_POINTS = 100;

/** Début de grille : le stock du niveau plus les ◆ des fiches testées, plafonné ; l'excédent devient des points. */
export function openingTokens(base: number, banked: number): { tokens: number; overflow: number; points: number } {
  const total = Math.max(0, base) + Math.max(0, banked);
  const tokens = Math.min(TOKEN_CAP, total);
  return { tokens, overflow: total - tokens, points: (total - tokens) * TOKEN_POINTS };
}

/** Ce que rapporte une série tenue à ×3 pendant 2 mots : le jeton de la grille (une seule fois), « plein » s'il n'y a plus de place, sinon des points. */
export function comboReward(tokens: number, alreadyGiven: boolean): "token" | "full" | "points" {
  if (alreadyGiven) return "points";
  return tokens >= TOKEN_CAP ? "full" : "token";
}

/** Reprise d'une grille sauvegardée : ses jetons plus ceux gagnés depuis, au plafond. */
export const resumedTokens = (saved: number, banked: number) => openingTokens(saved, banked);

/** #443 Prix du linter : un jeton, ou sa valeur en points quand il n'y en a plus. En Hotfix (`tokensOnly`), le score ne compte pas : jetons seulement. */
export const lintPrice = (tokens: number, tokensOnly = false): { tokens: number; points: number } => (tokens >= 1 || tokensOnly ? { tokens: 1, points: 0 } : { tokens: 0, points: TOKEN_POINTS });
