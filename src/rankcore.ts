// #364 #370 Classement face-à-face : la logique pure (sans navigateur, testée par node --test) :
// adversaires de duel, résumé diffstat, indice de revanche, pagination du détail, hash court.

// ── Duels : adversaires ───────────────────────────────────────────────────────────────

export type DuelRes = "w" | "l" | "d";
export interface DuelLine {
  /** Identifiant du duel (le hash court en garde 7 caractères) ; absent d'un ancien serveur. */
  id?: string;
  gridId: string;
  res: DuelRes;
  mine: number;
  theirs: number;
  at: string;
  /** #384 Le reste sert au résultat de défi ; absent d'un ancien serveur. */
  detail?: DuelDetail;
}
export interface DuelDetail {
  /** C'est moi qui ai envoyé le défi. */
  created: boolean;
  mineMs: number;
  theirsMs: number;
  mineMysteryMs: number | null;
  theirsMysteryMs: number | null;
  /** Heure de chaque mot trouvé (ms), dans l'ordre ; vide si le run ne l'a pas gardée. */
  mineWordsMs: number[];
  theirsWordsMs: number[];
  /** Identifiant d'envoi de mon run, pour la revanche. */
  clientId: string | null;
}
export interface Opponent {
  pseudo: string;
  tag: string;
  /** #406 Connecté avec Google ou GitHub (✓ Verified) ; absent d'un ancien serveur. */
  verified?: boolean;
  wins: number;
  losses: number;
  gap: number;
  /** Les 5 derniers résultats, du plus ancien au plus récent. */
  last: DuelRes[];
  duels: DuelLine[];
}

const isRes = (x: unknown): x is DuelRes => x === "w" || x === "l" || x === "d";
const num = (v: unknown): v is number => typeof v === "number" && Number.isFinite(v);

function parseDetail(o: Record<string, unknown>): DuelDetail | undefined {
  if (typeof o.created !== "boolean" || !num(o.mine_ms) || !num(o.theirs_ms)) return undefined;
  const times = (v: unknown) => (Array.isArray(v) && v.every(num) ? [...(v as number[])].sort((a, b) => a - b) : []);
  const ms = (v: unknown) => (num(v) ? v : null);
  return {
    created: o.created,
    mineMs: o.mine_ms,
    theirsMs: o.theirs_ms,
    mineMysteryMs: ms(o.mine_mystery_ms),
    theirsMysteryMs: ms(o.theirs_mystery_ms),
    mineWordsMs: times(o.mine_words_ms),
    theirsWordsMs: times(o.theirs_words_ms),
    clientId: typeof o.mine_client_id === "string" ? o.mine_client_id : null,
  };
}

/** Lit la réponse de duel_opponents ; les entrées abîmées sont ignorées. */
export function parseOpponents(raw: unknown): Opponent[] {
  if (!Array.isArray(raw)) return [];
  const out: Opponent[] = [];
  for (const x of raw) {
    if (typeof x !== "object" || x === null) continue;
    const r = x as Record<string, unknown>;
    if (typeof r.pseudo !== "string" || typeof r.tag !== "string" || !num(r.wins) || !num(r.losses)) continue;
    const duels = (Array.isArray(r.duels) ? r.duels : []).flatMap((d): DuelLine[] => {
      const o = d as Record<string, unknown>;
      if (!o || typeof o.grid_id !== "string" || !isRes(o.res) || !num(o.mine) || !num(o.theirs)) return [];
      const detail = parseDetail(o);
      return [{ ...(typeof o.id === "string" ? { id: o.id } : {}), gridId: o.grid_id, res: o.res, mine: o.mine, theirs: o.theirs, at: typeof o.at === "string" ? o.at : "", ...(detail ? { detail } : {}) }];
    });
    out.push({ pseudo: r.pseudo, tag: r.tag, ...(r.verified === true ? { verified: true } : {}), wins: r.wins, losses: r.losses, gap: num(r.gap) ? r.gap : 0, last: (Array.isArray(r.last) ? r.last : []).filter(isRes).slice(-5), duels });
  }
  return out;
}

/** Les plus serrés d'abord (écart de victoires le plus petit), à égalité le duel le plus récent. */
export function sortOpponents(list: Opponent[]): Opponent[] {
  const recent = (o: Opponent) => o.duels.reduce((m, d) => Math.max(m, Date.parse(d.at) || 0), 0);
  return [...list].sort((a, b) => Math.abs(a.wins - a.losses) - Math.abs(b.wins - b.losses) || recent(b) - recent(a));
}

/** « revanche ? » quand je suis derrière, « à égalité » à égalité, rien quand je mène. */
export const opponentHint = (o: Opponent): string => (o.wins < o.losses ? "revanche ?" : o.wins === o.losses ? "à égalité" : "");

/** Les 5 derniers duels seulement (le graphe d'une ligne) : le total reste dans le score. */
export const lastFive = (o: Opponent): DuelRes[] => o.last.slice(-5);

/** Le résumé : victoires et défaites cumulées sur tous les adversaires. */
export const sumOpponents = (list: Opponent[]) => ({ wins: list.reduce((n, o) => n + o.wins, 0), losses: list.reduce((n, o) => n + o.losses, 0) });

/** Les 5 petits carrés du diffstat : vert / rouge au prorata, au moins un de chaque quand les deux existent, aucun carré coloré sans duel. */
export function diffSquares(wins: number, losses: number, n = 5): { w: number; l: number } {
  const total = wins + losses;
  if (total < 1) return { w: 0, l: 0 };
  let w = Math.round((wins / total) * n);
  if (wins > 0 && w < 1) w = 1;
  if (losses > 0 && w > n - 1) w = n - 1;
  return { w, l: n - w };
}

export const DUEL_PAGE = 10;
/** Duels visibles du détail : 10 d'abord, puis 10 de plus à chaque « Voir les … duels précédents ». */
export const visibleDuels = (total: number, pages: number): number => Math.min(total, DUEL_PAGE * Math.max(1, pages));

/** Le hash court d'un duel : 7 premiers caractères de son identifiant (repli stable sur grille + date pour un ancien serveur). */
export function shortHash(d: DuelLine): string {
  if (d.id) return d.id.replace(/-/g, "").slice(0, 7);
  let x = 0x811c9dc5;
  for (const c of `${d.gridId}|${d.at}`) x = Math.imul(x ^ c.charCodeAt(0), 0x01000193) >>> 0;
  return x.toString(16).padStart(8, "0").slice(0, 7);
}

/** Les nuls d'un adversaire, d'après les duels reçus. */
export const draws = (o: Opponent): number => o.duels.filter((d) => d.res === "d").length;

/** Le bouton sous le détail : le nombre réellement chargé au prochain appui. */
export const moreLabel = (left: number): string => (left > 1 ? `Voir les ${Math.min(left, DUEL_PAGE)} duels précédents` : "Voir le duel précédent");

/** « kira#42, 3 victoires, 2 défaites » : la phrase lue par un lecteur d'écran. */
export const opponentLabel = (o: Opponent): string => `${o.pseudo}#${o.tag}${o.verified ? ", compte vérifié" : ""}, ${o.wins} victoire${o.wins > 1 ? "s" : ""}, ${o.losses} défaite${o.losses > 1 ? "s" : ""}${draws(o) ? `, ${draws(o)} nul${draws(o) > 1 ? "s" : ""}` : ""}`;

/** « hier », « il y a 3 j », ou la date courte au-delà d'une semaine. */
export function relativeDay(iso: string, now = Date.now()): string {
  const t = Date.parse(iso);
  if (!Number.isFinite(t)) return "";
  // jours du calendrier de l'appareil : hier soir est « hier », même à moins de 24 h
  const day = (ms: number) => { const d = new Date(ms); return Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()); };
  const days = Math.round((day(now) - day(t)) / 86_400_000);
  if (days < 1) return "aujourd'hui";
  if (days === 1) return "hier";
  if (days < 7) return `il y a ${days} j`;
  return new Date(t).toLocaleDateString("fr-FR", { day: "numeric", month: "short" });
}
