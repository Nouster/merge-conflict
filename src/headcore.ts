// #319 #692 HEAD : la grille à jouer que l'accueil met en avant.
// La logique pure, sans navigateur (testée par node --test).

export interface HeadPos {
  theme: string;
  level: number;
  /** Numéro de la grille (1, 2, …). */
  grid: number;
}

/** Une branche de la carte : ses niveaux dans l'ordre, ouverts ou verrouillés, et leurs grilles. */
export interface MapBranch {
  theme: string;
  levels: { level: number; open: boolean; ids: readonly string[] }[];
}

export const posKey = (p: HeadPos | null) => (p ? `${p.theme}:${p.level}:${p.grid}` : "");

/** Dernière grille jouée par branche : lue sans planter sur des données abîmées. */
export function parseByTheme(raw: unknown): Record<string, string> {
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) return {};
  const out: Record<string, string> = {};
  for (const [k, v] of Object.entries(raw)) if (typeof v === "string") out[k] = v;
  return out;
}

/**
 * #692 HEAD vise toujours une grille à jouer : la dernière ouverte si elle n'est pas finie, sinon la suivante de sa branche
 * (puis celles sautées avant elle), sinon la première grille à jouer d'un niveau ouvert. Tout est fini : la dernière jouée.
 */
export function headTarget(lastId: string | null, branches: readonly MapBranch[], finished: (id: string) => boolean): HeadPos | null {
  const open = branches.flatMap((b) => b.levels.filter((l) => l.open).flatMap((l) => l.ids.map((id, i) => ({ id, pos: { theme: b.theme, level: l.level, grid: i + 1 } }))));
  const at = open.findIndex((g) => g.id === lastId);
  const last = open[at];
  if (last && !finished(last.id)) return last.pos;
  const todo = open.filter((g) => !finished(g.id));
  const mine = last ? todo.filter((g) => g.pos.theme === last.pos.theme) : [];
  return (mine.find((g) => open.indexOf(g) > at) ?? mine[0] ?? todo[0] ?? last ?? open.at(-1))?.pos ?? null;
}

/** Notions qu'une grille apporterait vraiment : ses mots, sans doublon, pas encore trouvés. */
export const gainOf = (answers: readonly string[], found: (mot: string) => boolean) => new Set(answers.filter((m) => !found(m))).size;
