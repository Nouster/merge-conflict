// #619 Ligne pipeline de la barre du haut (téléphone) : quatre paliers aux quarts de la grille.

export type JobState = "wait" | "run" | "ok";

/** Mots à trouver pour atteindre chacun des quatre paliers. */
export const pipeMarks = (total: number) => [1, 2, 3, 4].map((k) => Math.ceil((total * k) / 4));

/** #742 Palier de la cascade (0 à 3, pour les paliers 1 à 4) : les trois premières étapes de la barre atteintes. */
export const cascadeTier = (found: number, total: number) => pipeMarks(total).slice(0, 3).filter((at) => found >= at).length;

/** Vert : atteint. Jaune : le prochain. Gris : plus loin. */
export function pipeStates(found: number, total: number): JobState[] {
  const marks = pipeMarks(total);
  const next = marks.findIndex((at) => found < at);
  return marks.map((at, i) => (found >= at ? "ok" : i === next ? "run" : "wait"));
}
