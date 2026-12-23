/** #450 Bouton Notions de l'accueil : l'anneau mesure la marche vers le prochain grade. */

/** Grade visé ; absent au dernier grade. */
export interface Goal {
  index: number;
  name: string;
  color: string;
  done: number;
  total: number;
}

/** Ce que le joueur a vu à sa dernière visite : notions débloquées (n), grade visé (g) et avancée (d). */
export interface Seen {
  n: number;
  g?: number;
  d?: number;
}

export function parseSeen(raw: string | null): Seen | null {
  if (raw === null) return null;
  try {
    const v = JSON.parse(raw) as number | Seen;
    if (typeof v === "number") return { n: v };
    return v && typeof v.n === "number" ? v : null;
  } catch {
    return null;
  }
}

/** Notions gagnées depuis la dernière visite de l'accueil (0 à la première visite ou après un reset). */
export const gained = (before: number | null, now: number) => (before === null ? 0 : Math.max(0, now - before));

export const ringFill = (goal: Goal | null) => (goal ? Math.min(1, goal.done / goal.total) : 1);

/** Étapes de l'anneau : à une promotion, il se remplit puis repart vers le grade suivant. */
export function ringSteps(before: Seen, goal: Goal | null): number[] {
  const to = ringFill(goal);
  if (!goal) return [1, 1];
  if (before.g === goal.index) return [Math.min(1, (before.d ?? 0) / goal.total), to];
  return before.g === undefined ? [0, to] : [1, 0, to];
}
