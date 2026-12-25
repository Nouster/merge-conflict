// Notions débloquées : un mot validé (trouvé ou révélé) ou un merge final trouvé débloque sa fiche.
// Gardé dans le navigateur, à part de la progression (records, étoiles), et à part pour le site develop.
import { IS_DEVELOP } from "./env";
import { foundHere, notionId } from "./fiches";
import { unlockAll } from "./testmode";

const KEY = IS_DEVELOP ? "merge-conflict:develop:notions:v1" : "merge-conflict:notions:v1";

/** Thème → notions débloquées, sous leur identifiant commun aux langues (#526) : le mot français. */
type Unlocked = Record<string, string[]>;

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
  const id = notionId(theme, mot);
  const list = new Set(all[theme] ?? []);
  if (list.has(id)) return;
  list.add(id);
  all[theme] = [...list];
  try {
    localStorage.setItem(KEY, JSON.stringify(all));
  } catch {
    /* navigation privée : le jeu continue sans mémoriser */
  }
}

/** Découverte pour de vrai en jouant : seule cette liste compte pour le grade. */
export const isNotionFound = (theme: string, mot: string) => (read()[theme] ?? []).includes(notionId(theme, mot));
/** La fiche s'ouvre : découverte, ou mode test (#544). */
export const isNotionUnlocked = (theme: string, mot: string) => unlockAll() || isNotionFound(theme, mot);

/** Celles d'une branche, sans les notions qui n'existent que dans une autre langue. */
export const unlockedNotions = (theme: string) => foundHere(theme, read()[theme] ?? []);

/** Toutes les notions débloquées, par thème (#176 reprise de l'historique par mot). */
export const allUnlockedNotions = (): Record<string, string[]> => read();

/** git reset --hard : toutes les notions redeviennent verrouillées. */
export function resetNotions() {
  try {
    localStorage.removeItem(KEY);
    localStorage.removeItem(READ_KEY);
    localStorage.removeItem(FULL_KEY);
    localStorage.removeItem(HOME_KEY);
  } catch {
    /* navigation privée */
  }
}

// #435 Compteur vu à la dernière visite de l'accueil (carte « +N »).
export const HOME_KEY = IS_DEVELOP ? "merge-conflict:develop:notions-home:v1" : "merge-conflict:notions-home:v1";

// #169 Fiches lues : une notion débloquée mais jamais ouverte garde un point vert sur la page Notions.
const READ_KEY = IS_DEVELOP ? "merge-conflict:develop:notions-read:v1" : "merge-conflict:notions-read:v1";

function readSet(): Unlocked | null {
  try {
    const raw = localStorage.getItem(READ_KEY);
    if (raw === null) return null;
    const v = JSON.parse(raw) as unknown;
    return v && typeof v === "object" && !Array.isArray(v) ? (v as Unlocked) : {};
  } catch {
    return {};
  }
}

function writeRead(all: Unlocked) {
  try {
    localStorage.setItem(READ_KEY, JSON.stringify(all));
  } catch {
    /* navigation privée */
  }
}

/** Première visite avec cette fonction : les notions déjà débloquées comptent comme lues (pas de points partout). */
export function ensureReadState() {
  if (readSet() === null) writeRead(read());
}

export function markNotionRead(theme: string, mot: string) {
  const all = readSet() ?? read();
  const id = notionId(theme, mot);
  const list = new Set(all[theme] ?? []);
  if (list.has(id)) return;
  list.add(id);
  all[theme] = [...list];
  writeRead(all);
}

export const isNotionRead = (theme: string, mot: string) => ((readSet() ?? read())[theme] ?? []).includes(notionId(theme, mot));

// #169 Niveaux vus complets sur la page Notions : un niveau complété depuis la dernière visite brille une fois.
const FULL_KEY = IS_DEVELOP ? "merge-conflict:develop:notions-full:v1" : "merge-conflict:notions-full:v1";

/** Renvoie les niveaux (« poo-1 ») complets qui ne l'étaient pas à la dernière visite, et retient la liste actuelle. */
export function takeNewlyFullLevels(full: string[]): string[] {
  try {
    const raw = localStorage.getItem(FULL_KEY);
    localStorage.setItem(FULL_KEY, JSON.stringify(full));
    if (raw === null) return []; // première visite : rien à faire briller
    const before = new Set(JSON.parse(raw) as string[]);
    return full.filter((k) => !before.has(k));
  } catch {
    return [];
  }
}
