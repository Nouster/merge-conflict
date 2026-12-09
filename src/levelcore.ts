// #262 Plusieurs grilles par niveau (pilote POO) : règles de déblocage, anneau de progression, événements.
// La logique pure, sans navigateur (testée par node --test).

/** Grilles à finir dans un niveau pour débloquer le suivant. */
export const UNLOCK_AFTER = 3;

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

/** Une grille se débloque dans l'ordre : la première est libre, les autres demandent la précédente. Une grille déjà finie se rejoue. */
export const gridUnlocked = (info: LevelInfo, k: number, finished: (id: string) => boolean) => k <= 0 || finished(info.ids[k - 1]) || finished(info.ids[k]);

/** Grilles à finir dans le niveau précédent (3, ou moins si le niveau en a moins). */
export const needed = (prev: LevelInfo) => Math.min(UNLOCK_AFTER, prev.total);

/**
 * Le niveau N+1 reste verrouillé tant que 3 grilles du niveau N ne sont pas finies. Seuls les niveaux à plusieurs grilles verrouillent.
 * Un niveau déjà entamé reste ouvert (les joueurs d'avant ce système ne perdent rien).
 */
export function levelUnlocked(prev: LevelInfo | null, own: LevelInfo): boolean {
  if (!prev || !isMulti(prev)) return true;
  return prev.done >= needed(prev) || own.done > 0;
}

/** « 🔒 encore 2 grilles » : ce qu'il manque dans le niveau précédent. */
export function lockText(prev: LevelInfo): string {
  const k = Math.max(0, needed(prev) - prev.done);
  return `🔒 encore ${k} grille${k > 1 ? "s" : ""}`;
}

/** Texte de la pastille d'un niveau : « 2/5 grilles ». */
export const pillText = (info: LevelInfo) => `${info.done}/${info.total} grilles`;

/** Raison donnée à une grille verrouillée : « après la grille 2 ». */
export const afterText = (k: number) => `🔒 après la grille ${k}`;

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
 * Ce qui vient de changer sur un niveau entre deux visites de l'accueil :
 * `merge` quand toutes ses grilles sont finies (la sous-branche revient dans le niveau), `unlock` quand le niveau
 * lui-même vient de se débloquer (3 grilles du précédent), `grid` quand une grille de plus est finie.
 */
export function levelEvent(prev: LevelInfo | null, before: LevelInfo, after: LevelInfo, prevBefore: LevelInfo | null): "merge" | "unlock" | "grid" | null {
  if (after.full && !before.full && isMulti(after)) return "merge";
  if (prev && isMulti(prev) && prevBefore && !levelUnlocked(prevBefore, before) && levelUnlocked(prev, after) && prevBefore.done < needed(prev)) return "unlock";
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
