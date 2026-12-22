// #214 Vrai ou faux des fiches : la logique, sans navigateur (testée par node --test).
// Une fiche est « testée » après une bonne réponse. Une erreur ne coûte rien : la fiche revient
// à la prochaine fin de grille, avec l'autre affirmation. Toutes les 5 fiches testées : +1 ◆.

export interface Defi {
  affirmation: string;
  reponse: "vrai" | "faux";
  explication: string;
  phrase: string;
}

/** L'état d'une fiche : affirmations déjà posées (indices), testée, ou ratée en attente de la prochaine fin de grille. */
export interface CardState {
  seen: number[];
  tested?: boolean;
  /** Ratée : la fiche attend la prochaine fin de grille pour être retentée. */
  waiting?: boolean;
  /** La dernière réponse donnée (pour réafficher le résultat). */
  last?: { idx: number; choice: "vrai" | "faux"; ok: boolean };
  /** #404 Fiche testée dont la ◆ est déjà dépensée : deux appareils qui réunissent leurs fiches ne la regagnent pas. */
  used?: boolean;
}

export interface DefisState {
  cards: Record<string, CardState>;
  /** Fiches testées au total (une ◆ toutes les 5). */
  tested: number;
  /** ◆ gagnées et pas encore utilisées. */
  bonus: number;
  /** La bulle de découverte a été montrée. */
  hinted: boolean;
  /** La note « Pas de pénalité… » a été montrée (première erreur). */
  failNoted: boolean;
}

/** Fiches testées pour gagner une ◆. */
export const PER_TOKEN = 5;

export const emptyDefis = (): DefisState => ({ cards: {}, tested: 0, bonus: 0, hinted: false, failNoted: false });

export const cardKey = (theme: string, mot: string) => `${theme}/${mot}`;

/** #404 ◆ restantes d'après les fiches : une toutes les 5 testées, moins celles dépensées (5 fiches marquées chacune). */
export function bonusOf(cards: Record<string, CardState>): number {
  const tested = Object.values(cards).filter((c) => c.tested);
  const used = tested.filter((c) => c.used).length;
  return Math.max(0, Math.floor(tested.length / PER_TOKEN) - Math.ceil(used / PER_TOKEN));
}

/** #404 Marque comme dépensées 5 fiches testées par ◆ utilisée, pour qu'il n'en reste que `bonus` (dans l'ordre des clés : même choix partout). */
export function spendCards(cards: Record<string, CardState>, bonus: number): Record<string, CardState> {
  if (bonusOf(cards) <= bonus) return cards; // déjà comptées
  const tested = Object.keys(cards).filter((k) => cards[k].tested).sort();
  const spent = PER_TOKEN * Math.max(0, Math.floor(tested.length / PER_TOKEN) - bonus);
  const missing = Math.max(0, spent - tested.filter((k) => cards[k].used).length);
  const mark = tested.filter((k) => !cards[k].used).slice(0, missing);
  return mark.length ? { ...cards, ...Object.fromEntries(mark.map((k) => [k, { ...cards[k], used: true }])) } : cards;
}

/** Lit l'état enregistré, en ignorant ce qui est mal formé. */
export function parseDefis(raw: unknown): DefisState {
  const s = emptyDefis();
  if (!raw || typeof raw !== "object") return s;
  const r = raw as Partial<DefisState>;
  if (r.cards && typeof r.cards === "object")
    for (const [k, c] of Object.entries(r.cards)) {
      if (!c || typeof c !== "object") continue;
      const seen = Array.isArray(c.seen) ? c.seen.filter((i) => i === 0 || i === 1) : [];
      s.cards[k] = { seen, ...(c.tested ? { tested: true } : {}), ...(c.waiting && !c.tested ? { waiting: true } : {}), ...(c.last ? { last: c.last } : {}), ...(c.used && c.tested ? { used: true } : {}) };
    }
  s.tested = Object.values(s.cards).filter((c) => c.tested).length;
  s.bonus = Number.isInteger(r.bonus) && r.bonus! > 0 ? r.bonus! : 0;
  s.hinted = r.hinted === true;
  s.failNoted = r.failNoted === true;
  s.cards = spendCards(s.cards, s.bonus); // ◆ dépensées avant #404 : aucune fiche ne portait encore la marque
  return s;
}

export type CardStatus = "todo" | "tested" | "waiting";

export const statusOf = (s: DefisState, key: string): CardStatus => {
  const c = s.cards[key];
  return c?.tested ? "tested" : c?.waiting ? "waiting" : "todo";
};

/**
 * L'affirmation à poser : la première fois la n° `first` (0 ou 1, tirée au hasard par l'appelant),
 * au retour après une erreur celle qui n'a pas encore été vue. Une fiche testée ou en attente
 * montre celle de sa dernière réponse.
 */
export function statementIndex(s: DefisState, key: string, first = 0): number {
  const c = s.cards[key];
  if (!c || c.seen.length === 0) return first;
  if (c.tested || c.waiting) return c.last?.idx ?? c.seen[c.seen.length - 1];
  const unseen = [0, 1].find((i) => !c.seen.includes(i));
  return unseen ?? 1 - c.seen[c.seen.length - 1];
}

/** On peut répondre : ni testée, ni en attente de la prochaine fin de grille. */
export const canAnswer = (s: DefisState, key: string) => statusOf(s, key) === "todo";

export interface AnswerResult {
  state: DefisState;
  ok: boolean;
  /** Une ◆ vient d'être gagnée (5e, 10e… fiche testée). */
  token: boolean;
  /** Première erreur de toutes : montrer la note « Pas de pénalité ». */
  firstFail: boolean;
}

/** Répondre à l'affirmation `idx` d'une fiche. Sans effet si on ne peut pas répondre. */
export function answer(s: DefisState, key: string, idx: number, choice: "vrai" | "faux", defis: readonly Defi[]): AnswerResult {
  if (!canAnswer(s, key) || !defis[idx]) return { state: s, ok: false, token: false, firstFail: false };
  const ok = defis[idx].reponse === choice;
  const before = s.cards[key] ?? { seen: [] };
  const seen = before.seen.includes(idx) ? before.seen : [...before.seen, idx];
  const card: CardState = ok ? { seen, tested: true, last: { idx, choice, ok } } : { seen, waiting: true, last: { idx, choice, ok } };
  const tested = s.tested + (ok ? 1 : 0);
  const token = ok && tested % PER_TOKEN === 0;
  const firstFail = !ok && !s.failNoted;
  return {
    state: { ...s, cards: { ...s.cards, [key]: card }, tested, bonus: s.bonus + (token ? 1 : 0), failNoted: s.failNoted || !ok },
    ok,
    token,
    firstFail,
  };
}

/** Fin de grille : les fiches ratées peuvent être retentées (avec l'autre affirmation). */
export function release(s: DefisState): DefisState {
  const cards: Record<string, CardState> = {};
  for (const [k, c] of Object.entries(s.cards)) cards[k] = c.waiting ? { seen: c.seen } : c;
  return { ...s, cards };
}

/** Prend les ◆ gagnées (au début d'une grille) : elles s'ajoutent à ses jetons. */
export const takeBonus = (s: DefisState): { state: DefisState; bonus: number } => ({ state: { ...s, cards: spendCards(s.cards, 0), bonus: 0 }, bonus: s.bonus });

/** Où en est la jauge : fiches testées depuis la dernière ◆ (1 à 5 juste après une bonne réponse). */
export const gauge = (tested: number) => (tested > 0 && tested % PER_TOKEN === 0 ? PER_TOKEN : tested % PER_TOKEN);

/** Résumé des fiches d'une grille pour l'écran de fin. */
export function gridSummary(s: DefisState, keys: readonly string[]) {
  const todo = keys.filter((k) => statusOf(s, k) === "todo");
  const waiting = keys.filter((k) => statusOf(s, k) === "waiting");
  const tested = keys.filter((k) => statusOf(s, k) === "tested");
  return { todo, waiting, tested, total: keys.length };
}

/** Texte de l'appel à l'action de fin de grille. */
export function ctaText(sum: ReturnType<typeof gridSummary>): string | null {
  const n = sum.todo.length, w = sum.waiting.length;
  if (n) return `◆ ${n} ${n > 1 ? "fiches" : "fiche"} à tester`;
  if (w) return `${w} ${w > 1 ? "fiches" : "fiche"} à retenter à ta prochaine fin de grille`;
  return sum.total ? "toutes les fiches de la grille sont testées ✓" : null;
}

/** La fiche suivante à enchaîner depuis la fin de grille : la prochaine à tester après `current`. */
export function nextCard(s: DefisState, keys: readonly string[], current: string): string | null {
  const i = keys.indexOf(current);
  for (let k = 1; k <= keys.length; k++) {
    const key = keys[(i + k) % keys.length];
    if (key !== current && statusOf(s, key) === "todo") return key;
  }
  return null;
}
