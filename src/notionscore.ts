// #475 Page Notions : la logique du pipeline et de la collection, sans navigateur (testée par node --test).
import { PER_TOKEN, canAnswer, statusOf, type CardStatus, type DefisState } from "./defiscore.ts";

/** Questions d'un pipeline. */
export const PIPE_SIZE = 5;
const MAX_NEW = 3;
const MAX_RETRY = 2;

/** Une notion trouvée qui a un vrai ou faux. */
export interface Candidate {
  key: string;
  /** Sa fiche a déjà été ouverte. */
  read: boolean;
}

/**
 * Les notions du prochain pipeline : 3 jamais ouvertes au plus, puis 2 ratées à retenter au plus,
 * complétées par les fiches ouvertes jamais testées, puis par ce qui reste. Jamais une notion testée ou en attente.
 */
export function pickPipeline(found: readonly Candidate[], s: DefisState): string[] {
  const open = found.filter((c) => canAnswer(s, c.key));
  const failed = (c: Candidate) => (s.cards[c.key]?.seen.length ?? 0) > 0;
  const retry = open.filter(failed);
  const fresh = open.filter((c) => !failed(c) && !c.read);
  const opened = open.filter((c) => !failed(c) && c.read);
  return [...fresh.slice(0, MAX_NEW), ...retry.slice(0, MAX_RETRY), ...opened, ...fresh.slice(MAX_NEW), ...retry.slice(MAX_RETRY)].slice(0, PIPE_SIZE).map((c) => c.key);
}

/** Points allumés de la jauge ◆ (0 à 4). `pending` : notions testées dont le git push n'a pas encore été joué. */
export const gaugeDots = (tested: number, pending = 0) => Math.max(0, tested - pending) % PER_TOKEN;

/** Le point que remplit chaque étincelle du push ; `token` : c'est le cinquième, la ◆ tombe et la jauge repart de zéro. */
export const sparkPlan = (before: number, wins: number) =>
  Array.from({ length: wins }, (_, n) => {
    const dot = (before + n) % PER_TOKEN;
    return { dot, token: dot === PER_TOKEN - 1 };
  });

/** L'état d'une puce : une bonne réponse pas encore poussée garde sa puce éteinte, une erreur aussi. */
export const chipStatus = (s: DefisState, key: string, unpushed: ReadonlySet<string>): CardStatus => (unpushed.has(key) ? "todo" : statusOf(s, key));

/** Ordre des puces d'un niveau : celles du pipeline, puis celles à tester, puis les testées. */
export function orderChips(keys: readonly string[], front: readonly string[], tested: (key: string) => boolean): string[] {
  const rank = (k: string) => (front.includes(k) ? front.indexOf(k) : tested(k) ? front.length + 1 : front.length);
  return [...keys].sort((a, b) => rank(a) - rank(b));
}

/** Où un nom long peut passer à la ligne : avant une majuscule en camelCase, après un `.`, `_` ou `/`. Jamais ailleurs. */
export const breakable = (title: string) => title.replace(/[^ ]{9,}/g, (w) => w.replace(/(\p{Ll})(\p{Lu})/gu, "$1\u200b$2").replace(/([._/])(?=\p{L})/gu, "$1\u200b"));

/** « encore 8 » : ce qu'il reste avant le prochain grade, et la part de la marche déjà faite. */
export function gradeStep(count: number, from: number, to: number) {
  const span = Math.max(1, to - from), left = Math.max(0, to - count);
  const dots = left <= 8 ? Math.min(8, span) : 0;
  return { left, dots, on: Math.max(0, dots - left), pct: Math.max(0, Math.min(100, Math.round(((span - left) / span) * 100))) };
}
