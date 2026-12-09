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

/** Un niveau à plusieurs grilles se déplie sur le graph ; un niveau à une seule grille reste une simple ligne. */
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

/** « 🔒 encore 2 grilles » : les grilles qui restent dans le niveau précédent. */
export function lockText(prev: LevelInfo): string {
  const k = prev.total - prev.done;
  return `🔒 encore ${k} grille${k > 1 ? "s" : ""}`;
}

/** Texte de la pastille d'un niveau : « 2/5 grilles ». */
export const pillText = (info: LevelInfo) => `${info.done}/${info.total} grilles`;

/**
 * Lignes montrées sous un niveau déplié : jamais toutes les grilles d'un coup.
 * La ligne « ✓ N grilles jouées » résume les terminées (une touche les montre toutes), puis la suivante, puis la verrouillée d'après.
 */
export function visibleGrids(info: LevelInfo, showAll: boolean): number[] {
  const all = info.ids.map((_, i) => i);
  if (showAll || info.full) return all;
  const next = info.next;
  return [next, next + 1].filter((i) => i >= 0 && i < info.total);
}

/** Texte de la ligne de résumé : « ✓ 2 grilles jouées ». */
export const summaryText = (done: number) => `✓ ${done} grille${done > 1 ? "s" : ""} jouée${done > 1 ? "s" : ""}`;

/**
 * Ce qui vient de changer sur un niveau entre deux visites de l'accueil : `merge` quand toutes ses grilles sont finies
 * (la sous-branche revient dans le niveau, et le niveau suivant se débloque en même temps), `grid` quand une grille de plus est finie.
 */
export function levelEvent(before: LevelInfo, after: LevelInfo): "merge" | "grid" | null {
  if (after.full && !before.full && isMulti(after)) return "merge";
  if (after.done > before.done) return "grid";
  return null;
}

const TAU = Math.PI * 2;
/** Arc i (0 à total-1) de l'anneau de progression : un chemin SVG sur un cercle de rayon 9 centré en (12, 12), avec un petit vide entre deux arcs. */
export function arcPath(i: number, total: number, r = 9, c = 12): string {
  const gap = total > 1 ? 0.2 : 0;
  const a0 = -Math.PI / 2 + (i * TAU) / total + gap / 2;
  const a1 = -Math.PI / 2 + ((i + 1) * TAU) / total - gap / 2;
  const f = (n: number) => Math.round(n * 100) / 100;
  const p = (a: number) => `${f(c + r * Math.cos(a))} ${f(c + r * Math.sin(a))}`;
  return `M${p(a0)} A${r} ${r} 0 ${a1 - a0 > Math.PI ? 1 : 0} 1 ${p(a1)}`;
}

/** Libellé de l'anneau pour les lecteurs d'écran. */
export const ringLabel = (info: LevelInfo) => `${info.done} grille${info.done > 1 ? "s" : ""} sur ${info.total}`;

/**
 * #267 Où se pose HEAD dans un niveau : sur la grille à jouer quand le niveau à plusieurs grilles est déplié et qu'il en reste une,
 * sinon sur la ligne du niveau (replié, tout fini, ou niveau à une seule grille).
 */
export const headOn = (info: LevelInfo, open: boolean): "grid" | "level" => (isMulti(info) && open && info.next >= 0 ? "grid" : "level");
