// #262 Plusieurs grilles par niveau (pilote POO) : règles de déblocage, anneau de progression, événements.
// La logique pure, sans navigateur (testée par node --test).

export interface LevelInfo {
  /** Identifiants des grilles du niveau, dans l'ordre. */
  ids: string[];
  /** Grilles terminées (au moins une partie finie). */
  done: number;
  total: number;
  /** Toutes les grilles sont terminées. */
  full: boolean;
  /** Indice de la prochaine grille à jouer, -1 si le niveau est complet. */
  next: number;
}

/** L'état d'un niveau : `finished(id)` dit si une grille a un résultat enregistré. */
export function levelInfo(ids: readonly string[], finished: (id: string) => boolean): LevelInfo {
  const done = ids.filter(finished).length;
  const next = ids.findIndex((id) => !finished(id));
  return { ids: [...ids], done, total: ids.length, full: ids.length > 0 && done === ids.length, next };
}

/** Seuls les niveaux à plusieurs grilles verrouillent le suivant. */
export const isMulti = (info: LevelInfo) => info.total > 1;

/** Toutes les grilles d'un niveau ouvert se jouent et se rejouent, dans le désordre. */
export const gridUnlocked = (_info: LevelInfo, _k: number, _finished: (id: string) => boolean) => true;

/**
 * Le niveau N+1 reste verrouillé tant que TOUTES les grilles du niveau N ne sont pas finies (les checks n'y changent rien).
 * Seuls les niveaux à plusieurs grilles verrouillent. Un niveau déjà entamé reste ouvert (les joueurs d'avant ne perdent rien).
 */
export function levelUnlocked(prev: LevelInfo | null, own: LevelInfo): boolean {
  if (!prev || !isMulti(prev)) return true;
  return prev.full || own.done > 0;
}
