import { IS_DEVELOP } from "./env";
import { examId, examOf, parseRefusals, pauseIsOver, type ExamSave, type Refusals } from "./examcore";
import { testGrade } from "./testmode";
import { parseFolds, type Folds } from "./foldcore";
import { discover, parseKnown, type TrackId } from "./musiccore";
import type { Result } from "./types";
import { parseDuelNews, type DuelNews } from "./duelresultcore";
import { parseByTheme } from "./headcore";
import { withSave, withoutSave, type GameSave, type Saves } from "./savecore";
import { addGain, bestsOf, legacyHistory, parseHistory, seenAfterSync, type PointLine, type SeenBests } from "./pointscore";
import { enqueue, newClientId, parseQueue, type Run } from "./runcore";
import { stamp } from "./syncstate";

// Le site de test garde sa propre progression : elle ne se mélange pas à celle de la production.
const KEY = IS_DEVELOP ? "merge-conflict:develop:progress:v1" : "merge-conflict:progress:v1";

export interface Progress {
  [gridId: string]: { best: number; stars: number; plays: number };
}

export function loadProgress(): Progress {
  try {
    return JSON.parse(localStorage.getItem(KEY) ?? "{}") as Progress;
  } catch {
    return {};
  }
}

/** `duel` : l'adversaire, quand la partie répond à un défi. */
export function saveResult(gridId: string, r: Result, duel?: string): { newBest: boolean } {
  const p = loadProgress();
  const history = loadHistory(); // avant d'écrire le nouveau record : un ancien joueur garde l'ancien
  const prev = p[gridId];
  const newBest = !prev || r.score > prev.best;
  p[gridId] = {
    best: Math.max(prev?.best ?? 0, r.score),
    stars: Math.max(prev?.stars ?? 0, r.stars),
    plays: (prev?.plays ?? 0) + 1,
  };
  try {
    localStorage.setItem(KEY, JSON.stringify(p));
    saveHistory(addGain(history, { id: newClientId(), at: Date.now(), grid: gridId, score: r.score, prev: prev?.best, duel }));
  } catch {
    /* navigation privée : on ne garde rien */
  }
  return { newBest };
}

// #491 Historique des points, et records vus à la dernière visite de Stats
const HISTORY_KEY = IS_DEVELOP ? "merge-conflict:develop:points-history:v1" : "merge-conflict:points-history:v1";
const POINTS_SEEN_KEY = IS_DEVELOP ? "merge-conflict:develop:points-seen:v1" : "merge-conflict:points-seen:v1";

/** L'historique des points. Absent (joueur d'avant #491) : créé une seule fois avec les records déjà gagnés, tous déjà vus. */
export function loadHistory(): PointLine[] {
  try {
    const raw = localStorage.getItem(HISTORY_KEY);
    if (raw !== null) return parseHistory(JSON.parse(raw));
  } catch {
    return [];
  }
  const grids = loadProgress();
  const history = legacyHistory(grids);
  saveHistory(history);
  savePointsSeen(bestsOf(grids));
  return history;
}

export function saveHistory(history: PointLine[]) {
  try {
    localStorage.setItem(HISTORY_KEY, JSON.stringify(history));
  } catch {
    /* navigation privée */
  }
}

function loadPointsSeen(): SeenBests {
  try {
    return JSON.parse(localStorage.getItem(POINTS_SEEN_KEY) ?? "{}") as SeenBests;
  } catch {
    return {};
  }
}

function savePointsSeen(seen: SeenBests) {
  try {
    localStorage.setItem(POINTS_SEEN_KEY, JSON.stringify(seen));
  } catch {
    /* navigation privée */
  }
}

/** Visite de Stats : les records vus la dernière fois ; ceux de maintenant les remplacent. */
export function takePointsSeen(progress: Progress): SeenBests {
  loadHistory(); // premier passage avec #491 : rien de nouveau à montrer
  const seen = loadPointsSeen();
  savePointsSeen(bestsOf(progress));
  return seen;
}

/** Synchro : à appeler avant d'écrire la progression fusionnée. */
export function syncPointsSeen(after: Progress) {
  loadHistory();
  savePointsSeen(seenAfterSync(loadProgress(), after, loadPointsSeen()));
}

// HEAD : le dernier niveau lancé, affiché sur le git graph de l'accueil
const HEAD_KEY = IS_DEVELOP ? "merge-conflict:develop:head:v1" : "merge-conflict:head:v1";

// #319 Dernière grille jouée de chaque branche (pour changer de branche), et HEAD tel que l'accueil l'a montré (animation de déplacement)
const HEAD_BY_KEY = IS_DEVELOP ? "merge-conflict:develop:head-by:v1" : "merge-conflict:head-by:v1";
const HEAD_SHOWN_KEY = IS_DEVELOP ? "merge-conflict:develop:head-shown:v1" : "merge-conflict:head-shown:v1";

export function getHeadByTheme(): Record<string, string> {
  try {
    return parseByTheme(JSON.parse(localStorage.getItem(HEAD_BY_KEY) ?? "{}"));
  } catch {
    return {};
  }
}

/** HEAD montré par l'accueil la dernière fois, et le nouveau (« posKey ») : renvoie l'ancien. */
export function takeHeadShown(now: string): string | null {
  try {
    const was = localStorage.getItem(HEAD_SHOWN_KEY);
    localStorage.setItem(HEAD_SHOWN_KEY, now);
    return was;
  } catch {
    return null;
  }
}

// #671 Branches dont le départ du niveau 3 a déjà rappelé comment gagner des debugs ◆
const DEBUG_HINT_KEY = IS_DEVELOP ? "merge-conflict:develop:debug-hint:v1" : "merge-conflict:debug-hint:v1";

const debugHints = (): string[] => {
  try {
    const v: unknown = JSON.parse(localStorage.getItem(DEBUG_HINT_KEY) ?? "[]");
    return Array.isArray(v) ? v.filter((x): x is string => typeof x === "string") : [];
  } catch {
    return [];
  }
};

export const debugHintSeen = (theme: string) => debugHints().includes(theme);

export function markDebugHint(theme: string) {
  try {
    localStorage.setItem(DEBUG_HINT_KEY, JSON.stringify([...new Set([...debugHints(), theme])]));
  } catch {
    /* navigation privée */
  }
}

export function setHead(gridId: string, theme?: string) {
  try {
    if (theme) localStorage.setItem(HEAD_BY_KEY, JSON.stringify({ ...getHeadByTheme(), [theme]: gridId }));
    localStorage.setItem(HEAD_KEY, gridId);
    stamp("head");
    if (theme) stamp(`head:${theme}`);
  } catch {
    /* navigation privée */
  }
}

export function getHead(): string | null {
  try {
    return localStorage.getItem(HEAD_KEY);
  } catch {
    return null;
  }
}

// #273 Grilles quittées avant la fin : un état par grille, repris à la réouverture
const SAVES_KEY = IS_DEVELOP ? "merge-conflict:develop:grid-saves:v1" : "merge-conflict:grid-saves:v1";

function readSaves(): Saves {
  try {
    const raw = JSON.parse(localStorage.getItem(SAVES_KEY) ?? "{}");
    return raw && typeof raw === "object" && !Array.isArray(raw) ? (raw as Saves) : {};
  } catch {
    return {};
  }
}
function writeSaves(s: Saves) {
  try {
    if (Object.keys(s).length) localStorage.setItem(SAVES_KEY, JSON.stringify(s));
    else localStorage.removeItem(SAVES_KEY);
  } catch {
    /* navigation privée : on ne garde rien */
  }
}
// Date du dernier coup joué sur chaque grille en pause ; datée sans état : finie ou abandonnée (voir synccore, Paused)
const SAVES_AT_KEY = IS_DEVELOP ? "merge-conflict:develop:grid-saves-at:v1" : "merge-conflict:grid-saves-at:v1";

function readSavesAt(): Record<string, number> {
  try {
    const raw = JSON.parse(localStorage.getItem(SAVES_AT_KEY) ?? "{}");
    return raw && typeof raw === "object" && !Array.isArray(raw) ? (raw as Record<string, number>) : {};
  } catch {
    return {};
  }
}
function writeSavesAt(at: Record<string, number>) {
  try {
    localStorage.setItem(SAVES_AT_KEY, JSON.stringify(at));
  } catch {
    /* navigation privée */
  }
}

/** Les parties en pause de l'appareil, à envoyer au compte. */
export function collectPaused(): Record<string, { at: number; save: unknown }> {
  const saves = readSaves();
  const at = readSavesAt();
  const ids = [...new Set([...Object.keys(saves), ...Object.keys(at)])].filter((id) => !id.startsWith(TEST));
  return Object.fromEntries(ids.map((id) => [id, { at: at[id] ?? 0, save: saves[id] ?? null }]));
}

/** Écrit les parties en pause d'une sauvegarde fusionnée ; une grille absente du document ne bouge pas. */
export function applyPaused(pending: Record<string, { at: number; save: unknown }>) {
  let saves = readSaves();
  const at = readSavesAt();
  for (const [id, p] of Object.entries(pending)) {
    saves = p.save ? { ...saves, [id]: p.save } : withoutSave(saves, id);
    at[id] = p.at;
  }
  writeSaves(saves);
  writeSavesAt(at);
}

/** L'état gardé de cette grille (à valider avec parseSave), ou undefined. */
export const loadGridSave = (gridId: string): unknown => readSaves()[gridId];
/** `played` faux : rien de nouveau n'a été joué, la date du dernier coup reste. */
export function saveGridState(gridId: string, save: GameSave | ExamSave, played = true) {
  writeSaves(withSave(readSaves(), gridId, save));
  if (played) writeSavesAt({ ...readSavesAt(), [gridId]: Date.now() });
}
export function clearGridSave(gridId: string) {
  writeSaves(withoutSave(readSaves(), gridId));
  writeSavesAt({ ...readSavesAt(), [gridId]: Date.now() });
}

/** #405 Remise à zéro faite sur un autre appareil : les grilles entamées partent aussi. */
export function clearGridSaves() {
  writeSaves({});
  writeSavesAt({});
}

// #633 Barème des points en vigueur sur l'appareil : absent, les points gardés sont ceux d'un barème plus ancien
const POINTS_SCALE_KEY = IS_DEVELOP ? "merge-conflict:develop:points-scale:v1" : "merge-conflict:points-scale:v1";
export const POINTS_SCALE = 5;

/**
 * #633 Passage au barème v5, une seule fois par appareil : records, historique des points, classements en attente d'envoi
 * et grilles en pause repartent de zéro (les anciens records dépassent le nouveau maximum). Notions, grades, checks,
 * grilles finies et examens en pause restent. Rend vrai si le passage vient d'avoir lieu (les achats du Setup suivent, voir main.ts).
 */
export function resetPointsOnce(): boolean {
  try {
    if (localStorage.getItem(POINTS_SCALE_KEY) === String(POINTS_SCALE)) return false;
    const p = loadProgress();
    localStorage.setItem(KEY, JSON.stringify(Object.fromEntries(Object.entries(p).map(([id, g]) => [id, { ...g, best: 0 }]))));
    localStorage.setItem(HISTORY_KEY, "[]");
    localStorage.setItem(POINTS_SEEN_KEY, "{}");
    const kept = (id: string) => examOf(id) > 0 || id.startsWith(TEST);
    writeSaves(Object.fromEntries(Object.entries(readSaves()).filter(([id]) => kept(id))) as Saves);
    writeSavesAt(Object.fromEntries(Object.entries(readSavesAt()).filter(([id]) => kept(id))));
    localStorage.removeItem(RUNS_KEY);
    localStorage.setItem(POINTS_SCALE_KEY, String(POINTS_SCALE));
    return true;
  } catch {
    return false; // navigation privée
  }
}

// #550 Examens de promotion refusés. La clé existe dès la première visite avec les examens : son absence signale un joueur d'avant.
const EXAMS_KEY = IS_DEVELOP ? "merge-conflict:develop:exams:v1" : "merge-conflict:exams:v1";
/** #544 Grade imposé du mode test : ses examens restent à part de la progression et ne partent pas avec le compte. */
const TEST = "test-";
const TEST_EXAMS_KEY = "merge-conflict:develop:test-exams:v1";
const examsKey = () => (testGrade() === null ? EXAMS_KEY : TEST_EXAMS_KEY);
/** L'examen du grade `i` parmi les parties en pause. */
export const examSaveId = (i: number) => (testGrade() === null ? examId(i) : `${TEST}${examId(i)}`);

export const examsKnown = () => {
  try {
    return localStorage.getItem(EXAMS_KEY) !== null;
  } catch {
    return true;
  }
};
const readRefusals = (key: string): Refusals => {
  try {
    return parseRefusals(JSON.parse(localStorage.getItem(key) ?? "{}"));
  } catch {
    return {};
  }
};
const writeRefusals = (key: string, all: Refusals) => {
  try {
    localStorage.setItem(key, JSON.stringify(all));
  } catch {
    /* navigation privée */
  }
};
/** Les refus de la vraie progression, pour le compte. */
export const loadRefusals = () => readRefusals(EXAMS_KEY);
/** Les refus de la partie en cours (à part en mode test). */
export const currentRefusals = () => readRefusals(examsKey());
export const saveRefusals = (all: Refusals) => writeRefusals(examsKey(), all);

/** #567 Mode test, grade choisi : ses examens repartent de zéro (refus, attente et pauses), sans toucher à la vraie progression. */
export function resetTestExams() {
  try {
    localStorage.removeItem(TEST_EXAMS_KEY);
    localStorage.removeItem(EXAM_SHOWN_KEY);
  } catch {
    /* navigation privée */
  }
  writeSaves(Object.fromEntries(Object.entries(readSaves()).filter(([id]) => !id.startsWith(TEST))));
}

/** Refus d'une sauvegarde fusionnée ; les pauses d'examen qu'ils annulent (ou que le grade dépasse) partent de l'appareil. */
export function applyExams(all: Refusals, grade: number) {
  writeRefusals(EXAMS_KEY, all);
  const saves = readSaves();
  const over = Object.keys(saves).filter((id) => pauseIsOver(id, saves[id] as Record<string, unknown> | null, all, grade));
  if (over.length) writeSaves(Object.fromEntries(Object.entries(saves).filter(([id]) => !over.includes(id))));
}

// #550 Grilles gagnées que la carte d'attente a déjà montrées (« <grade>.<tentative>:<nombre> ») : seules les nouvelles s'animent
const EXAM_SHOWN_KEY = IS_DEVELOP ? "merge-conflict:develop:exam-shown:v1" : "merge-conflict:exam-shown:v1";

/** Le nombre montré la dernière fois pour cette tentative ; `now` le remplace. */
export function takeExamShown(attempt: string, now: number): number {
  try {
    const [a, n] = (localStorage.getItem(EXAM_SHOWN_KEY) ?? "").split(":");
    localStorage.setItem(EXAM_SHOWN_KEY, `${attempt}:${now}`);
    return a === attempt ? Math.min(Number(n) || 0, now) : 0;
  } catch {
    return now;
  }
}
export const examShown = (attempt: string): number => {
  try {
    const [a, n] = (localStorage.getItem(EXAM_SHOWN_KEY) ?? "").split(":");
    return a === attempt ? Number(n) || 0 : 0;
  } catch {
    return Infinity;
  }
};

// #347 Runs en attente d'envoi (hors ligne) : envoyés au retour du réseau
const RUNS_KEY = IS_DEVELOP ? "merge-conflict:develop:runs-queue:v1" : "merge-conflict:runs-queue:v1";
export function loadRunQueue(): Run[] {
  try {
    return parseQueue(JSON.parse(localStorage.getItem(RUNS_KEY) ?? "[]"));
  } catch {
    return [];
  }
}
export function saveRunQueue(queue: Run[]) {
  try {
    if (queue.length) localStorage.setItem(RUNS_KEY, JSON.stringify(queue));
    else localStorage.removeItem(RUNS_KEY);
  } catch {
    /* navigation privée */
  }
}
export const queueRun = (run: Run) => saveRunQueue(enqueue(loadRunQueue(), run));

// #374 Branches pliées du git graph (« thème → pliée »)
const FOLDS_KEY = IS_DEVELOP ? "merge-conflict:develop:folds:v1" : "merge-conflict:folds:v1";

export function loadFolds(): Folds {
  try {
    return parseFolds(JSON.parse(localStorage.getItem(FOLDS_KEY) ?? "{}"));
  } catch {
    return {};
  }
}

export function saveFolds(folds: Folds) {
  try {
    localStorage.setItem(FOLDS_KEY, JSON.stringify(folds));
  } catch {
    /* navigation privée */
  }
}

// #384 Résultats de défi : duels déjà vus, et la marque ✓ ✗ = laissée sur chaque grille du graph
const DUEL_NEWS_KEY = IS_DEVELOP ? "merge-conflict:develop:duel-news:v1" : "merge-conflict:duel-news:v1";

/** null : jamais enregistré (premier passage avec cette version, ou données en ligne supprimées). */
export function loadDuelNews(): DuelNews | null {
  try {
    return parseDuelNews(JSON.parse(localStorage.getItem(DUEL_NEWS_KEY) ?? "null"));
  } catch {
    return null;
  }
}

export function saveDuelNews(news: DuelNews | null) {
  try {
    if (news) localStorage.setItem(DUEL_NEWS_KEY, JSON.stringify(news));
    else localStorage.removeItem(DUEL_NEWS_KEY);
  } catch {
    /* navigation privée */
  }
}

/** git reset --hard : records, étoiles et HEAD effacés (le profil et les réglages restent). */
export function resetProgress() {
  try {
    localStorage.removeItem(KEY);
    localStorage.setItem(HISTORY_KEY, "[]");
    localStorage.setItem(POINTS_SEEN_KEY, "{}");
    localStorage.removeItem(HEAD_KEY);
    localStorage.removeItem(HEAD_BY_KEY);
    localStorage.removeItem(HEAD_SHOWN_KEY);
    localStorage.removeItem(DEBUG_HINT_KEY);
    localStorage.removeItem(SAVES_KEY);
    localStorage.removeItem(SAVES_AT_KEY);
    localStorage.setItem(EXAMS_KEY, "{}");
    localStorage.removeItem(EXAM_SHOWN_KEY);
    localStorage.removeItem(TRACKS_KEY);
    localStorage.removeItem(RUNS_KEY);
    localStorage.removeItem(FOLDS_KEY);
    localStorage.setItem(SEEN_KEY, "{}");
    // les marques partent avec la progression ; les duels déjà vus le restent, sinon ils reviendraient tous
    const news = loadDuelNews();
    if (news) saveDuelNews({ ...news, marks: {} });
  } catch {
    /* navigation privée */
  }
}

// #148 Ce que l'accueil a montré la dernière fois : le git graph anime les niveaux dont le résultat a changé depuis
const SEEN_KEY = IS_DEVELOP ? "merge-conflict:develop:home-seen:v1" : "merge-conflict:home-seen:v1";

/**
 * Les niveaux dont le résultat a changé (premier passage, plus de checks ou nouveau record) depuis le dernier accueil,
 * et la progression montrée ce jour-là. L'accueil courant devient la nouvelle référence.
 */
export function takeHomeChanges(progress: Progress): { just: string[]; before: Progress } {
  let seen: Progress | null = null;
  try {
    const raw = localStorage.getItem(SEEN_KEY);
    seen = raw ? (JSON.parse(raw) as Progress) : null;
    localStorage.setItem(SEEN_KEY, JSON.stringify(progress));
  } catch {
    return { just: [], before: progress };
  }
  if (!seen) return { just: [], before: progress }; // premier accueil avec cette fonction : rien à rejouer
  const just = Object.keys(progress).filter((id) => {
    const now = progress[id], before = seen![id];
    return !before || now.stars > before.stars || now.best > before.best;
  });
  return { just, before: seen };
}

// #221 Pistes découvertes : la première ouverture d'une branche révèle sa piste (effacé par git reset --hard)
const TRACKS_KEY = IS_DEVELOP ? "merge-conflict:develop:tracks:v1" : "merge-conflict:tracks:v1";

/** Ouvre une branche : renvoie sa piste si c'est la première fois, sinon null. */
export function discoverTrack(theme: string): TrackId | null {
  try {
    const { known, found } = discover(parseKnown(JSON.parse(localStorage.getItem(TRACKS_KEY) ?? "[]")), theme);
    if (found) localStorage.setItem(TRACKS_KEY, JSON.stringify(known));
    return found;
  } catch {
    return null;
  }
}
