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
