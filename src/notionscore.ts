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

/** Combien de notions testées remplissent la jauge jusqu'à la ◆ (0 : pas de ◆ pendant ce push). */
export const winsToToken = (before: number, wins: number) => (before + wins >= PER_TOKEN ? PER_TOKEN - before : 0);

/** L'état d'une puce : une bonne réponse pas encore poussée garde sa puce éteinte, une erreur aussi. */
export const chipStatus = (s: DefisState, key: string, unpushed: ReadonlySet<string>): CardStatus => (unpushed.has(key) ? "todo" : statusOf(s, key));

/** Ordre des puces d'un niveau : celles du pipeline, puis celles à tester, puis les testées. */
export function orderChips(keys: readonly string[], front: readonly string[], tested: (key: string) => boolean): string[] {
  const rank = (k: string) => (front.includes(k) ? front.indexOf(k) : tested(k) ? front.length + 1 : front.length);
  return [...keys].sort((a, b) => rank(a) - rank(b));
}

/** Où un nom long peut passer à la ligne : avant une majuscule en camelCase, après un `.`, `_` ou `/`. Jamais ailleurs. */
export const breakable = (title: string) => title.replace(/[^ ]{9,}/g, (w) => w.replace(/(\p{Ll})(\p{Lu})/gu, "$1\u200b$2").replace(/([._/])(?=\p{L})/gu, "$1\u200b"));

/** Part de la marche vers le prochain grade déjà faite, en % (de 0 à 100). */
export const gradeFill = (count: number, from: number, to: number) => Math.max(0, Math.min(100, Math.round(((count - from) / Math.max(1, to - from)) * 100)));

/** Éclats de ◆ envoyés par chaque notion testée : une longue rafale même avec une seule bonne réponse. */
export const shardsPer = (wins: number) => (wins === 1 ? 10 : wins === 2 ? 8 : 6);

/** Gamme pentatonique de do (MIDI) : chaque point de la jauge commence un cran plus haut que le précédent. */
const CLIMB = [72, 74, 76, 79, 81, 84, 86, 88, 91, 93];
/** Note de l'éclat `k` (sur `n`) qui se pose sur le point `dot`. */
export const shardNote = (dot: number, k: number, n: number) => CLIMB[dot + Math.round((k * 5) / (n - 1))];
