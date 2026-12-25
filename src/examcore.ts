// #550 Examens de promotion : règles, ordre, nouvel essai, fusion entre appareils et fabrication des grilles.
// Logique pure, sans navigateur (testée par scripts/lib/exam.test.mjs).
import { LAST } from "./careercore.ts";
import { buildCrossword, rng, shuffle, type HotfixWord } from "./hotfixcore.ts";

/** Ce qui change dans la partie ; "" : commit mot par mot, avec les lettres fausses en rouge. */
export type ExamKind = "" | "blind" | "all" | "half" | "flow" | "arch" | "bug";

export interface ExamRule {
  name: string;
  icon: "check" | "code-review" | "eye-closed" | "stopwatch" | "git-commit" | "code" | "unlink" | "shield-check" | "flame" | "workflow" | "pencil" | "bell" | "rocket";
  words: number;
  /** L'examen est refusé à cette erreur. */
  errors: number;
  kind: ExamKind;
  /** Secondes par mot (0 : sans chrono). « Flux tendu » les rend à chaque mot trouvé, les autres les additionnent. */
  perWord: number;
  /** Des extraits de code seulement, jamais une phrase. */
  code?: boolean;
  /** La consigne, pour une grille de `n` mots. */
  say: (n: number) => string;
}

/** « 2 min 48 », « 3 minutes » */
export const fmtLong = (s: number) => (s % 60 ? `${Math.floor(s / 60)} min ${String(s % 60).padStart(2, "0")}` : `${s / 60} minute${s > 60 ? "s" : ""}`);

const rule = (name: string, icon: ExamRule["icon"], words: number, say: ExamRule["say"], more: Partial<ExamRule> = {}): ExamRule => ({ name, icon, words, say, errors: 3, kind: "", perWord: 0, ...more });

/** « Copie à corriger » : mots faux dans la grille déjà remplie. */
export const WRONG_WORDS = 5;

/** L'examen qui mène au grade d'indice `i` (1 Alternant·e … 12 Core maintainer) ; le premier grade vient du tutoriel. */
export const EXAMS: (ExamRule | null)[] = [
  null,
  rule("Code review", "code-review", 14, (n) => `Trouve les ${n} mots.`),
  rule("Sans détail", "eye-closed", 14, () => "Le commit dit juste ou faux, sans montrer les lettres fausses.", { kind: "blind" }),
  rule("Contre-la-montre", "stopwatch", 14, (n) => `${n} mots en ${fmtLong(n * 12)}.`, { perWord: 12 }),
  rule("Un seul commit", "git-commit", 14, () => "Remplis toute la grille, puis valide tout d'un coup.", { kind: "all" }),
  rule("En code", "code", 16, () => "Rien que du code, sans une phrase. Complète le trou.", { code: true }),
  rule("Une sur deux", "unlink", 16, (n) => `${Math.floor(n / 2)} mots sur ${n} n'ont pas de définition. Sers-toi des croisements.`, { kind: "half" }),
  rule("Zéro erreur", "shield-check", 16, () => "Au premier mot faux, l'examen s'arrête.", { errors: 1 }),
  rule("Flux tendu", "flame", 16, () => "12 secondes par mot. Chaque mot trouvé relance le chrono.", { kind: "flow", perWord: 12 }),
  rule("Plan perdu", "workflow", 16, () => "Les définitions ne sont plus reliées aux cases. À toi de placer les mots.", { kind: "arch" }),
  rule("Copie à corriger", "pencil", 18, () => `La grille est déjà remplie, avec ${WRONG_WORDS} mots faux. Valide les bons, corrige les autres.`, { kind: "bug" }),
  rule("Astreinte", "bell", 18, (n) => `${n} mots en ${fmtLong(n * 10)}. Une seule erreur permise.`, { errors: 2, perWord: 10 }),
  rule("Release finale", "rocket", 18, (n) => `${n} trous dans du code, en ${fmtLong(n * 12)}. Une seule erreur permise.`, { errors: 2, perWord: 12, code: true }),
];

/** Temps au départ, en secondes (0 : sans chrono). */
export const startTime = (r: ExamRule, words: number) => (r.kind === "flow" ? r.perWord : r.perWord * words);

/**
 * Le grade du joueur. Les notions ouvrent l'examen, seul l'examen donne le grade ; Stagiaire vient encore des notions (tutoriel).
 * `held` : grade déjà obtenu (-1 sans grade) ; `earned` : grade que donnerait le nombre de notions.
 */
export const gradeHeld = (held: number, earned: number) => Math.max(held, Math.min(earned, 0));

/** L'examen ouvert (indice du grade visé), 0 sinon : un seul à la fois, dans l'ordre, même si plusieurs seuils sont passés. */
export const openExamFor = (held: number, earned: number) => (held >= 0 && held < LAST && earned > held ? held + 1 : 0);

// ───────────────────────────── nouvel essai

/** Part des grilles du jeu à terminer avant de repasser un examen refusé. */
export const RETRY_SHARE = 0.05;
export const retryNeed = (grids: number) => Math.ceil(grids * RETRY_SHARE);

/** Le dernier refus d'un examen : numéro de la tentative et grilles différentes terminées depuis. */
export interface Refusal {
  attempt: number;
  done: string[];
}
/** Les refus, par grade visé. */
export type Refusals = Record<string, Refusal>;

export const nextAttempt = (all: Refusals, i: number) => (all[i]?.attempt ?? 0) + 1;
/** Grilles qui manquent encore, 0 si l'examen peut être passé. */
export const retryLeft = (all: Refusals, i: number, need: number) => (all[i] ? Math.max(0, need - all[i].done.length) : 0);
/** Refuse une tentative ; déjà refusée (ou dépassée) ailleurs : rien ne change. */
export const refuse = (all: Refusals, i: number, attempt: number): Refusals => (attempt > (all[i]?.attempt ?? 0) ? { ...all, [i]: { attempt, done: [] } } : all);
/** Une grille terminée compte une fois. */
export const countGrid = (all: Refusals, i: number, gridId: string): Refusals =>
  all[i] && !all[i].done.includes(gridId) ? { ...all, [i]: { ...all[i], done: [...all[i].done, gridId].sort() } } : all;

// ───────────────────────────── fusion entre appareils

/** Même tentative : les grilles terminées sont réunies ; sinon la tentative la plus récente. */
export const mergeRefusal = (a: Refusal, b: Refusal): Refusal =>
  a.attempt === b.attempt ? { attempt: a.attempt, done: [...new Set([...a.done, ...b.done])].sort() } : a.attempt > b.attempt ? a : b;

export function parseRefusals(x: unknown): Refusals {
  if (!x || typeof x !== "object" || Array.isArray(x)) return {};
  return Object.fromEntries(
    Object.entries(x as Record<string, Partial<Refusal> | null>).flatMap(([k, r]) =>
      EXAMS[Number(k)] && r && Number.isInteger(r.attempt) && r.attempt! > 0
        ? [[k, { attempt: r.attempt!, done: Array.isArray(r.done) ? [...new Set(r.done.filter((d): d is string => typeof d === "string"))].sort() : [] }]]
        : [],
    ),
  );
}

/** Un examen réussi n'a plus de refus à garder. */
export const pruneRefusals = (all: Refusals, grade: number): Refusals => Object.fromEntries(Object.entries(all).filter(([k]) => Number(k) > grade));

const PAUSE = "exam:";
/** Identifiant d'un examen en pause parmi les parties en pause. */
export const examId = (i: number) => `${PAUSE}${i}`;
/** Grade visé par cette partie en pause, 0 si c'est une grille. */
export const examOf = (id: string) => (id.startsWith(PAUSE) ? Number(id.slice(PAUSE.length)) || 0 : 0);
/** Numéro de tentative d'une partie en pause (0 : ce n'est pas un examen). */
export const pausedAttempt = (save: Record<string, unknown> | null) => (typeof save?.attempt === "number" ? save.attempt : 0);
/** Cette pause d'examen ne vaut plus rien : grade obtenu, ou tentative déjà refusée ailleurs. */
export const pauseIsOver = (id: string, save: Record<string, unknown> | null, refused: Refusals, grade: number) => {
  const i = examOf(id);
  return i > 0 && (!save || i <= grade || pausedAttempt(save) <= (refused[i]?.attempt ?? 0));
};

// ───────────────────────────── extraits de code

/** Les extraits à trou d'une définition : ce qui est entre accents graves, avec assez de code autour du trou. */
export function codeSpans(clue: string): string[] {
  return clue.split("`").filter((s, k) => k % 2 === 1 && s.includes("___") && s.replace(/[^\p{L}\p{N}]/gu, "").length >= 6);
}

// ───────────────────────────── grille

/** Une notion découverte. */
export interface ExamNotion {
  answer: string;
  theme: string;
  /** Les définitions déjà lues dans les grilles, puis les autres définitions du mot. */
  clues: string[];
  others: string[];
  /** Extraits de code à trou, les meilleurs d'abord. */
  code: string[];
}

export interface ExamWord {
  answer: string;
  /** La définition montrée. */
  clue: string;
  theme: string;
  number: number;
  dir: "across" | "down";
  row: number;
  col: number;
  /** « Une sur deux » : le mot n'a pas de définition pendant l'examen. */
  blank?: boolean;
  /** « Copie à corriger » : le mot faux écrit à la place. */
  bad?: string;
}

export interface ExamGrid {
  width: number;
  height: number;
  words: ExamWord[];
}

/** Longueur des mots préférée, plus courte quand il y en a beaucoup ; un mot plus long ne sert que s'il en manque. */
const maxLength = (n: number) => (n >= 18 ? 7 : n >= 16 ? 8 : 9);
/** Grille d'une taille normale : elle tient sur un téléphone. */
const MAX_WIDTH = 13;
const MAX_HEIGHT = 17;
/** Bonnes grilles comparées, et essais au plus. */
const KEEP = 3;
const TRIES = 100;
/** « Copie à corriger » demande en plus de vrais mots qui collent aux croisements. */
const TRIES_BUG = 250;

const cellsOf = (w: HotfixWord | ExamWord) => [...w.answer].map((_, k) => (w.dir === "across" ? `${w.row},${w.col + k}` : `${w.row + k},${w.col}`));

/**
 * Fabrique la grille d'un examen avec des notions déjà découvertes, le plus de branches et de croisements possible.
 * S'il n'y a pas assez de notions qui conviennent (extraits de code), la grille a moins de mots. Null : aucune grille possible.
 */
export function buildExam(rule: ExamRule, pool: ExamNotion[], seed: number, vocabulary: readonly string[] = []): ExamGrid | null {
  const rand = rng(seed);
  const tries = rule.kind === "bug" ? TRIES_BUG : TRIES;
  const usable = pool.filter((n) => n.answer.length >= 3 && n.answer.length <= MAX_WIDTH && (!rule.code || n.code.length));
  for (let n = Math.min(rule.words, new Set(usable.map((u) => u.answer)).size); n >= 4; n--) {
    let best: { grid: ExamGrid; score: number } | null = null;
    for (let t = 0, kept = 0; t < tries && kept < KEEP; t++) {
      const picked = pick(usable, n, rand, t >= tries / 2);
      if (!picked) continue;
      const clueFor = (u: ExamNotion) => {
        const from = rule.code ? u.code.slice(0, 1) : u.others.length ? u.others : u.clues;
        const clue = from[Math.floor(rand() * from.length)];
        return rule.code ? `\`${clue}\`` : clue;
      };
      const built = buildCrossword(picked.map((u) => ({ answer: u.answer, clue: clueFor(u), fact: "", theme: u.theme })), rand, 1, { width: MAX_WIDTH, height: MAX_HEIGHT });
      if (!built) continue;
      const { width, height } = built;
      const words: ExamWord[] = built.words.map(({ answer, clue, theme, number, dir, row, col }) => ({ answer, clue, theme, number, dir, row, col }));
      const owners = new Map<string, number>();
      for (const w of words) for (const c of cellsOf(w)) owners.set(c, (owners.get(c) ?? 0) + 1);
      const crossings = (w: ExamWord) => cellsOf(w).filter((c) => owners.get(c)! > 1).length;
      if (rule.kind === "half") blankHalf(words, crossings);
      if (rule.kind === "bug" && !misprint(words, owners, vocabulary, rand)) continue;
      kept++;
      const total = [...owners.values()].filter((o) => o > 1).length;
      const score = total + Math.max(...words.map(crossings)) * 1.5 - (width * height) / 40;
      if (!best || score > best.score) best = { grid: { width, height, words }, score };
    }
    if (best) return best.grid;
  }
  return null;
}

/** `n` notions de branches variées, sans mot contenu dans un autre ; `loose` : tous les mots se valent, même longs. */
function pick(pool: ExamNotion[], n: number, rand: () => number, loose: boolean): ExamNotion[] | null {
  const out: ExamNotion[] = [];
  const perTheme: Record<string, number> = {};
  const mixed = shuffle(pool, rand);
  const max = maxLength(n);
  const order = loose ? mixed : [...mixed.filter((u) => u.answer.length <= max), ...mixed.filter((u) => u.answer.length > max)];
  // d'abord 2 mots par branche, puis 3, 4… : une grille mêle les branches quand le joueur en connaît plusieurs
  for (let cap = 2; cap <= n + 1 && out.length < n; cap++)
    for (const u of order) {
      if (out.length === n) break;
      if ((perTheme[u.theme] ?? 0) >= cap || out.some((o) => o.answer === u.answer || (!loose && (o.answer.includes(u.answer) || u.answer.includes(o.answer))))) continue;
      out.push(u);
      perTheme[u.theme] = (perTheme[u.theme] ?? 0) + 1;
    }
  return out.length === n ? out : null;
}

/** « Une sur deux » : les mots les plus croisés perdent leur définition. */
function blankHalf(words: ExamWord[], crossings: (w: ExamWord) => number) {
  [...words].sort((a, b) => crossings(b) / b.answer.length - crossings(a) / a.answer.length).slice(0, Math.floor(words.length / 2)).forEach((w) => (w.blank = true));
}

/** « Copie à corriger » : de vrais mots de même longueur, qui gardent les lettres des croisements. */
function misprint(words: ExamWord[], owners: Map<string, number>, vocabulary: readonly string[], rand: () => number): boolean {
  let left = Math.min(WRONG_WORDS, words.length - 1);
  const used = new Set(words.map((w) => w.answer));
  for (const w of shuffle(words, rand)) {
    if (!left) break;
    const cells = cellsOf(w);
    const fits = vocabulary.filter((v) => v.length === w.answer.length && !used.has(v) && [...v].every((ch, k) => owners.get(cells[k])! < 2 || ch === w.answer[k]));
    if (!fits.length) continue;
    w.bad = fits[Math.floor(rand() * fits.length)];
    used.add(w.bad);
    left--;
  }
  return left === 0;
}

// ───────────────────────────── examen en pause

export const EXAM_SAVE_VERSION = 1;

/** Un examen en pause : sa grille, la partie (cases, mots), les erreurs, le temps restant et le numéro de tentative. */
export interface ExamSave extends Record<string, unknown> {
  v: typeof EXAM_SAVE_VERSION;
  attempt: number;
  grid: ExamGrid;
  /** L'état de la partie, relu par savecore. */
  game: Record<string, unknown>;
  found: number;
  errors: number;
  /** Secondes restantes au chrono (0 : sans chrono). */
  left: number;
  /** Temps de jeu (ms) : départage deux pauses de la même heure. */
  elapsedMs: number;
}

const nat = (x: unknown): x is number => Number.isInteger(x) && (x as number) >= 0;

/** Relit un examen en pause ; null s'il est abîmé (l'examen repart alors avec une grille neuve). */
export function parseExamSave(raw: unknown): ExamSave | null {
  const s = raw as ExamSave | null;
  if (!s || typeof s !== "object" || s.v !== EXAM_SAVE_VERSION || !nat(s.attempt) || !nat(s.found) || !nat(s.errors)) return null;
  if (typeof s.left !== "number" || !(s.left >= 0) || !s.game || typeof s.game !== "object") return null;
  const g = s.grid;
  if (!g || !nat(g.width) || !nat(g.height) || g.width > 30 || g.height > 30 || !Array.isArray(g.words) || !g.words.length) return null;
  const ok = g.words.every(
    (w) => w && /^[A-Z0-9]+$/.test(w.answer) && typeof w.clue === "string" && typeof w.theme === "string" && nat(w.number) && nat(w.row) && nat(w.col) && (w.dir === "across" || w.dir === "down") && (w.bad === undefined || (typeof w.bad === "string" && w.bad.length === w.answer.length)),
  );
  return ok ? s : null;
}
