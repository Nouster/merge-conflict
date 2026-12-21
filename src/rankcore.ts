// #364 Classement : la logique pure (sans navigateur, testée par node --test) :
// part du classement (« Top 5 % »), écart avec le joueur à doubler, liste courte, adversaires de duel.

export type RankMetric = "score" | "time" | "mystery";

export interface RankLine {
  rank: number;
  pseudo: string;
  tag: string;
  value: number;
  isMe: boolean;
  total: number;
}

/** « Top 5 % » : arrondi vers le haut (12e sur 248 = 4,8 % → 5), jamais 0 ni plus de 100. */
export const topPercent = (rank: number, total: number): number => (total < 1 ? 100 : Math.min(100, Math.max(1, Math.ceil((rank / total) * 100))));

export interface Chase {
  /** Le joueur juste devant (rang plus petit), celui qu'il faut doubler. */
  rival: RankLine;
  /** Ce qui manque : points (score) ou millisecondes (temps, merge final). ≤ 0 : le classement des temps se joue d'abord sur les grilles jouées. */
  gap: number;
  /** Part de la barre remplie (0 à 1) : ma valeur sur celle du rival, côté temps l'inverse. */
  ratio: number;
}

/** Le joueur à doubler : le plus proche devant moi avec un meilleur rang ; null si je suis premier, absent ou sans voisin devant. */
export function chaseOf(rows: RankLine[], metric: RankMetric): Chase | null {
  const me = rows.find((r) => r.isMe);
  if (!me || me.rank <= 1) return null;
  const ahead = rows.filter((r) => r.rank < me.rank);
  const rival = ahead[ahead.length - 1];
  if (!rival) return null;
  const score = metric === "score";
  const gap = score ? rival.value - me.value : me.value - rival.value;
  const ratio = score ? me.value / Math.max(1, rival.value) : rival.value / Math.max(1, me.value);
  return { rival, gap, ratio: Math.min(1, Math.max(0, ratio)) };
}

/** Du dernier mot de l'écart en secondes entières (arrondi vers le haut : « plus que 3 s » reste vrai). */
export const gapSeconds = (ms: number) => Math.max(1, Math.ceil(ms / 1000));

/** La liste courte : une ligne de coupure `⋮` (null) quand deux lignes voisines ne se suivent pas. */
export function shortList(rows: RankLine[]): (RankLine | null)[] {
  const out: (RankLine | null)[] = [];
  rows.forEach((r, i) => {
    if (i > 0 && r.rank > rows[i - 1].rank + 1) out.push(null);
    out.push(r);
  });
  return out;
}

// ── Duels : adversaires ───────────────────────────────────────────────────────────────

export type DuelRes = "w" | "l" | "d";
export interface DuelLine {
  gridId: string;
  res: DuelRes;
  mine: number;
  theirs: number;
  at: string;
}
export interface Opponent {
  pseudo: string;
  tag: string;
  wins: number;
  losses: number;
  gap: number;
  /** Les 5 derniers résultats, du plus ancien au plus récent. */
  last: DuelRes[];
  duels: DuelLine[];
}

const isRes = (x: unknown): x is DuelRes => x === "w" || x === "l" || x === "d";
const num = (v: unknown): v is number => typeof v === "number" && Number.isFinite(v);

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
      return o && typeof o.grid_id === "string" && isRes(o.res) && num(o.mine) && num(o.theirs) ? [{ gridId: o.grid_id, res: o.res, mine: o.mine, theirs: o.theirs, at: typeof o.at === "string" ? o.at : "" }] : [];
    });
    out.push({ pseudo: r.pseudo, tag: r.tag, wins: r.wins, losses: r.losses, gap: num(r.gap) ? r.gap : 0, last: (Array.isArray(r.last) ? r.last : []).filter(isRes).slice(-5), duels });
  }
  return out;
}

/** Les plus serrés d'abord (écart de victoires le plus petit), à égalité le duel le plus récent. */
export function sortOpponents(list: Opponent[]): Opponent[] {
  const recent = (o: Opponent) => o.duels.reduce((m, d) => Math.max(m, Date.parse(d.at) || 0), 0);
  return [...list].sort((a, b) => Math.abs(a.wins - a.losses) - Math.abs(b.wins - b.losses) || recent(b) - recent(a));
}

/** « revanche ? » quand je suis derrière, « à doubler » à égalité, rien quand je mène. */
export const opponentHint = (o: Opponent): string => (o.wins < o.losses ? "revanche ?" : o.wins === o.losses ? "à doubler" : "");

/** « kira#42, 3 victoires, 2 défaites » : la phrase lue par un lecteur d'écran. */
export const opponentLabel = (o: Opponent): string => `${o.pseudo}#${o.tag}, ${o.wins} victoire${o.wins > 1 ? "s" : ""}, ${o.losses} défaite${o.losses > 1 ? "s" : ""}`;

/** « hier », « il y a 3 j », ou la date courte au-delà d'une semaine. */
export function relativeDay(iso: string, now = Date.now()): string {
  const t = Date.parse(iso);
  if (!Number.isFinite(t)) return "";
  const days = Math.floor((now - t) / 86_400_000);
  if (days < 1) return "aujourd'hui";
  if (days === 1) return "hier";
  if (days < 7) return `il y a ${days} j`;
  return new Date(t).toLocaleDateString("fr-FR", { day: "numeric", month: "short" });
}
