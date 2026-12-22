import { IS_DEVELOP } from "./env";
import { parseFolds, type Folds } from "./foldcore";
import { discover, parseKnown, type TrackId } from "./musiccore";
import type { Result } from "./types";
import { parseDuelNews, type DuelNews } from "./duelresultcore";
import { parseByTheme } from "./headcore";
import { withSave, withoutSave, type GameSave, type Saves } from "./savecore";
import { enqueue, parseQueue, type Run } from "./runcore";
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

export function saveResult(gridId: string, r: Result): { newBest: boolean } {
  const p = loadProgress();
  const prev = p[gridId];
  const newBest = !prev || r.score > prev.best;
  p[gridId] = {
    best: Math.max(prev?.best ?? 0, r.score),
    stars: Math.max(prev?.stars ?? 0, r.stars),
    plays: (prev?.plays ?? 0) + 1,
  };
  try {
    localStorage.setItem(KEY, JSON.stringify(p));
  } catch {
    /* navigation privée : on ne garde rien */
  }
  return { newBest };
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
/** L'état gardé de cette grille (à valider avec parseSave), ou undefined. */
export const loadGridSave = (gridId: string): unknown => readSaves()[gridId];
export const saveGridState = (gridId: string, save: GameSave) => writeSaves(withSave(readSaves(), gridId, save));
export const clearGridSave = (gridId: string) => {
  const s = readSaves();
  if (gridId in s) writeSaves(withoutSave(s, gridId));
};

/** #405 Remise à zéro faite sur un autre appareil : les grilles entamées partent aussi. */
export const clearGridSaves = () => writeSaves({});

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
    localStorage.removeItem(HEAD_KEY);
    localStorage.removeItem(HEAD_BY_KEY);
    localStorage.removeItem(HEAD_SHOWN_KEY);
    localStorage.removeItem(SAVES_KEY);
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
