// #362 Écran de fin : logique pure des boutons du bas (sans DOM, testable).
export interface DotState {
  ok: boolean;
  /** Glyphe affiché : jamais la couleur seule. */
  glyph: "✓" | "✗";
}

/** Les 3 checks (grille finie, ≤ 2 erreurs, merge anticipé) en 3 pastilles ✓ / ✗. */
export function checkDots(r: { errors: number; mysteryEarly: boolean }): DotState[] {
  return [true, r.errors <= 2, r.mysteryEarly].map((ok) => ({ ok, glyph: ok ? "✓" : "✗" }));
}

/** Libellé accessible de la tuile Rejouer, ex. « Rejouer · 2 checks sur 3 ». */
export function replayLabel(dots: readonly DotState[]): string {
  const n = dots.filter((d) => d.ok).length;
  return `Rejouer · ${n} check${n > 1 ? "s" : ""} sur ${dots.length}`;
}

/** Texte du lien doré vers les notions. */
export function notionsLinkText(n: number): string {
  return n > 0 ? `${n} nouvelle${n > 1 ? "s" : ""} notion${n > 1 ? "s" : ""}` : "Voir les notions";
}
