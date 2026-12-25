// #544 Mode test du site develop : tout débloquer, sans rien écrire dans la progression.
// En production IS_DEVELOP vaut false au build : l'interrupteur et ses effets n'existent pas.
import { IS_DEVELOP } from "./env";
import { levelUnlocked, type LevelInfo } from "./levelcore";

export type TestFlag = "unlock-all" | "infinite-points" | "infinite-tokens" | "game-tools";
const key = (name: string) => `merge-conflict:develop:${name}:v1`;

function read(name: string): string | null {
  if (!IS_DEVELOP) return null;
  try {
    return localStorage.getItem(key(name));
  } catch {
    return null;
  }
}

function write(name: string, value: string | null) {
  if (!IS_DEVELOP) return;
  try {
    if (value === null) localStorage.removeItem(key(name));
    else localStorage.setItem(key(name), value);
  } catch {
    /* navigation privée */
  }
}

export const testFlag = (f: TestFlag) => read(f) === "1";
export const setTestFlag = (f: TestFlag, on: boolean) => write(f, on ? "1" : null);
export const unlockAll = () => testFlag("unlock-all");

/** Grade imposé (indice dans GRADES), ou null : le grade se calcule comme d'habitude. */
export function testGrade(): number | null {
  const v = read("test-grade");
  return v === null ? null : Number(v);
}
export const setTestGrade = (i: number | null) => write("test-grade", i === null ? null : String(i));

/** Le niveau est jouable : règle du jeu, ou mode test. */
export const canPlayLevel = (prev: LevelInfo | null, own: LevelInfo) => unlockAll() || levelUnlocked(prev, own);
