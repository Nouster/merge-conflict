/** #450 Bouton Notions de l'accueil : l'anneau mesure la marche vers le prochain grade. */

/** Grade visé ; absent au dernier grade. */
export interface Goal {
  index: number;
  name: string;
  color: string;
  done: number;
  total: number;
}

export const ringFill = (goal: Goal | null) => (goal ? Math.min(1, goal.done / goal.total) : 1);
