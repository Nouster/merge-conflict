// #720 Dégradé de deux couleurs d'une branche : la première au départ, la seconde à l'arrivée, mélangées en oklab.
// Sans DOM : importé par les tests unitaires.

export interface BranchColors {
  color: string;
  color2?: string;
}

/** La couleur à `p` (0 : départ, 1 : arrivée). Une branche d'une seule couleur la garde partout. */
export function colorAt({ color, color2 }: BranchColors, p: number): string {
  if (!color2) return color;
  return `color-mix(in oklab, ${color}, ${color2} ${Math.round(p * 100)}%)`;
}
