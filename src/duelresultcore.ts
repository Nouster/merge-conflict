// #384 Résultat de défi pour celui ou celle qui l'a envoyé : la logique pure (sans navigateur, testée par node --test) :
// résultats pas encore vus, bilan au moment du duel, marques du graph, rythme de la course rejouée.
import type { DuelDetail, DuelLine, DuelRes, Opponent } from "./rankcore";

export const GLYPH: Record<DuelRes, string> = { w: "✓", l: "✗", d: "=" };

/** La marque laissée à côté d'une grille du graph : son dernier défi ouvert. */
export interface DuelMark {
  res: DuelRes;
  who: string;
  /** Date du duel : un résultat plus ancien ouvert après ne la remplace pas. */
  at: string;
}
/** Ce que l'appareil garde : les duels déjà vus et les marques, par grille. */
export interface DuelNews {
  seen: string[];
  marks: Record<string, DuelMark>;
}

export function parseDuelNews(raw: unknown): DuelNews | null {
  if (typeof raw !== "object" || raw === null) return null;
  const r = raw as { seen?: unknown; marks?: unknown };
  if (!Array.isArray(r.seen)) return null;
  const marks = Object.entries(typeof r.marks === "object" && r.marks !== null ? r.marks : {}).filter((e): e is [string, DuelMark] => {
    const m = e[1] as Partial<DuelMark> | null;
    return Boolean(m) && (m!.res === "w" || m!.res === "l" || m!.res === "d") && typeof m!.who === "string" && typeof m!.at === "string";
  });
  return { seen: r.seen.filter((x): x is string => typeof x === "string"), marks: Object.fromEntries(marks) };
}

/** Mise en ligne des résultats de défi (#384). */
export const RELEASED_AT = "2026-12-22T08:25:00Z";

/**
 * Premier passage : les duels finis avant la mise en ligne comptent comme vus. #390 Les suivants non : un joueur qui met
 * le jeu à jour plus tard ne doit pas perdre les résultats arrivés entre-temps.
 */
export const firstNews = (list: Opponent[]): DuelNews => ({ seen: list.flatMap((o) => o.duels.flatMap((d) => (d.id && !(Date.parse(d.at) >= Date.parse(RELEASED_AT)) ? d.id : []))), marks: {} });

/** Un résultat scellé, avec le bilan contre cet adversaire à l'instant du duel. */
export interface SealedResult {
  id: string;
  pseudo: string;
  tag: string;
  duel: DuelLine & { detail: DuelDetail };
  wins: number;
  losses: number;
  /** Les 5 derniers résultats, celui-ci compris, du plus ancien au plus récent. */
  last: DuelRes[];
}

/**
 * Les défis que j'ai envoyés, finis et pas encore vus, du plus ancien au plus récent.
 * Le bilan s'arrête au duel montré : il ne dévoile pas un résultat plus récent encore scellé.
 */
export function unseenResults(list: Opponent[], seen: readonly string[]): SealedResult[] {
  const known = new Set(seen);
  const time = (d: DuelLine) => Date.parse(d.at) || 0;
  return list
    .flatMap((o) => {
      const duels = [...o.duels].sort((a, b) => time(b) - time(a));
      return duels.flatMap((d, i): SealedResult[] => {
        if (!d.id || !d.detail?.created || known.has(d.id)) return [];
        const later = (r: DuelRes) => duels.slice(0, i).filter((x) => x.res === r).length;
        return [{ id: d.id, pseudo: o.pseudo, tag: o.tag, duel: { ...d, detail: d.detail }, wins: o.wins - later("w"), losses: o.losses - later("l"), last: duels.slice(i, i + 5).map((x) => x.res).reverse() }];
      });
    })
    .sort((a, b) => time(a.duel) - time(b.duel));
}

/** Le résultat est ouvert : vu, et sa marque se pose sur la grille (sauf si un duel plus récent y est déjà). */
export function openResult(news: DuelNews, r: SealedResult): DuelNews {
  const { gridId, res, at } = r.duel;
  const old = news.marks[gridId];
  const keep = old && (Date.parse(old.at) || 0) > (Date.parse(at) || 0);
  return { seen: [...new Set([...news.seen, r.id])], marks: keep ? news.marks : { ...news.marks, [gridId]: { res, who: r.pseudo, at } } };
}

/** « Défi contre kira : victoire » */
export const markLabel = (m: DuelMark) => `Défi contre ${m.who} : ${{ w: "victoire", l: "défaite", d: "égalité" }[m.res]}`;

/** « kira#4242 » seul, sinon « kira et lin », « kira, lin et bob », « kira, lin et 2 autres ». */
export function senders(list: SealedResult[]): string {
  const handles = [...new Set(list.map((r) => `${r.pseudo}#${r.tag}`))];
  if (handles.length === 1) return handles[0];
  const names = handles.map((x) => x.replace(/#[^#]*$/, ""));
  const head = names.length > 3 ? [...names.slice(0, 2), `${names.length - 2} autres`] : names;
  return `${head.slice(0, -1).join(", ")} et ${head.at(-1)}`;
}

export interface RaceLane {
  /** Instant (ms de rejeu) où chaque point s'allume. */
  dots: number[];
  gem: number | null;
}
/** Les deux runs ramenés à la même échelle : le plus long finit à `length`. null : rien à rejouer. */
export function raceTimeline(d: DuelDetail, length: number): { mine: RaceLane; theirs: RaceLane } | null {
  if (!d.mineWordsMs.length || !d.theirsWordsMs.length) return null;
  const max = Math.max(1, ...d.mineWordsMs, ...d.theirsWordsMs, d.mineMysteryMs ?? 0, d.theirsMysteryMs ?? 0);
  const at = (ms: number) => Math.round((ms / max) * length);
  const lane = (words: number[], gem: number | null): RaceLane => ({ dots: words.map(at), gem: gem === null ? null : at(gem) });
  return { mine: lane(d.mineWordsMs, d.mineMysteryMs), theirs: lane(d.theirsWordsMs, d.theirsMysteryMs) };
}
