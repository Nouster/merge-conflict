// #176 Historique par mot, gardé dans le navigateur (à part pour le site develop). Rien ne l'affiche encore.
import { IS_DEVELOP } from "./env";
import { notionId } from "./fiches";
import { allUnlockedNotions } from "./notions";
import { migrate, record, type How, type WordHistory } from "./wordhistorycore";

const KEY = IS_DEVELOP ? "merge-conflict:develop:word-history:v1" : "merge-conflict:word-history:v1";

export function loadWordHistory(): WordHistory {
  try {
    const v = JSON.parse(localStorage.getItem(KEY) ?? "{}") as unknown;
    return v && typeof v === "object" && !Array.isArray(v) ? (v as WordHistory) : {};
  } catch {
    return {};
  }
}

function save(h: WordHistory) {
  try {
    localStorage.setItem(KEY, JSON.stringify(h));
  } catch {
    /* navigation privée : on ne garde rien */
  }
}

/** Au premier lancement avec l'historique : les mots déjà débloqués y entrent, au résultat inconnu. */
export function migrateWordHistory() {
  try {
    if (localStorage.getItem(KEY) !== null) return;
  } catch {
    return;
  }
  save(migrate({}, allUnlockedNotions()));
}

export function recordWord(theme: string, answer: string, how: How, errors: number, now = Date.now()) {
  save(record(loadWordHistory(), theme, notionId(theme, answer), how, errors, now));
}

/** git reset --hard : l'historique repart de zéro. */
export function resetWordHistory() {
  try {
    localStorage.setItem(KEY, "{}");
  } catch {
    /* navigation privée */
  }
}
