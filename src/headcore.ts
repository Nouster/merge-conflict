// #319 HEAD suit la dernière grille ouverte ou jouée, sur n'importe quelle branche.
// La logique pure, sans navigateur (testée par node --test).

export interface GridRef {
  id: string;
  theme: string;
  level: number;
  /** Numéro de la grille dans son niveau (absent : grille 1). */
  grid?: number;
}
export interface HeadPos {
  theme: string;
  level: number;
  /** Numéro de la grille (1, 2, …). */
  grid: number;
}

export const posKey = (p: HeadPos | null) => (p ? `${p.theme}:${p.level}:${p.grid}` : "");
const posOf = (g: GridRef): HeadPos => ({ theme: g.theme, level: g.level, grid: g.grid ?? 1 });

/** Dernière grille jouée par branche : lue sans planter sur des données abîmées. */
export function parseByTheme(raw: unknown): Record<string, string> {
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) return {};
  const out: Record<string, string> = {};
  for (const [k, v] of Object.entries(raw)) if (typeof v === "string") out[k] = v;
  return out;
}

/**
 * Où se pose HEAD : la dernière grille jouée si elle existe et si son niveau est débloqué, sinon (anciennes sauvegardes,
 * grille inconnue ou verrouillée) la prochaine grille à jouer. `fromHistory` dit si la position vient d'une vraie partie.
 */
export function resolveHead(
  headId: string | null,
  grids: readonly GridRef[],
  next: HeadPos | null,
  unlocked: (theme: string, level: number) => boolean,
): { pos: HeadPos | null; fromHistory: boolean } {
  const g = headId ? grids.find((x) => x.id === headId) : undefined;
  if (g && unlocked(g.theme, g.level)) return { pos: posOf(g), fromHistory: true };
  return { pos: next, fromHistory: false };
}

/** HEAD quand on change de branche : sa dernière grille jouée, sinon sa grille 1 (« Jouer »). */
export function branchHead(
  theme: string,
  byTheme: Record<string, string>,
  grids: readonly GridRef[],
  unlocked: (theme: string, level: number) => boolean,
): { pos: HeadPos | null; fromHistory: boolean } {
  const g = grids.find((x) => x.id === byTheme[theme] && x.theme === theme);
  if (g && unlocked(g.theme, g.level)) return { pos: posOf(g), fromHistory: true };
  const first = grids.filter((x) => x.theme === theme).sort((a, b) => a.level - b.level || (a.grid ?? 1) - (b.grid ?? 1))[0];
  return { pos: first ? posOf(first) : null, fromHistory: false };
}

/** Le texte de la pastille : terminée « Rejouer », entamée « Reprendre », sinon « Jouer ». */
export const headLabel = (finished: boolean, fromHistory: boolean): "Jouer" | "Reprendre" | "Rejouer" =>
  finished ? "Rejouer" : fromHistory ? "Reprendre" : "Jouer";
