import BRANCHES from "./branches.json";
import { IS_DEVELOP } from "./env";
import type { Grid, LevelRules, Theme } from "./types";

export const LEVELS: LevelRules[] = [
  { level: 1, name: "Niveau 1", check: "letter", tokens: 3, summary: "Définitions directes. Quand tu valides un mot faux, les lettres à corriger s'affichent en rouge." },
  { level: 2, name: "Niveau 2", check: "word", tokens: 2, summary: "Définitions détournées. À la validation, tu sais seulement si le mot est juste ou faux." },
  { level: 3, name: "Niveau 3", check: "merge", tokens: 1, summary: "Définitions en code. Rien n'est vérifié avant ton « git merge », qui ne part qu'avec une grille entièrement remplie : les mots justes sont validés, les faux passent en conflit (−30 chacun). Corrige-les et relance un merge." },
];

/**
 * Branches (thèmes), lues aussi par les scripts de validation et par les tests.
 * Une branche « available: false » peut déjà avoir son contenu mergé : il reste invisible et injouable.
 * « preview: true » l'ouvre sur le site de test (/develop/) seulement, pour la tester avant de l'ouvrir aux joueurs.
 */
export const THEMES: Theme[] = (BRANCHES as Theme[]).map((t) => ({ ...t, available: t.available || (IS_DEVELOP && !!t.preview) }));
export const isOpen = (theme: string) => THEMES.some((t) => t.id === theme && t.available);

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

/** Paliers du combo (#127) : de plus en plus osé, du multiplicateur ×1.5 à ×3. */
export const COMBO_TIERS: Record<number, string> = { 1.5: "fast-forward", 2: "--amend", 2.5: "--no-verify", 3: "git push --force" };
/** Longueur de la jauge : la série qui mène au palier maximal. */
export const COMBO_MAX_STREAK = SCORE.combo.length - 1;
/** #128 Mots validés d'affilée au palier maximal (git push --force) pour gagner un jeton de debug. */
export const COMBO_TOKEN_WORDS = 2;

export const TOKEN_COST = { letter: 1, check: 1, word: 2 };

const modules = import.meta.glob<Grid>("./grids/*.json", { eager: true, import: "default" });
// Seules les grilles des branches ouvertes sont jouables
/** #260 Toutes les grilles des branches ouvertes, y compris les grilles 2 et suivantes d'un niveau. */
export const ALL_GRIDS: Grid[] = Object.values(modules)
  .filter((g) => isOpen(g.theme))
  .sort((a, b) => a.theme.localeCompare(b.theme) || a.level - b.level || (a.grid ?? 1) - (b.grid ?? 1));
/** La grille 1 de chaque niveau : celle que le jeu propose aujourd'hui (une seule grille par niveau). */
export const GRIDS: Grid[] = ALL_GRIDS.filter((g) => (g.grid ?? 1) === 1).sort((a, b) => a.id.localeCompare(b.id));
/** #260 Les grilles d'un niveau, dans l'ordre (grille 1 d'abord). */
export const gridsOf = (theme: string, level: number) => ALL_GRIDS.filter((g) => g.theme === theme && g.level === level);

export const gridFor = (theme: string, level: number) => GRIDS.find((g) => g.theme === theme && g.level === level);
/** #262 La grille `k` (1, 2, …) d'un niveau. */
export const gridAt = (theme: string, level: number, k = 1) => ALL_GRIDS.find((g) => g.theme === theme && g.level === level && (g.grid ?? 1) === k);
export const rulesFor = (level: number) => LEVELS.find((l) => l.level === level) ?? LEVELS[0];
