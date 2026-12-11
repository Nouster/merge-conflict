// #255 Carte des notions voisines en mini git graph : états et merge final (testé par node --test).

/** État d'une notion voisine : verrouillée (jamais le mot), débloquée, ou testée (vrai ou faux réussi). */
export type NeighbourState = "locked" | "unlocked" | "tested";

export const neighbourState = (unlocked: boolean, tested: boolean): NeighbourState => (!unlocked ? "locked" : tested ? "tested" : "unlocked");

/** « x/y débloquées » ; la branche est complète quand toutes les voisines le sont. */
export function summary(states: readonly NeighbourState[]) {
  const done = states.filter((s) => s !== "locked").length;
  return { done, total: states.length, full: states.length > 0 && done === states.length, label: `${done}/${states.length} débloquées` };
}

/** Ligne d'une voisine verrouillée, et le toast au tap : où la trouver, jamais le mot. */
export const lockedHint = (branch: string, niveau: number) => `à trouver dans ${branch} · niveau ${niveau}`;

/**
 * Merge de la branche latérale dans HEAD : affiché dès que toutes les voisines sont débloquées,
 * animé (tracé, icône, son) une seule fois par fiche, à la première ouverture qui suit.
 */
export function takeMerge(seen: readonly string[], key: string, full: boolean): { show: boolean; animate: boolean; seen: string[] } {
  if (!full) return { show: false, animate: false, seen: [...seen] };
  if (seen.includes(key)) return { show: true, animate: false, seen: [...seen] };
  return { show: true, animate: true, seen: [...seen, key] };
}

/** Liste enregistrée des fiches déjà mergées (valeurs inconnues ignorées). */
export const parseSeen = (raw: unknown): string[] => (Array.isArray(raw) ? [...new Set(raw.filter((x): x is string => typeof x === "string"))] : []);
