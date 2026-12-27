// #214 Test des notions : la logique, sans navigateur (testée par node --test). #475 Il se joue dans le pipeline de la page Notions (#562 en QCM).
// Une fiche est « testée » après une bonne réponse, et le reste. Une erreur ne coûte rien.
// #684 Toutes les 5 bonnes réponses : +1 ◆, révisions comprises. Les réponses et les ◆ dépensées sont comptées par appareil.

export interface Defi {
  affirmation: string;
  reponse: "vrai" | "faux";
  explication: string;
}

/** L'état d'une fiche : déjà tentée (`seen` non vide), testée, ou ratée en attente de la prochaine fin de grille. */
export interface CardState {
  seen: number[];
  tested?: boolean;
  /** Ratée : la fiche attend la prochaine fin de grille pour être retentée. */
  waiting?: boolean;
  /** Ancienne dernière réponse du vrai ou faux (#562 : plus écrite) ; gardée pour les sauvegardes existantes. */
  last?: { idx: number; choice: "vrai" | "faux"; ok: boolean };
  /** #562 Réussie pendant la barre bonus : la puce garde son ⚡. */
  flash?: boolean;
  /** #684 Testée avant les compteurs : elle compte pour une bonne réponse. Une fiche testée depuis est comptée par l'appareil qui a répondu. */
  old?: boolean;
  /** #404 Fiche `old` dont la ◆ est déjà dépensée : deux appareils qui réunissent leurs fiches ne la regagnent pas. */
  used?: boolean;
  /** #684 Dernière fois posée (ms epoch, 0 : avant #684). */
  at?: number;
  /** #684 Nombre de fois posée : la formulation change à chaque retour. */
  asks?: number;
}

/** #684 Ce qu'un appareil a compté depuis #684 : ces nombres ne font que monter. */
export interface DeviceCount {
  /** Bonnes réponses. */
  good: number;
  /** ◆ dépensées. */
  spent: number;
}

/** #684 Les compteurs de ◆, réunis entre appareils en prenant le plus grand nombre de chacun (jamais une addition). */
export interface DebugCounts {
  by: Record<string, DeviceCount>;
  /** ◆ offertes : la même ◆ dépensée sur deux appareils hors ligne ne retient pas les suivantes. */
  extra: number;
}

export interface DefisState {
  cards: Record<string, CardState>;
  /** #684 Identifiant de cet appareil dans les compteurs. Il vit et disparaît avec eux : remis à zéro, il change. */
  me: string;
  counts: DebugCounts;
  /** Fiches testées au total. */
  tested: number;
  /** #684 Bonnes réponses au total, tous appareils réunis (une ◆ toutes les 5). Déduit des fiches et des compteurs. */
  good: number;
  /** ◆ gagnées et pas encore utilisées. Déduit de même. */
  bonus: number;
  /** Ancienne bulle de la fiche (#475 : retirée) ; gardée pour les sauvegardes synchronisées. */
  hinted: boolean;
  /** Une première erreur a eu lieu ; gardé pour les sauvegardes synchronisées. */
  failNoted: boolean;
}

/** Bonnes réponses pour gagner une ◆. */
export const PER_TOKEN = 5;

export const emptyCounts = (): DebugCounts => ({ by: {}, extra: 0 });

export const emptyDefis = (): DefisState => ({ cards: {}, me: "", counts: emptyCounts(), tested: 0, good: 0, bonus: 0, hinted: false, failNoted: false });

export const cardKey = (theme: string, mot: string) => `${theme}/${mot}`;

/** #684 Bonnes réponses : une par fiche testée avant les compteurs, plus celles comptées depuis par chaque appareil. */
export const goodOf = (cards: Record<string, CardState>, counts: DebugCounts): number =>
  Object.values(cards).filter((c) => c.old).length + Object.values(counts.by).reduce((n, d) => n + d.good, 0);

/** ◆ gagnées moins ◆ dépensées ; négatif quand deux appareils hors ligne ont dépensé la même. */
const balance = (cards: Record<string, CardState>, counts: DebugCounts): number => {
  const used = Object.values(cards).filter((c) => c.used).length;
  const spent = Math.ceil(used / PER_TOKEN) + Object.values(counts.by).reduce((n, d) => n + d.spent, 0);
  return Math.floor(goodOf(cards, counts) / PER_TOKEN) + counts.extra - spent;
};

/** ◆ en réserve, jamais négatif. */
export const bonusOf = (cards: Record<string, CardState>, counts: DebugCounts): number => Math.max(0, balance(cards, counts));

/** Remet les totaux d'accord avec les fiches et les compteurs. */
const tally = (s: DefisState): DefisState => ({
  ...s,
  tested: Object.values(s.cards).filter((c) => c.tested).length,
  good: goodOf(s.cards, s.counts),
  bonus: bonusOf(s.cards, s.counts),
});

const count = (s: DefisState, good: number, spent: number): DebugCounts => {
  const mine = s.counts.by[s.me] ?? { good: 0, spent: 0 };
  return { ...s.counts, by: { ...s.counts.by, [s.me]: { good: mine.good + good, spent: mine.spent + spent } } };
};

/**
 * #684 Reprend des fiches d'avant les compteurs : chaque fiche testée devient une bonne réponse figée (`old`).
 * Deux appareils qui reprennent chacun les mêmes fiches ne les comptent donc qu'une fois.
 */
export const freezeCards = (cards: Record<string, CardState>): Record<string, CardState> =>
  Object.fromEntries(Object.entries(cards).map(([k, c]) => [k, c.tested ? { ...c, old: true } : c]));

/**
 * #684 Réserve d'avant les compteurs : marque comme dépensées 5 fiches par ◆ déjà utilisée, pour qu'il n'en reste que `bonus`
 * (dans l'ordre des clés : même choix sur tous les appareils). Une réserve plus grande que ce que disent les fiches est gardée.
 */
function adoptBonus(cards: Record<string, CardState>, bonus: number): Pick<DefisState, "cards" | "counts"> {
  const have = bonusOf(cards, emptyCounts());
  if (have <= bonus) return { cards, counts: { by: {}, extra: bonus - have } };
  const old = Object.keys(cards).filter((k) => cards[k].old).sort();
  const spent = PER_TOKEN * (Math.floor(old.length / PER_TOKEN) - bonus);
  const mark = old.filter((k) => !cards[k].used).slice(0, spent - old.filter((k) => cards[k].used).length);
  return { cards: { ...cards, ...Object.fromEntries(mark.map((k) => [k, { ...cards[k], used: true }])) }, counts: emptyCounts() };
}

const nat = (x: unknown): number => (Number.isSafeInteger(x) && (x as number) > 0 ? (x as number) : 0);

/** Relit les fiches, en ignorant ce qui est mal formé. */
export function parseCards(raw: unknown): Record<string, CardState> {
  const out: Record<string, CardState> = {};
  if (!raw || typeof raw !== "object") return out;
  for (const [k, c] of Object.entries(raw as Record<string, CardState>)) {
    if (!c || typeof c !== "object") continue;
    const seen = Array.isArray(c.seen) ? c.seen.filter((i) => i === 0 || i === 1) : [];
    // une fiche déjà tentée avant #684 compte comme posée une fois
    const asks = nat(c.asks) || (c.tested || c.waiting || seen.length ? 1 : 0);
    out[k] = {
      seen,
      ...(c.tested ? { tested: true } : {}),
      ...(c.waiting && !c.tested ? { waiting: true } : {}),
      ...(c.last ? { last: c.last } : {}),
      ...(c.flash && c.tested ? { flash: true } : {}),
      ...(c.old && c.tested ? { old: true } : {}),
      ...(c.used && c.tested ? { used: true } : {}),
      ...(asks ? { at: nat(c.at), asks } : {}),
    };
  }
  return out;
}

export function parseCounts(raw: unknown): DebugCounts {
  const r = (raw && typeof raw === "object" ? raw : {}) as Partial<DebugCounts>;
  const by = Object.entries(r.by && typeof r.by === "object" ? r.by : {}).map(([id, d]) => [id, { good: nat(d?.good), spent: nat(d?.spent) }] as const);
  return { by: Object.fromEntries(by.filter(([, d]) => d.good || d.spent)), extra: nat(r.extra) };
}

/** Lit l'état enregistré, en ignorant ce qui est mal formé. Sans compteurs (avant #684), il est repris avec sa réserve et sa jauge. */
export function parseDefis(raw: unknown): DefisState {
  const s = emptyDefis();
  if (!raw || typeof raw !== "object") return s;
  const r = raw as Partial<DefisState>;
  const cards = parseCards(r.cards);
  return tally({
    ...s,
    ...(r.counts ? { cards, counts: parseCounts(r.counts) } : adoptBonus(freezeCards(cards), nat(r.bonus))),
    me: typeof r.me === "string" ? r.me : "",
    hinted: r.hinted === true,
    failNoted: r.failNoted === true,
  });
}

export type CardStatus = "todo" | "tested" | "waiting";

export const statusOf = (s: DefisState, key: string): CardStatus => {
  const c = s.cards[key];
  return c?.tested ? "tested" : c?.waiting ? "waiting" : "todo";
};

/** #684 Jamais posée : c'est ce que montre le point doré. */
export const isNew = (s: DefisState, key: string) => !s.cards[key]?.asks;

export interface AnswerResult {
  state: DefisState;
  /** Une ◆ vient d'être gagnée (5e, 10e… bonne réponse). */
  token: boolean;
}

/**
 * Répondre à la question d'une fiche, nouvelle ou en révision. `flash` : réponse juste pendant la barre bonus.
 * Une révision ratée reste testée. `now` : la fiche repart au fond de la file.
 */
export function answer(s: DefisState, key: string, ok: boolean, flash = false, now = Date.now()): AnswerResult {
  const was = s.cards[key];
  // l'heure peut reculer (appareil mal réglé) : la dernière posée passe toujours après toutes les autres
  const at = Math.max(now, 1 + Math.max(0, ...Object.values(s.cards).map((c) => c.at ?? 0)));
  const mark = { seen: [0], at, asks: (was?.asks ?? 0) + 1 };
  const { waiting: _, ...kept } = was ?? { seen: [] };
  const card: CardState = ok || was?.tested ? { ...kept, tested: true, ...(ok && flash ? { flash: true } : {}), ...mark } : { waiting: true, ...mark };
  const cards = { ...s.cards, [key]: card };
  const failNoted = s.failNoted || !ok;
  if (!ok) return { state: tally({ ...s, cards, failNoted }), token: false };
  // une même ◆ dépensée sur deux appareils : l'écart est effacé, la prochaine ◆ gagnée compte vraiment
  const counts = { ...count(s, 1, 0), extra: s.counts.extra + Math.max(0, -balance(s.cards, s.counts)) };
  const state = tally({ ...s, cards, counts, failNoted });
  return { state, token: state.good % PER_TOKEN === 0 };
}

/** Fin de grille : une fiche ratée ne montre plus ↻. Elle garde son rang dans la file et sa formulation. */
export function release(s: DefisState): DefisState {
  const free = ({ waiting: _w, last: _l, ...c }: CardState): CardState => c;
  return { ...s, cards: Object.fromEntries(Object.entries(s.cards).map(([k, c]) => [k, c.waiting ? free(c) : c])) };
}

/**
 * Prend les ◆ gagnées (au début d'une grille) : elles s'ajoutent à ses debugs. #497 Seulement les `room` qui tiennent en main :
 * les autres restent en réserve pour la grille suivante (sans limite par défaut).
 */
export function takeBonus(s: DefisState, room = Infinity): { state: DefisState; bonus: number } {
  const bonus = Math.max(0, Math.min(s.bonus, Math.floor(room)));
  if (!bonus) return { state: s, bonus: 0 };
  return { state: tally({ ...s, counts: count(s, 0, bonus) }), bonus };
}
