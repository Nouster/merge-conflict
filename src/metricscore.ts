// #805 Mesures anonymes : ce qui se compte, calculé sur l'appareil (sans DOM, testé par metricscore.test.mjs).
import { pipeMarks } from "./pipecore.ts";

export type How = "solo" | "help" | "revealed";
/** Un mot dans un envoi : trouvé (`r`), commits faux (`e`), encore vide à 75 % (`o`). */
export interface WordCount {
  i: number;
  r?: How;
  e?: number;
  o?: 1;
}
export interface Batch {
  s: number[];
  w: WordCount[];
}
/** La première partie d'une grille : étapes et mots déjà comptés, et ce qui n'est pas encore parti. */
export interface Entry {
  v: number;
  s: number[];
  d: number[];
  q: Batch;
}
/** 0 : rien (ou plus rien) à compter sur cette grille. */
export type Tracked = Entry | 0;

export const MAX_ERRORS = 50;

export const newEntry = (v: number): Entry => ({ v, s: [0], d: [], q: { s: [0], w: [] } });

const word = (e: Entry, i: number): WordCount => {
  let w = e.q.w.find((x) => x.i === i);
  if (!w) e.q.w.push((w = { i }));
  return w;
};
const step = (e: Entry, s: number) => {
  if (e.s.includes(s)) return false;
  e.s.push(s);
  e.q.s.push(s);
  return true;
};

export function addError(e: Entry, i: number) {
  if (e.d.includes(i)) return;
  const w = word(e, i);
  w.e = Math.min(MAX_ERRORS, (w.e ?? 0) + 1);
}

/** Un mot trouvé ; `open` : ceux qui ne le sont pas encore. Vrai si un quart vient d'être atteint (moment d'envoyer). */
export function addSolved(e: Entry, i: number, how: How, total: number, open: number[]): boolean {
  if (!e.d.includes(i)) {
    e.d.push(i);
    word(e, i).r = how;
  }
  const found = total - open.length;
  let reached = false;
  pipeMarks(total).slice(0, 3).forEach((at, k) => {
    if (found < at || !step(e, 25 * (k + 1))) return;
    reached = true;
    if (k === 2) for (const j of open) word(e, j).o = 1;
  });
  return reached;
}

export const addFinished = (e: Entry) => void step(e, 100);

/** Ce qui doit partir (null : rien), et ce qui reste à garder : 0 une fois la grille finie. */
export function take(e: Entry): { batch: Batch | null; rest: Tracked } {
  const batch = e.q.s.length || e.q.w.length ? e.q : null;
  return { batch, rest: e.s.includes(100) ? 0 : { ...e, q: { s: [], w: [] } } };
}

// ───────────── élan : une grille finie, puis une autre lancée dans les 10 minutes

export const WINDOW_MS = 10 * 60_000;
export interface Finished {
  grid: string;
  level: number;
  at: number;
}

/** Au lancement d'une grille : `count` dit quel niveau compter, `keep` si le repère reste (même grille rejouée). */
export function onLaunch(last: Finished | null, grid: string, now: number): { count: number | null; keep: boolean } {
  if (!last || now - last.at > WINDOW_MS || now < last.at) return { count: null, keep: false };
  return last.grid === grid ? { count: null, keep: true } : { count: last.level, keep: false };
}

// ───────────── erreurs techniques : nom et position dans le script, jamais le message

export const errorName = (error: unknown) => {
  const name = error instanceof Error ? error.name : "NonError";
  return /^[A-Za-z]{1,40}$/.test(name) ? name : "UnknownError";
};

/** « fichier.js:ligne:colonne » de la première ligne de la pile servie par `origin`, sinon "". */
export function scriptPosition(text: string, origin: string): string {
  for (const part of text.split("\n")) {
    const at = part.indexOf(`${origin}/`);
    if (at < 0) continue;
    const m = /\/([A-Za-z0-9_.-]{1,80}\.(?:js|ts))(?:\?[^:]*)?:(\d{1,7}):(\d{1,7})/.exec(part.slice(at));
    if (m) return `${m[1]}:${m[2]}:${m[3]}`;
  }
  return "";
}
