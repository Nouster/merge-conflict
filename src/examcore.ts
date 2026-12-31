// #550 Examens de promotion : règles, ordre, nouvel essai, fusion entre appareils et fabrication des grilles.
// Logique pure, sans navigateur (testée par scripts/lib/exam.test.mjs).
import { LAST } from "./careercore.ts";
import { composeLayout } from "./examlayout.ts";
import { numbered, rng, shuffle, type PlacedWord } from "./gridgen.ts";

/** Ce qui change dans la partie ; "" : commit mot par mot, avec les lettres fausses en rouge. */
export type ExamKind = "" | "blind" | "all" | "half" | "flow" | "arch" | "bug";

export interface ExamRule {
  name: string;
  icon: "check" | "code-review" | "eye-closed" | "stopwatch" | "git-commit" | "code" | "unlink" | "shield-check" | "flame" | "workflow" | "pencil" | "bell" | "rocket";
  words: number;
  /** Lignes de la grille au plus. */
  rows: number;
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

/** Les 4 paliers : la grille, puis le nombre d'erreurs permises, grandissent avec le grade. Le 3ᵉ a la taille d'une grille du jeu. */
const TIERS = {
  start: { rows: 17, errors: 4 },
  middle: { rows: 19, errors: 5 },
  full: { rows: 19, errors: 6 },
  boss: { rows: 21, errors: 6 },
};

const rule = (tier: keyof typeof TIERS, name: string, icon: ExamRule["icon"], words: number, say: ExamRule["say"], more: Partial<ExamRule> = {}): ExamRule => ({ name, icon, words, say, kind: "", perWord: 0, ...TIERS[tier], ...more });

/** « Copie à corriger » : mots faux dans la grille déjà remplie. */
export const WRONG_WORDS = 8;

/** L'examen qui mène au grade d'indice `i` (1 Alternant·e … 12 Core maintainer) ; le premier grade vient du tutoriel. */
export const EXAMS: (ExamRule | null)[] = [
  null,
  rule("start", "Code review", "code-review", 16, (n) => `Trouve les ${n} mots.`),
  rule("start", "Sans détail", "eye-closed", 18, () => "Le commit dit juste ou faux, sans montrer les lettres fausses.", { kind: "blind" }),
  rule("start", "Contre-la-montre", "stopwatch", 18, (n) => `${n} mots en ${fmtLong(n * 12)}.`, { perWord: 12 }),
  rule("start", "Un seul commit", "git-commit", 20, () => "Remplis toute la grille, puis valide tout d'un coup.", { kind: "all" }),
  rule("middle", "En code", "code", 24, () => "Rien que du code, sans une phrase. Complète le trou.", { code: true }),
  rule("middle", "Une sur deux", "unlink", 24, (n) => `${Math.floor(n / 2)} mots sur ${n} n'ont pas de définition. Sers-toi des croisements.`, { kind: "half" }),
  rule("middle", "Zéro erreur", "shield-check", 26, () => "Au premier mot faux, l'examen s'arrête.", { errors: 1 }),
  rule("middle", "Flux tendu", "flame", 28, () => "12 secondes par mot. Chaque mot trouvé relance le chrono.", { kind: "flow", perWord: 12 }),
  rule("full", "Plan perdu", "workflow", 32, () => "Les définitions ne sont plus reliées aux cases. À toi de placer les mots.", { kind: "arch" }),
  rule("full", "Copie à corriger", "pencil", 32, () => `La grille est déjà remplie, avec ${WRONG_WORDS} mots faux. Valide les bons, corrige les autres.`, { kind: "bug" }),
  rule("full", "Astreinte", "bell", 32, (n) => `${n} mots en ${fmtLong(n * 10)}. Deux erreurs permises.`, { errors: 3, perWord: 10 }),
  rule("boss", "Release finale", "rocket", 40, (n) => `${n} trous dans du code, en ${fmtLong(n * 15)}. Trois erreurs permises.`, { errors: 4, perWord: 15, code: true }),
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

/** #781 Grilles à terminer avant de repasser l'examen `i` refusé : 2 pour les 4 premiers, 3 ensuite, quelle que soit la taille du jeu. */
export const retryNeed = (i: number) => (i <= 4 ? 2 : 3);

/** Le dernier refus d'un examen : numéro de la tentative et grilles différentes terminées depuis. */
export interface Refusal {
  attempt: number;
  done: string[];
}
/** Les refus, par grade visé. */
export type Refusals = Record<string, Refusal>;

export const nextAttempt = (all: Refusals, i: number) => (all[i]?.attempt ?? 0) + 1;
/** Grilles qui manquent encore, 0 si l'examen peut être passé. */
export const retryLeft = (all: Refusals, i: number) => (all[i] ? Math.max(0, retryNeed(i) - all[i].done.length) : 0);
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

/** Largeur d'une grille du jeu : elle tient sur un téléphone. */
const MAX_WIDTH = 13;
/** Longueur des mots préférée ; un mot plus long ne sert que s'il en manque. */
const MAX_LENGTH = 9;
/** Notions proposées à la fabrication, par mot de la grille : assez de choix pour bien croiser. */
const CHOICE = 5;
/** Retouches par fabrication, et fabrications au plus. */
const STEPS = 800;
const TRIES = 8;

const cellsOf = (w: PlacedWord | ExamWord) => [...w.answer].map((_, k) => (w.dir === "across" ? `${w.row},${w.col + k}` : `${w.row + k},${w.col}`));

/**
 * Fabrique la grille d'un examen avec des notions déjà découvertes, le plus de branches et de croisements possible.
 * S'il n'y a pas assez de notions qui conviennent (extraits de code), la grille a moins de mots. Null : aucune grille possible.
 */
export function buildExam(rule: ExamRule, pool: ExamNotion[], seed: number, vocabulary: readonly string[] = []): ExamGrid | null {
  const rand = rng(seed);
  const usable = pool.filter((n) => n.answer.length >= 3 && n.answer.length <= MAX_WIDTH && (!rule.code || n.code.length));
  let best: ExamGrid | null = null;
  for (let t = 0; t < TRIES && (best?.words.length ?? 0) < rule.words; t++) {
    const { words: choice, perTheme } = pick(usable, rule.words, rand);
    const placed = composeLayout(choice, { count: rule.words, cols: MAX_WIDTH, rows: rule.rows, perTheme, steps: STEPS }, rand);
    if (placed.length < 4 || placed.length <= (best?.words.length ?? 0)) continue;
    const clueFor = (u: ExamNotion) => {
      const from = rule.code ? u.code.slice(0, 1) : u.others.length ? u.others : u.clues;
      const clue = from[Math.floor(rand() * from.length)];
      return rule.code ? `\`${clue}\`` : clue;
    };
    const words: ExamWord[] = numbered(placed.map((p) => ({ ...p, w: { answer: p.w.answer, clue: clueFor(p.w), fact: "", theme: p.w.theme } })))
      .map(({ answer, clue, theme, number, dir, row, col }) => ({ answer, clue, theme, number, dir, row, col }));
    const owners = new Map<string, number>();
    for (const w of words) for (const c of cellsOf(w)) owners.set(c, (owners.get(c) ?? 0) + 1);
    if (rule.kind === "half") blankHalf(words, (w) => cellsOf(w).filter((c) => owners.get(c)! > 1).length);
    if (rule.kind === "bug" && !misprint(words, owners, vocabulary, rand)) continue;
    best = {
      width: Math.max(...words.map((w) => w.col + (w.dir === "across" ? w.answer.length : 1))),
      height: Math.max(...words.map((w) => w.row + (w.dir === "down" ? w.answer.length : 1))),
      words,
    };
  }
  return best;
}

/**
 * Les notions proposées à la fabrication d'une grille de `count` mots : autant de chaque branche que possible, sans mot contenu dans
 * un autre ni trop long tant qu'il en reste assez. `perTheme` : mots d'une même branche au plus dans la grille.
 */
function pick(pool: ExamNotion[], count: number, rand: () => number): { words: ExamNotion[]; perTheme: number } {
  const queues = new Map<string, ExamNotion[]>();
  for (const u of shuffle(pool, rand)) queues.set(u.theme, [...(queues.get(u.theme) ?? []), u]);
  const words: ExamNotion[] = [];
  const add = (fine: (u: ExamNotion) => boolean, until: number) => {
    for (let turn = true; turn && words.length < until; ) {
      turn = false;
      for (const [theme, queue] of queues) {
        const at = queue.findIndex((u) => words.every((o) => o.answer !== u.answer) && fine(u));
        if (at < 0 || words.length >= until) continue;
        words.push(queue[at]);
        queues.set(theme, queue.filter((_, k) => k !== at));
        turn = true;
      }
    }
  };
  add((u) => u.answer.length <= MAX_LENGTH && !words.some((o) => o.answer.includes(u.answer) || u.answer.includes(o.answer)), count * CHOICE);
  if (words.length < count * 2) add(() => true, count * 2);

  // Un peu plus que la part égale de chaque branche ; davantage quand le joueur en connaît peu
  const supply = [...queues.keys()].map((theme) => words.filter((w) => w.theme === theme).length);
  let perTheme = 2;
  while (perTheme < count && supply.reduce((sum, n) => sum + Math.min(n, perTheme), 0) < count * 1.5) perTheme++;
  return { words, perTheme };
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
