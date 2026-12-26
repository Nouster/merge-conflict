// #619 Ligne pipeline de la barre du haut (téléphone) : quatre paliers aux quarts de la grille.

export type JobState = "wait" | "run" | "ok";

/** Mots à trouver pour atteindre chacun des quatre paliers. */
export const pipeMarks = (total: number) => [1, 2, 3, 4].map((k) => Math.ceil((total * k) / 4));

/** Vert : atteint. Jaune : le prochain. Gris : plus loin. */
export function pipeStates(found: number, total: number): JobState[] {
  const marks = pipeMarks(total);
  const next = marks.findIndex((at) => found < at);
  return marks.map((at, i) => (found >= at ? "ok" : i === next ? "run" : "wait"));
}
