// #810 La ligne de carrière de la barre du haut. Logique pure (sans DOM), testée par scripts/lib/careerbar.test.mjs.

export interface LineState {
  /** Grade tenu (-1 sous Stagiaire) : l'avatar est posé là, avant le premier losange s'il vaut -1. */
  index: number;
  /** Grade suivant, null au dernier : la ligne est alors entièrement allumée. */
  next: number | null;
  /** Part remplie du tronçon courant, 0 à 1 (notions / seuil). */
  part: number;
  /** Hexagone de l'examen au bout du tronçon courant : absent sous Stagiaire et au dernier grade. */
  boss: "far" | "ready" | "wait" | null;
}

export interface LineInput {
  index: number;
  /** Dernier grade. */
  last: number;
  /** Progression vers le grade suivant. */
  next: { done: number; total: number } | null;
  /** Grade dont l'examen est ouvert, 0 sinon. */
  exam: number;
  /** Grilles à terminer avant de retenter, 0 si l'examen n'attend pas. */
  wait: number;
}

export function lineState({ index, last, next, exam, wait }: LineInput): LineState {
  if (index >= last || !next) return { index: Math.min(index, last), next: null, part: 1, boss: null };
  const i = index + 1;
  const part = next.total > 0 ? Math.max(0, Math.min(1, next.done / next.total)) : 0;
  const boss = i === 0 ? null : exam !== i ? "far" : wait ? "wait" : "ready";
  return { index, next: i, part, boss };
}

/** Texte de remplacement de la ligne. */
export function lineText(names: string[], index: number, next: { done: number; total: number } | null): string {
  const cur = index < 0 ? "Sans grade" : names[index];
  if (!next || index >= names.length - 1) return `${cur}, grade maximal`;
  return `${cur}, ${next.done} sur ${next.total} notions vers ${names[index + 1]}`;
}

/**
 * Le réveil du boss se joue une fois par examen. Un examen déjà tenté (refus, pause) ne le rejoue pas :
 * `skip` demande alors de le noter comme vu.
 */
export function wakeDue({ ready, woken, attempted }: { ready: boolean; woken: boolean; attempted: boolean }): "play" | "skip" | "no" {
  if (!ready || woken) return "no";
  return attempted ? "skip" : "play";
}
