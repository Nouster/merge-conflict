// #475 Page Notions : la logique du pipeline et de la collection, sans navigateur (testée par node --test).
import { PER_TOKEN, isNew, statusOf, type CardStatus, type DefisState } from "./defiscore.ts";

/** Questions d'un pipeline. */
export const PIPE_SIZE = 5;

/** Une notion trouvée qu'on peut tester (elle a une définition dans les grilles). */
export interface Candidate {
  key: string;
  /** Sa fiche a déjà été ouverte. */
  read: boolean;
}

/**
 * #684 Les notions du prochain pipeline, prises dans une seule file : les jamais posées (celles jamais ouvertes d'abord),
 * puis les autres, de la plus anciennement posée à la plus récente. Juste ou ratée, une notion posée repart au fond.
 */
export function pickPipeline(found: readonly Candidate[], s: DefisState): string[] {
  const at = (c: Candidate) => s.cards[c.key]?.at ?? 0;
  const fresh = found.filter((c) => isNew(s, c.key));
  const asked = found.filter((c) => !isNew(s, c.key)).sort((a, b) => at(a) - at(b));
  return [...fresh.filter((c) => !c.read), ...fresh.filter((c) => c.read), ...asked].slice(0, PIPE_SIZE).map((c) => c.key);
}

/** #684 La formulation d'une question : `defs` (une ou deux) à tour de rôle, une notion qui n'en a qu'une la garde. */
export const wordingAt = (defs: readonly string[], asks: number): string => defs[asks % defs.length];

/** #562 Durée de la barre bonus (ms). */
export const BONUS_MS = 10_000;

export interface QuizCard {
  mot: string;
  niveau: number;
}

const shuffled = <T>(list: readonly T[], rand: () => number) => {
  const a = [...list];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
};

/**
 * #562 Les 4 réponses d'une question, mélangées : la bonne, puis 3 autres prises dans ses « voir aussi » de la branche,
 * complétées par des notions du même niveau (puis, s'il en manque, par n'importe laquelle de la branche).
 * `cards` : les notions de la branche qui ont une définition.
 */
export function quizChoices(me: QuizCard & { voirAussi: readonly string[] }, cards: readonly QuizCard[], rand: () => number = Math.random): string[] {
  const known = new Set(cards.map((c) => c.mot));
  const pool = [
    ...shuffled(me.voirAussi.filter((m) => known.has(m)), rand),
    ...shuffled(cards.filter((c) => c.niveau === me.niveau).map((c) => c.mot), rand),
    ...shuffled(cards.map((c) => c.mot), rand),
  ];
  const wrong = [...new Set(pool.filter((m) => m !== me.mot))].slice(0, 3);
  return shuffled([me.mot, ...wrong], rand);
}

/** Points allumés de la jauge ◆ (0 à 4). `pending` : bonnes réponses dont le git push n'a pas encore été joué. */
export const gaugeDots = (good: number, pending = 0) => Math.max(0, good - pending) % PER_TOKEN;

/** Combien de bonnes réponses remplissent la jauge jusqu'à la ◆ (0 : pas de ◆ pendant ce push). */
export const winsToToken = (before: number, wins: number) => (before + wins >= PER_TOKEN ? PER_TOKEN - before : 0);

/** L'état d'une puce : une première réponse pas encore poussée la laisse éteinte. Une puce déjà allumée le reste. */
export const chipStatus = (s: DefisState, key: string, unpushed: ReadonlySet<string>): CardStatus => (unpushed.has(key) ? "todo" : statusOf(s, key));

/** Ordre des puces d'un niveau : celles du pipeline, puis celles à tester, puis les testées. */
export function orderChips(keys: readonly string[], front: readonly string[], tested: (key: string) => boolean): string[] {
  const rank = (k: string) => (front.includes(k) ? front.indexOf(k) : tested(k) ? front.length + 1 : front.length);
  return [...keys].sort((a, b) => rank(a) - rank(b));
}

/** Où un nom long peut passer à la ligne : avant une majuscule en camelCase, après un `.`, `_` ou `/`. Jamais ailleurs. */
export const breakable = (title: string) => title.replace(/[^ ]{9,}/g, (w) => w.replace(/(\p{Ll})(\p{Lu})/gu, "$1\u200b$2").replace(/([._/])(?=\p{L})/gu, "$1\u200b"));

/** Éclats de ◆ envoyés par chaque notion testée : une longue rafale même avec une seule bonne réponse. */
export const shardsPer = (wins: number) => (wins === 1 ? 10 : wins === 2 ? 8 : 6);

/** Gamme pentatonique de do (MIDI) : chaque point de la jauge commence un cran plus haut que le précédent. */
const CLIMB = [72, 74, 76, 79, 81, 84, 86, 88, 91, 93];
/** Note de l'éclat `k` (sur `n`) qui se pose sur le point `dot`. */
export const shardNote = (dot: number, k: number, n: number) => CLIMB[dot + Math.round((k * 5) / (n - 1))];
