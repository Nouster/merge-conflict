export type Dir = "across" | "down";

export interface Word {
  number: number;
  dir: Dir;
  row: number;
  col: number;
  answer: string;
  clue: string;
  fact: string;
  /** #550 Examens : branche d'origine du mot (les mots viennent de plusieurs branches). */
  theme?: string;
  /** #177 Définitions alternatives, montrées en examen à la place de la définition d'origine. */
  alt?: string[];
  /** #206 Notion souvent confondue avec celle-ci, et la bulle hint: à montrer après une erreur. */
  confusion?: { with: string; hint: string };
}

/** Mot verrouillé (docs/mot-verrouille.md) : indices, dans `words`, du mot et de tous ceux qui le croisent. */
export interface GridLock {
  word: number;
  keys: number[];
}

export interface Grid {
  id: string;
  theme: string;
  level: number;
  /** #260 Numéro de la grille dans son niveau (absent : grille 1). */
  grid?: number;
  title: string;
  /** #514 Nom de branche de la grille (« feat/fondations ») : push, pull request, écran de fin. */
  branch?: string;
  width: number;
  height: number;
  mystery: { answer: string; clue: string; fact: string; cells: [number, number][] };
  words: Word[];
  /** Grilles 3, 4 et 5 du niveau 1 seulement. */
  lock?: GridLock;
}

/** Ce que montre un commit faux : les lettres fausses en rouge, ou seulement que le mot est faux. */
export type CheckMode = "letter" | "word";

export interface LevelRules {
  level: number;
  name: string;
  check: CheckMode;
  tokens: number;
  /** #443 Points perdus à chaque mot faux. */
  penalty: number;
  /** #443 Linter proposé dans le panneau « Debug ◆ ». */
  linter: boolean;
  summary: string;
}

export interface Theme {
  id: string;
  name: string;
  short: string;
  branch: string;
  available: boolean;
  /** Branche en préparation : jouable sur le site de test (/develop/) seulement, invisible en production. */
  preview?: boolean;
  /** Couleur de la branche dans le git graph de l'accueil. */
  color: string;
  /** #720 Seconde couleur, optionnelle : la branche se dégrade de `color` à `color2`. */
  color2?: string;
}

export interface Result {
  score: number;
  stars: number;
  /** #692 Lesquels des 3 checks (voir checkcore.ts). */
  won: number;
  errors: number;
  tokensLeft: number;
  mysteryEarly: boolean;
  /** Plus longue série de mots validés d'affilée (#131). */
  bestStreak: number;
  /** #347 Durée de la partie, heure du merge final et heure de chaque mot trouvé (ms depuis le début) : envoyés au classement. */
  durationMs?: number;
  mysteryMs?: number;
  wordTimesMs?: number[];
}
