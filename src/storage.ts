import { IS_DEVELOP } from "./env";
import type { Result } from "./types";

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

export function setHead(gridId: string) {
  try {
    localStorage.setItem(HEAD_KEY, gridId);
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

/** git reset --hard : records, étoiles et HEAD effacés (le profil et les réglages restent). */
export function resetProgress() {
  try {
    localStorage.removeItem(KEY);
    localStorage.removeItem(HEAD_KEY);
  } catch {
    /* navigation privée */
  }
}
