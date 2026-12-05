import type { Grid, LevelRules, Theme } from "./types";

export const LEVELS: LevelRules[] = [
  { level: 1, name: "Niveau 1", check: "letter", tokens: 5, summary: "Définitions directes. Quand tu valides un mot faux, les lettres à corriger s'affichent en rouge." },
  { level: 2, name: "Niveau 2", check: "word", tokens: 3, summary: "Définitions détournées. À la validation, tu sais seulement si le mot est juste ou faux." },
  { level: 3, name: "Niveau 3", check: "merge", tokens: 2, summary: "Définitions en code. Rien n'est vérifié avant ton « git merge », qui ne part qu'avec une grille entièrement remplie : les mots justes sont validés, les faux passent en conflit (−30 chacun). Corrige-les et relance un merge." },
];

export const THEMES: Theme[] = [
  { id: "poo", name: "Programmation orientée objet", short: "POO", branch: "feature/poo", available: true },
  { id: "git", name: "Git & versioning", short: "Git", branch: "feature/git", available: false },
  { id: "sql", name: "Bases de données & SQL", short: "SQL", branch: "feature/sql", available: false },
  { id: "patterns", name: "Design patterns", short: "Patterns", branch: "feature/patterns", available: false },
  { id: "tests", name: "Tests & qualité", short: "Tests", branch: "feature/tests", available: false },
  { id: "devops", name: "DevOps & CI/CD", short: "DevOps", branch: "feature/devops", available: false },
];

/** Barème */
export const SCORE = {
  wordBase: 50,
  perLetter: 10,
  combo: [1, 1, 1.5, 2, 2.5, 3], // multiplicateur selon le nombre de mots réussis d'affilée
  wordError: 20, // niveau 2 : mot complet mais faux
  mergeConflict: 30, // niveau 3 : chaque mot faux au moment du merge
  mysteryBase: 300,
  mysteryEarlyMax: 700, // bonus maximal si le merge final est trouvé avec la grille vide
  mysteryWrong: 100,
  tokenLeft: 100,
};

export const TOKEN_COST = { letter: 1, check: 1, word: 2 };

const modules = import.meta.glob<Grid>("./grids/*.json", { eager: true, import: "default" });
export const GRIDS: Grid[] = Object.values(modules).sort((a, b) => a.id.localeCompare(b.id));

export const gridFor = (theme: string, level: number) => GRIDS.find((g) => g.theme === theme && g.level === level);
export const rulesFor = (level: number) => LEVELS.find((l) => l.level === level) ?? LEVELS[0];
