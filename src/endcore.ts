// #362 Écran de fin : logique pure (sans DOM, testable).
export interface DotState {
  ok: boolean;
  /** Glyphe affiché : jamais la couleur seule. */
  glyph: "✓" | "✗";
}

/** #633 Erreurs permises pour le check « peu d'erreurs » : 3 au-delà de 20 mots, 2 sinon. */
export const maxErrors = (words: number) => (words > 20 ? 3 : 2);

/** Les 3 checks (grille finie, peu d'erreurs, merge anticipé) en 3 pastilles ✓ / ✗, pour une grille de `words` mots. */
export function checkDots(r: { errors: number; mysteryEarly: boolean }, words: number): DotState[] {
  return [true, r.errors <= maxErrors(words), r.mysteryEarly].map((ok) => ({ ok, glyph: ok ? "✓" : "✗" }));
}

/** Nom accessible de la tuile des notions. */
export function notionsLinkText(n: number): string {
  return n > 0 ? `${n} nouvelle${n > 1 ? "s" : ""} notion${n > 1 ? "s" : ""}` : "Voir les notions";
}

/** #514 Texte affiché sur la tuile des notions. */
export const notionsTileText = (n: number) => (n > 0 ? `${n} notion${n > 1 ? "s" : ""}` : "Notions");

/** #514 La grille proposée après celle-ci : la suivante du niveau, sinon la première du niveau suivant s'il est ouvert. */
export function nextTarget<G>(sameLevel: G | undefined, nextLevel: G | undefined, nextLevelOpen: boolean): G | null {
  return sameLevel ?? (nextLevel && nextLevelOpen ? nextLevel : null);
}

/** #514 Compteur sous la commande : « 2/5 », ou « niv. 2 · 1/5 » quand la grille suivante est au niveau suivant. */
export function nextCounter(next: { level: number; grid?: number }, level: number, total: number): string {
  const k = `${next.grid ?? 1}/${total}`;
  return next.level === level ? k : `niv. ${next.level} · ${k}`;
}
