// #544 Mode test du site develop : tout débloquer, sans rien écrire dans la progression.
// En production IS_DEVELOP vaut false au build : l'interrupteur et ses effets n'existent pas.
import { IS_DEVELOP } from "./env";
import { levelUnlocked, type LevelInfo } from "./levelcore";

const KEY = "merge-conflict:develop:unlock-all:v1";

export function unlockAll(): boolean {
  if (!IS_DEVELOP) return false;
  try {
    return localStorage.getItem(KEY) === "1";
  } catch {
    return false;
  }
}

export function setUnlockAll(on: boolean) {
  if (!IS_DEVELOP) return;
  try {
    if (on) localStorage.setItem(KEY, "1");
    else localStorage.removeItem(KEY);
  } catch {
    /* navigation privée */
  }
}

/** Le niveau est jouable : règle du jeu, ou mode test. */
export const canPlayLevel = (prev: LevelInfo | null, own: LevelInfo) => unlockAll() || levelUnlocked(prev, own);
