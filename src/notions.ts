// Notions débloquées : un mot validé (trouvé ou révélé) ou un merge final trouvé débloque sa fiche.
// Gardé dans le navigateur, à part de la progression (records, étoiles), et à part pour le site develop.
import { IS_DEVELOP } from "./env";

const KEY = IS_DEVELOP ? "merge-conflict:develop:notions:v1" : "merge-conflict:notions:v1";

type Unlocked = Record<string, string[]>; // thème → mots débloqués

function read(): Unlocked {
  try {
    const v = JSON.parse(localStorage.getItem(KEY) ?? "{}") as unknown;
    return v && typeof v === "object" && !Array.isArray(v) ? (v as Unlocked) : {};
  } catch {
    return {};
  }
}

export function unlockNotion(theme: string, mot: string) {
  const all = read();
  const list = new Set(all[theme] ?? []);
  if (list.has(mot)) return;
  list.add(mot);
  all[theme] = [...list];
  try {
    localStorage.setItem(KEY, JSON.stringify(all));
  } catch {
    /* navigation privée : le jeu continue sans mémoriser */
  }
}

export const isNotionUnlocked = (theme: string, mot: string) => (read()[theme] ?? []).includes(mot);

export const unlockedNotions = (theme: string) => [...(read()[theme] ?? [])];

/** git reset --hard : toutes les notions redeviennent verrouillées. */
export function resetNotions() {
  try {
    localStorage.removeItem(KEY);
  } catch {
    /* navigation privée */
  }
}
