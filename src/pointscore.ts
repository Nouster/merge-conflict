// #491 Points gagnés : l'historique des gains, et ce qui a été gagné depuis la dernière visite de Stats.
// Logique pure, sans navigateur (testée par scripts/lib/points.test.mjs).
//
// Le total ne se lit jamais dans l'historique (plafonné) : c'est la somme des records.

/** Un gain : une première partie, un record battu, ou un record déjà gagné avant l'historique (`at` à 0). */
export interface PointLine {
  /** Unique : deux appareils réunissent leurs lignes sans doublon. */
  id: string;
  /** ms epoch, seulement pour trier : jamais affiché. */
  at: number;
  grid: string;
  pts: number;
  /** Record d'avant ; absent pour une première partie. */
  from?: number;
  /** Adversaire (« Lina#4821 ») quand les points viennent d'un duel. */
  duel?: string;
}

type Bests = Record<string, { best: number }>;

/** Lignes gardées : les plus anciennes partent, le total n'en dépend pas. */
export const HISTORY_KEPT = 200;
const NAME_KEPT = 60;

const newestFirst = (a: PointLine, b: PointLine) => b.at - a.at || (a.id < b.id ? -1 : 1);
/** Même identifiant des deux côtés (records d'avant l'historique) : le plus grand reste, quel que soit l'ordre. */
const text = (l: PointLine) => JSON.stringify([l.grid, l.from ?? -1, l.duel ?? ""]);
const stronger = (a: PointLine, b: PointLine) => a.at - b.at || a.pts - b.pts || (text(a) < text(b) ? -1 : 1);

/** Réunit deux historiques : sans doublon, du plus récent au plus ancien, plafonné. */
export function mergeHistory(a: readonly PointLine[], b: readonly PointLine[]): PointLine[] {
  const byId = new Map<string, PointLine>();
  for (const l of [...a, ...b]) {
    const old = byId.get(l.id);
    if (!old || stronger(l, old) > 0) byId.set(l.id, l);
  }
  return [...byId.values()].sort(newestFirst).slice(0, HISTORY_KEPT);
}

/** Joueur d'avant l'historique : une ligne par grille déjà jouée. Même identifiant partout, donc jamais en double. */
export const legacyHistory = (grids: Bests): PointLine[] =>
  mergeHistory(Object.entries(grids).filter(([, g]) => g.best > 0).map(([grid, g]) => ({ id: `old:${grid}`, at: 0, grid, pts: g.best })), []);

/** Ajoute le gain d'une partie : seulement ce qui dépasse le record. Sans gain, l'historique ne change pas. */
export function addGain(history: PointLine[], game: { id: string; at: number; grid: string; score: number; prev?: number; duel?: string }): PointLine[] {
  const pts = game.score - (game.prev ?? 0);
  if (pts <= 0) return history;
  const line: PointLine = {
    id: game.id,
    at: Math.max(game.at, (history[0]?.at ?? 0) + 1), // une horloge en retard ne range pas la partie sous les précédentes
    grid: game.grid,
    pts,
    ...(game.prev === undefined ? {} : { from: game.prev }),
    ...(game.duel ? { duel: game.duel.slice(0, NAME_KEPT) } : {}),
  };
  return mergeHistory([line], history);
}

const nat = (x: unknown) => (typeof x === "number" && Number.isFinite(x) && x > 0 ? Math.floor(x) : 0);

/** Relit un historique (appareil ou serveur) : une ligne abîmée est ignorée. */
export function parseHistory(raw: unknown): PointLine[] {
  if (!Array.isArray(raw)) return [];
  const lines = raw.flatMap((x): PointLine[] => {
    const l = (x && typeof x === "object" ? x : {}) as Record<string, unknown>;
    if (typeof l.id !== "string" || typeof l.grid !== "string" || !nat(l.pts)) return [];
    return [{
      id: l.id,
      at: nat(l.at),
      grid: l.grid,
      pts: nat(l.pts),
      ...(typeof l.from === "number" ? { from: nat(l.from) } : {}),
      ...(typeof l.duel === "string" && l.duel ? { duel: l.duel.slice(0, NAME_KEPT) } : {}),
    }];
  });
  return mergeHistory(lines, []);
}

/** Total gagné : la somme des records. */
export const totalPoints = (grids: Bests) => Object.values(grids).reduce((n, g) => n + g.best, 0);

/** Records vus à la dernière visite de Stats (grille → record). */
export type SeenBests = Record<string, number>;
export const bestsOf = (grids: Bests): SeenBests => Object.fromEntries(Object.entries(grids).map(([id, g]) => [id, g.best]));

/** Points gagnés par grille depuis la dernière visite. */
export function newPoints(grids: Bests, seen: SeenBests): Record<string, number> {
  return Object.fromEntries(Object.entries(grids).map(([id, g]) => [id, g.best - (seen[id] ?? 0)] as const).filter(([, n]) => n > 0));
}

/** Après une synchro : les records venus d'un autre appareil comptent comme vus, ceux d'ici attendent la visite. */
export function seenAfterSync(before: Bests, after: Bests, seen: SeenBests): SeenBests {
  return Object.fromEntries(
    Object.entries(after).flatMap(([id, g]) => (before[id]?.best === g.best ? (id in seen ? [[id, seen[id]]] : []) : [[id, g.best]])),
  );
}
