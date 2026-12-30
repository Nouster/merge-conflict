// #404 Synchro de la progression : le document sauvegardé et la fusion de deux sauvegardes.
// Logique pure, sans navigateur (testée par scripts/lib/sync.test.mjs).
//
// La fusion est commutative, associative et idempotente : l'ordre des synchros ne change pas le résultat,
// et refusionner la même sauvegarde ne change rien. Chaque règle est donc un maximum, une union ou
// « le plus récent gagne » avec un départage fixe ; jamais une addition.
import { mergeChecks, readWon, type Checks } from "./checkcore.ts";
import { bonusOf, emptyCounts, freezeCards, parseCards, parseCounts, type CardState, type DebugCounts } from "./defiscore.ts";
import { examOf, mergeRefusal, parseRefusals, pauseIsOver, pausedAttempt, pruneRefusals, type Refusals } from "./examcore.ts";
import type { HotfixState, Incident, IncidentStatus } from "./hotfixcore.ts";
import { legacyHistory, mergeHistory, parseHistory, type PointLine } from "./pointscore.ts";
import { mergeDaily, parseDaily, type DailyDays } from "./dailycore.ts";
import { emptySetup, mergeSetup, parseSetup, type SetupState } from "./setupcore.ts";
import { bestHow, type WordEntry, type WordHistory } from "./wordhistorycore.ts";

/**
 * Format du document. À augmenter si un ancien jeu ne sait plus le relire sans rien perdre.
 * 2 (#491) : historique des points, qu'un jeu au format 1 effacerait en renvoyant sa sauvegarde.
 * 3 (#493) : puces du Setup, qu'un jeu au format 2 effacerait de même.
 * 4 : grilles en pause, qu'un jeu au format 3 effacerait de même.
 * 5 (#550) : examens refusés ; un jeu au format 4 donnerait aussi les grades sans examen.
 * 6 (#633) : barème v5. Une sauvegarde d'avant porte des points v4 : `withoutPoints` les retire à la relecture,
 * et un jeu au format 5 ne renvoie plus les siens.
 * 7 (#684) : compteurs de bonnes réponses et de ◆ dépensées par appareil, qu'un jeu au format 6 effacerait.
 * 8 (#692) : lesquels des 3 checks de chaque grille, qu'un jeu au format 7 effacerait.
 * 9 (#748) : grilles du jour, qu'un jeu au format 8 effacerait.
 */
export const SAVE_SCHEMA = 9;
/** #633 Premier format dont les points sont au barème v5. */
export const POINTS_SCHEMA = 6;
/** #684 Premier format qui compte les bonnes réponses. Avant, les ◆ se déduisaient des fiches testées. */
const COUNTS_SCHEMA = 7;
/** Taille maximale du document côté serveur (octets). */
export const SAVE_MAX_BYTES = 1_048_576;

export interface GridRecord extends Checks {
  best: number;
  plays: number;
}

/** Une valeur où le changement le plus récent gagne. `at` : ms epoch, 0 pour un choix fait avant la synchro. */
export interface Latest<T> {
  v: T;
  at: number;
}

/**
 * Une partie en pause. `at` : dernier coup joué (ms epoch, 0 pour une partie d'avant la synchro).
 * `save` null : finie ou abandonnée, pour qu'un autre appareil ne la fasse pas revenir.
 * Le contenu n'est pas lu ici (il est validé à la reprise) : un autre type de partie (examen) peut y entrer sous son identifiant.
 */
export interface Paused {
  at: number;
  save: Record<string, unknown> | null;
}

/** Les choix du joueur : absent = jamais choisi (la valeur par défaut ne l'emporte sur rien). */
export interface Choices {
  name?: Latest<string>;
  /** null : avatar retiré. */
  avatar?: Latest<string | null>;
  /** #552 Look choisi (« none » : aucun) et dernier univers branché. */
  look?: Latest<string>;
  autoLook?: Latest<string>;
  vibrations?: Latest<boolean>;
  reducedMotion?: Latest<boolean>;
  /** Aides « hint: » coupées. */
  hintsOff?: Latest<boolean>;
  /** HEAD : la dernière grille lancée. */
  head?: Latest<string>;
}

/** Ce qui a déjà été montré ou découvert : réuni, pour ne rien rejouer deux fois. */
export interface SeenOnce {
  /** Pistes musicales découvertes. */
  tracks: string[];
  /** Bulles « hint: », entrées de git help rencontrées et lues. */
  tips: string[];
  met: string[];
  helpRead: string[];
  /** Animations : titres de fiche, merges du mini graph, niveaux complets. */
  titles: string[];
  merges: string[];
  full: string[];
}

export interface SaveDoc {
  schema: typeof SAVE_SCHEMA;
  /** Nombre de `git reset --hard` : le plus grand l'emporte sans fusion. */
  resets: number;
  grids: Record<string, GridRecord>;
  /** Notions par branche. */
  unlocked: Record<string, string[]>;
  read: Record<string, string[]>;
  words: WordHistory;
  /** Meilleur grade obtenu (indice), -1 sans grade. */
  grade: number;
  /** Test des notions : l'état de chaque fiche. */
  cards: Record<string, CardState>;
  /** #684 Bonnes réponses et ◆ dépensées, par appareil. */
  counts: DebugCounts;
  cardHints: { hinted: boolean; failNoted: boolean };
  /** null : le mode n'a jamais été ouvert. */
  hotfix: HotfixState | null;
  seen: SeenOnce;
  /** Tutoriel git init. */
  init?: "done" | "skipped";
  choices: Choices;
  /** Dernière grille jouée de chaque branche. */
  headBy: Record<string, Latest<string>>;
  /** Historique des points, du plus récent au plus ancien. */
  history: PointLine[];
  /** Puces du Setup : débloquées et branchées. */
  setup: SetupState;
  /** Parties en pause, par identifiant de grille ou d'examen (`exam:<grade>`). */
  pending: Record<string, Paused>;
  /** #550 Examens refusés, par grade visé. */
  exams: Refusals;
  /** #748 Grilles du jour finies, par jour compté. */
  daily: DailyDays;
}

export const emptySeen = (): SeenOnce => ({ tracks: [], tips: [], met: [], helpRead: [], titles: [], merges: [], full: [] });

export const emptySave = (): SaveDoc => ({
  schema: SAVE_SCHEMA,
  resets: 0,
  grids: {},
  unlocked: {},
  read: {},
  words: {},
  grade: -1,
  cards: {},
  counts: emptyCounts(),
  cardHints: { hinted: false, failNoted: false },
  hotfix: null,
  seen: emptySeen(),
  choices: {},
  headBy: {},
  history: [],
  setup: emptySetup(),
  pending: {},
  exams: {},
  daily: {},
});

// ───────────────────────────── outils

/** JSON aux clés triées : deux documents égaux donnent le même texte, quel que soit l'ordre des clés (jsonb les réordonne). */
export function canonical(x: unknown): string {
  if (Array.isArray(x)) return `[${x.map((v) => canonical(v === undefined ? null : v)).join(",")}]`;
  if (x && typeof x === "object")
    return `{${Object.entries(x)
      .filter(([, v]) => v !== undefined)
      .sort(([a], [b]) => (a < b ? -1 : 1))
      .map(([k, v]) => `${JSON.stringify(k)}:${canonical(v)}`)
      .join(",")}}`;
  return JSON.stringify(x);
}

export const sameSave = (a: SaveDoc, b: SaveDoc) => canonical(a) === canonical(b);

/** Taille du document telle que Postgres la mesure : `jsonb::text` ajoute une espace après chaque « , » et « : ». */
export function saveBytes(x: unknown): number {
  const separators = (v: unknown): number => {
    if (!v || typeof v !== "object") return 0;
    const list = Array.isArray(v) ? v : Object.values(v).filter((c) => c !== undefined);
    return Math.max(0, list.length - 1) + (Array.isArray(v) ? 0 : list.length) + list.reduce((n: number, c) => n + separators(c), 0);
  };
  return new TextEncoder().encode(canonical(x)).length + separators(x);
}

/** Le plus grand des deux selon `rank`, départagé par le texte : le choix ne dépend pas de l'ordre. */
function pick<T>(a: T, b: T, rank: (x: T) => readonly number[]): T {
  const ra = rank(a), rb = rank(b);
  for (let i = 0; i < ra.length; i++) if (ra[i] !== rb[i]) return ra[i] > rb[i] ? a : b;
  return canonical(a) >= canonical(b) ? a : b;
}

/** Réunit deux dictionnaires ; `both` tranche quand la clé est des deux côtés. */
function joinRecords<T>(a: Record<string, T>, b: Record<string, T>, both: (x: T, y: T) => T): Record<string, T> {
  const keys = [...new Set([...Object.keys(a), ...Object.keys(b)])].sort();
  return Object.fromEntries(keys.map((k) => [k, !Object.hasOwn(b, k) ? a[k] : !Object.hasOwn(a, k) ? b[k] : both(a[k], b[k])]));
}

const union = (a: readonly string[], b: readonly string[]) => [...new Set([...a, ...b])].sort();

const latest = <T>(a: Latest<T>, b: Latest<T>) => pick(a, b, (x) => [x.at]);

// ───────────────────────────── règles

const mergeGrid = (a: GridRecord, b: GridRecord): GridRecord => ({
  best: Math.max(a.best, b.best),
  ...mergeChecks(a, b),
  plays: Math.max(a.plays, b.plays),
});

/** #661 La découverte la plus ancienne des deux, sans créer le champ s'il n'existe nulle part. */
const earliest = (a?: string, b?: string) => {
  const first = !a ? b : !b ? a : a < b ? a : b;
  return first ? { first } : {};
};

const mergeWord = (a: WordEntry, b: WordEntry): WordEntry => ({
  last: !a.last ? b.last : !b.last ? a.last : a.last > b.last ? a.last : b.last,
  ...earliest(a.first, b.first),
  how: bestHow(a.how, b.how),
  seen: Math.max(a.seen, b.seen),
  errors: Math.max(a.errors, b.errors),
});

/** Testée d'un côté : testée. Ratée des deux côtés : elle attend encore ; sinon elle peut déjà être retentée. */
function mergeCard(a: CardState, b: CardState): CardState {
  const tested = Boolean(a.tested || b.tested);
  const waiting = !tested && Boolean(a.waiting && b.waiting);
  // le rang et la formulation viennent ensemble, de la dernière fois où elle a été posée
  const asked = pick(a, b, (c) => [c.at ?? 0, c.asks ?? 0]);
  const lasts = [a, b].filter((c) => (tested ? c.tested : waiting) && c.last).map((c) => c.last!);
  return {
    seen: [...new Set([...a.seen, ...b.seen])].sort(),
    ...(tested ? { tested } : {}),
    ...(waiting ? { waiting } : {}),
    ...(lasts.length ? { last: lasts.reduce((x, y) => pick(x, y, () => [])) } : {}),
    ...(tested && (a.flash || b.flash) ? { flash: true } : {}),
    ...(a.old || b.old ? { old: true } : {}),
    ...(a.used || b.used ? { used: true } : {}),
    ...(asked.asks ? { at: asked.at ?? 0, asks: asked.asks } : {}),
  };
}

/** #684 Chaque appareil ne fait que monter ses propres nombres : le plus grand est le plus récent, et rien n'est compté deux fois. */
const mergeCounts = (a: DebugCounts, b: DebugCounts): DebugCounts => ({
  by: joinRecords(a.by, b.by, (x, y) => ({ good: Math.max(x.good, y.good), spent: Math.max(x.spent, y.spent) })),
  extra: Math.max(a.extra, b.extra),
});

const STATUS_RANK: Record<IncidentStatus, number> = { pending: 0, missed: 1, lost: 2, won: 3 };
/** Incidents gardés, comme dans `advance` (hotfixcore). */
const INCIDENTS_KEPT = 6;

function mergeIncident(a: Incident, b: Incident): Incident {
  const flag = (k: "alerted" | "snoozed" | "shown") => (a[k] || b[k] ? { [k]: true } : {});
  // ce qui a été montré est réuni à part : il ne doit pas départager deux incidents, sinon l'ordre des synchros compterait
  const bare = ({ alerted: _a, snoozed: _s, shown: _v, ...rest }: Incident): Incident => ({ ...rest, n: 0 });
  // une victoire l'emporte, puis la plus rapide ; un incident commencé passe devant le même pas encore ouvert
  const rest = pick(bare(a), bare(b), (i) => [STATUS_RANK[i.status], -(i.seconds ?? 1e9), i.startedAt === undefined ? 0 : 1, i.found?.length ?? 0]);
  return { ...rest, ...flag("alerted"), ...flag("snoozed"), ...flag("shown") };
}

const slotKey = (i: Incident) => `${i.day}#${i.slot}`;

function mergeHotfix(a: HotfixState | null, b: HotfixState | null): HotfixState | null {
  if (!a || !b) return a ?? b;
  const byKey = (s: HotfixState) => Object.fromEntries(s.incidents.map((i) => [slotKey(i), i]));
  const all = Object.values(joinRecords(byKey(a), byKey(b), mergeIncident)).sort((x, y) => (slotKey(x) < slotKey(y) ? -1 : 1));
  const incidents = all.slice(-INCIDENTS_KEPT);
  const count = Math.max(a.count, b.count, incidents.length);
  return {
    // les heures d'incident sont tirées de cet identifiant : le même pour les deux appareils
    device: a.device < b.device ? a.device : b.device,
    count,
    patch: Math.max(a.patch, b.patch),
    // deux incidents reçus chacun de son côté peuvent porter le même numéro : on renumérote les derniers
    incidents: incidents.map((inc, i) => ({ ...inc, n: count - incidents.length + 1 + i })),
    slots: union(a.slots, b.slots),
    hintSeen: a.hintSeen || b.hintSeen,
  };
}

function mergeChoices(a: Choices, b: Choices): Choices {
  return joinRecords(a as Record<string, Latest<unknown>>, b as Record<string, Latest<unknown>>, latest) as Choices;
}

/** Parties en pause gardées dans le compte, les plus récentes (la taille du document est limitée). */
export const PAUSED_KEPT = 30;

/** La plus récente l'emporte en entier (un examen : d'abord la tentative la plus récente) ; à date égale, la partie finie, puis la plus longuement jouée. */
const mergePaused = (a: Paused, b: Paused): Paused => pick(a, b, (p) => [pausedAttempt(p.save), p.at, p.save ? 0 : 1, Number(p.save?.elapsedMs) || 0]);

export function capPaused(all: Record<string, Paused>): Record<string, Paused> {
  const open = Object.entries(all).filter(([id, p]) => p.save && !examOf(id)); // un examen en pause n'est jamais écarté
  if (open.length <= PAUSED_KEPT) return all;
  const dropped = new Set(open.sort(([i, a], [j, b]) => b.at - a.at || (i < j ? -1 : 1)).slice(PAUSED_KEPT).map(([id]) => id));
  return Object.fromEntries(Object.entries(all).filter(([id]) => !dropped.has(id)));
}

/**
 * #550 Examens : un grade obtenu l'emporte sur tout, puis un refus sur la pause de la même tentative.
 * S'applique après la fusion et à la relecture, pour que l'ordre des synchros ne change rien.
 */
function settleExams<T extends Pick<SaveDoc, "grade" | "exams" | "pending">>(s: T): T {
  const exams = pruneRefusals(s.exams, s.grade);
  return { ...s, exams, pending: Object.fromEntries(Object.entries(s.pending).filter(([id, p]) => !pauseIsOver(id, p.save, exams, s.grade))) };
}

/**
 * Fusionne deux sauvegardes sans rien perdre : grille, notion, grade. Exception voulue : après un `git reset --hard`,
 * la sauvegarde au compteur le plus haut gagne telle quelle, sinon un vieil appareil ferait revenir ce qui a été effacé.
 */
export function mergeSaves(a: SaveDoc, b: SaveDoc): SaveDoc {
  if (a.resets !== b.resets) return a.resets > b.resets ? a : b;
  const seen = Object.fromEntries((Object.keys(emptySeen()) as (keyof SeenOnce)[]).map((k) => [k, union(a.seen[k], b.seen[k])])) as unknown as SeenOnce;
  const init = a.init === "done" || b.init === "done" ? "done" : (a.init ?? b.init);
  return settleExams({
    schema: SAVE_SCHEMA,
    resets: a.resets,
    grids: joinRecords(a.grids, b.grids, mergeGrid),
    unlocked: joinRecords(a.unlocked, b.unlocked, union),
    read: joinRecords(a.read, b.read, union),
    words: joinRecords(a.words, b.words, mergeWord),
    grade: Math.max(a.grade, b.grade),
    cards: joinRecords(a.cards, b.cards, mergeCard),
    counts: mergeCounts(a.counts, b.counts),
    cardHints: { hinted: a.cardHints.hinted || b.cardHints.hinted, failNoted: a.cardHints.failNoted || b.cardHints.failNoted },
    hotfix: mergeHotfix(a.hotfix, b.hotfix),
    seen,
    ...(init ? { init } : {}),
    choices: mergeChoices(a.choices, b.choices),
    headBy: joinRecords(a.headBy, b.headBy, latest),
    history: mergeHistory(a.history, b.history),
    setup: mergeSetup(a.setup, b.setup),
    pending: capPaused(joinRecords(a.pending, b.pending, mergePaused)),
    exams: joinRecords(a.exams, b.exams, mergeRefusal),
    daily: mergeDaily(a.daily, b.daily),
  });
}

/**
 * #633 Nouveau barème : records, historique des points, puces achetées et parties en pause repartent de zéro.
 * Notions, grades, examens, checks et grilles finies (`stars`, `plays`) restent. Les puces branchées restent aussi :
 * une puce qui n'est plus possédée retombe sur Git, une puce gagnée à un examen reste branchée.
 */
export function withoutPoints<T extends Pick<SaveDoc, "grids" | "history" | "setup" | "pending">>(s: T): T {
  return {
    ...s,
    grids: Object.fromEntries(Object.entries(s.grids).map(([id, g]) => [id, { ...g, best: 0 }])),
    history: [],
    setup: { owned: {}, plugged: s.setup.plugged },
    pending: Object.fromEntries(Object.entries(s.pending).filter(([id]) => examOf(id))),
  };
}

/** ◆ disponibles dans une sauvegarde. */
export const saveBonus = (s: SaveDoc) => bonusOf(s.cards, s.counts);

// ───────────────────────────── relecture

type Raw = Record<string, unknown>;
const obj = (x: unknown): Raw => (x && typeof x === "object" && !Array.isArray(x) ? (x as Raw) : {});
const nat = (x: unknown) => (typeof x === "number" && Number.isFinite(x) && x > 0 ? Math.floor(x) : 0);
const strings = (x: unknown) => (Array.isArray(x) ? union(x.filter((v): v is string => typeof v === "string"), []) : []);
/** Relit chaque entrée d'un dictionnaire ; celles que `read` refuse (null) sont ignorées. */
const mapOf = <T>(x: unknown, read: (v: unknown) => T | null): Record<string, T> =>
  Object.fromEntries(Object.entries(obj(x)).map(([k, v]) => [k, read(v)] as const).filter((e): e is [string, T] => e[1] !== null));

const latestOf = <T>(ok: (v: unknown) => v is T) => (x: unknown): Latest<T> | null => {
  const r = obj(x);
  return ok(r.v) ? { v: r.v, at: nat(r.at) } : null;
};
const isString = (v: unknown): v is string => typeof v === "string";
const isBool = (v: unknown): v is boolean => typeof v === "boolean";
const isAvatar = (v: unknown): v is string | null => v === null || (isString(v) && v.startsWith("data:image/"));

const readWord = (x: unknown): WordEntry => {
  const w = obj(x);
  return { last: isString(w.last) ? w.last : null, ...(isString(w.first) ? { first: w.first } : {}), how: w.how === "solo" || w.how === "token" || w.how === "revealed" ? w.how : null, seen: nat(w.seen), errors: nat(w.errors) };
};

const isIncident = (x: unknown): x is Incident => {
  const i = obj(x);
  return isString(i.day) && typeof i.slot === "number" && typeof i.at === "number" && isString(i.theme) && isString(i.status) && Object.hasOwn(STATUS_RANK, i.status) && Array.isArray(i.words);
};

function readHotfix(x: unknown): HotfixState | null {
  const r = obj(x);
  if (!isString(r.device)) return null;
  const s: HotfixState = {
    device: r.device,
    count: nat(r.count),
    patch: nat(r.patch),
    incidents: Array.isArray(r.incidents) ? r.incidents.filter(isIncident) : [],
    slots: strings(r.slots),
    hintSeen: r.hintSeen === true,
  };
  return mergeHotfix(s, s); // même mise en ordre qu'après une fusion
}

/** Le document relu, ou pourquoi il ne peut pas l'être : `newer` (jeu à mettre à jour) ou `broken`. */
export type ParsedSave = { status: "ok"; save: SaveDoc } | { status: "newer" | "broken" };

/** Relit une sauvegarde (serveur ou appareil) : ce qui est abîmé est ignoré, un format plus récent est refusé. */
export function parseSaveDoc(raw: unknown): ParsedSave {
  const r = obj(raw);
  if (typeof r.schema !== "number" || !Number.isInteger(r.schema) || r.schema < 1) return { status: "broken" };
  if (r.schema > SAVE_SCHEMA) return { status: "newer" };
  const c = obj(r.choices);
  const choices = Object.fromEntries(
    (
      [
        ["name", latestOf(isString)(c.name)],
        ["avatar", latestOf(isAvatar)(c.avatar)],
        ["look", latestOf(isString)(c.look)],
        ["autoLook", latestOf(isString)(c.autoLook)],
        ["vibrations", latestOf(isBool)(c.vibrations)],
        ["reducedMotion", latestOf(isBool)(c.reducedMotion)],
        ["hintsOff", latestOf(isBool)(c.hintsOff)],
        ["head", latestOf(isString)(c.head)],
      ] as const
    ).filter(([, v]) => v !== null),
  ) as Choices;
  const hints = obj(r.cardHints);
  const cards = parseCards(r.cards);
  const grids = mapOf(r.grids, (x) => {
    const g = obj(x), stars = Math.min(3, nat(g.stars));
    return { best: nat(g.best), stars, ...readWon(stars, g.won), plays: nat(g.plays) };
  });
  const save: SaveDoc = settleExams({
    schema: SAVE_SCHEMA,
    resets: nat(r.resets),
    grids,
    unlocked: mapOf(r.unlocked, strings),
    read: mapOf(r.read, strings),
    words: mapOf(r.words, readWord),
    grade: typeof r.grade === "number" && Number.isInteger(r.grade) ? Math.max(-1, r.grade) : -1,
    cards: r.schema < COUNTS_SCHEMA ? freezeCards(cards) : cards,
    counts: parseCounts(r.counts),
    cardHints: { hinted: hints.hinted === true, failNoted: hints.failNoted === true },
    hotfix: readHotfix(r.hotfix),
    seen: Object.fromEntries((Object.keys(emptySeen()) as (keyof SeenOnce)[]).map((k) => [k, strings(obj(r.seen)[k])])) as unknown as SeenOnce,
    ...(r.init === "done" || r.init === "skipped" ? { init: r.init } : {}),
    choices,
    headBy: mapOf(r.headBy, latestOf(isString)),
    history: r.schema < 2 ? legacyHistory(grids) : parseHistory(r.history),
    setup: parseSetup(r.setup),
    pending: mapOf(r.pending, (x) => {
      const p = obj(x);
      const save = p.save && typeof p.save === "object" && !Array.isArray(p.save) ? (p.save as Raw) : null;
      return save || p.save === null ? { at: nat(p.at), save } : null;
    }),
    exams: parseRefusals(r.exams),
    daily: parseDaily(r.daily),
  });
  return { status: "ok", save: r.schema < POINTS_SCHEMA ? withoutPoints(save) : save };
}
