// #732 Merge final « à trous » : les lettres dorées trouvées sont posées, le joueur ne tape que les cases vides. Sans DOM.
/** `given` : lettre acquise dans la grille par case du mot ("" sinon) ; `typed` : lettres tapées par le joueur. */
export type Letters = readonly string[];

export const gapWord = (given: Letters, typed: Letters) => given.map((g, i) => g || typed[i] || "").join("");

/** Prochaine case vide à partir de `from` (en boucle) ; en correction, la case libre suivante ; -1 s'il n'y en a plus. */
export function nextGap(given: Letters, typed: Letters, from: number, correcting = false): number {
  const n = given.length;
  for (let k = 0; k < n; k++) {
    const i = (from + k) % n;
    if (!given[i] && !typed[i]) return i;
  }
  return correcting ? given.findIndex((g, i) => !g && i >= from) : -1;
}

/** ⌫ : la case à vider (la case active si elle est remplie, sinon la lettre tapée qui la précède), ou -1. */
export function eraseAt(given: Letters, typed: Letters, active: number): number {
  let i = active < 0 ? given.length : active;
  if (i < given.length && !given[i] && typed[i]) return i;
  do i--; while (i >= 0 && (given[i] || !typed[i]));
  return i;
}
