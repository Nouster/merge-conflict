import BRANCHES from "./branches.json";
import { IS_DEVELOP } from "./env";
import { LANG, OPEN_LANGS } from "./lang";
import { gridLang } from "./langcore";
import { SCORE, maxScore } from "./scorecore";
import type { Grid, LevelRules, Theme } from "./types";

export const LEVELS: LevelRules[] = [
  { level: 1, name: "Niveau 1", check: "letter", tokens: 3, penalty: 0, linter: false, summary: "Définitions directes. Au commit, les lettres fausses passent en rouge. Aucun point retiré, mais le combo repart à zéro." },
  { level: 2, name: "Niveau 2", check: "letter", tokens: 2, penalty: SCORE.wordError, linter: true, summary: `Définitions détournées. Au commit, les lettres fausses passent en rouge. Mot faux : −${SCORE.wordError} et combo à zéro.` },
  { level: 3, name: "Niveau 3", check: "word", tokens: 1, penalty: SCORE.wordError, linter: true, summary: `Définitions en code. Au commit, juste ou faux, sans détail. Mot faux : −${SCORE.wordError} et combo à zéro. Pour voir les lettres : le linter.` },
];

// #526 Le français à la racine, les autres langues dans leur dossier (./grids/en/en-git-1.json)
const modules = import.meta.glob<Grid>(["./grids/*.json", "./grids/*/*.json"], { eager: true, import: "default" });
/** Les grilles de toutes les langues ouvertes. */
const EVERY_LANG = new Map(Object.values(modules).filter((g) => OPEN_LANGS.some((l) => l === gridLang(g.id))).map((g) => [g.id, g]));
/** #526 Score maximal d'une grille, dans n'importe quelle langue ouverte ; undefined si elle est inconnue. */
export const gridMax = (id: string): number | undefined => {
  const g = EVERY_LANG.get(id);
  return g && maxScore(g);
};

/**
 * Branches (thèmes), lues aussi par les scripts de validation et par les tests.
 * Une branche « available: false » peut déjà avoir son contenu mergé : il reste invisible et injouable.
 * « preview: true » l'ouvre sur le site de test (/develop/) seulement, pour la tester avant de l'ouvrir aux joueurs.
 * #526 Dans une langue où elle n'a pas encore de grille, une branche ouverte reste fermée (« bientôt »).
 */
const opened = (BRANCHES as Theme[]).filter((t) => t.available || (IS_DEVELOP && !!t.preview)).map((t) => t.id);
const inLang = new Set([...EVERY_LANG.values()].filter((g) => gridLang(g.id) === LANG).map((g) => g.theme));
export const THEMES: Theme[] = (BRANCHES as Theme[]).map((t) => ({ ...t, available: opened.includes(t.id) && inLang.has(t.id) }));
/** #526 Les branches ouvertes, quelle que soit la langue : leurs notions comptent toutes pour les grades. */
export const OPEN_THEMES: readonly string[] = opened;
export const isOpen = (theme: string) => THEMES.some((t) => t.id === theme && t.available);

/** Barème (défini dans scorecore.ts : lu aussi par les scripts, sans navigateur) */
export { SCORE };

/** Paliers du combo (#127) : de plus en plus osé, du multiplicateur ×1.5 à ×3. */
export const COMBO_TIERS: Record<number, string> = { 1.5: "fast-forward", 2: "--amend", 2.5: "--no-verify", 3: "git push --force" };
/** Longueur de la jauge : la série qui mène au palier maximal. */
export const COMBO_MAX_STREAK = SCORE.combo.length - 1;
/** #128 Mots validés d'affilée au palier maximal (git push --force) pour gagner un jeton de debug. */
export const COMBO_TOKEN_WORDS = 2;

export const TOKEN_COST = { letter: 1, word: 2 };

// Seules les grilles des branches ouvertes sont jouables
/** #260 Toutes les grilles des branches ouvertes dans la langue courante, y compris les grilles 2 et suivantes d'un niveau. */
export const ALL_GRIDS: Grid[] = [...EVERY_LANG.values()]
  .filter((g) => gridLang(g.id) === LANG && isOpen(g.theme))
  .sort((a, b) => a.theme.localeCompare(b.theme) || a.level - b.level || (a.grid ?? 1) - (b.grid ?? 1));
/** La grille 1 de chaque niveau : celle que le jeu propose aujourd'hui (une seule grille par niveau). */
export const GRIDS: Grid[] = ALL_GRIDS.filter((g) => (g.grid ?? 1) === 1).sort((a, b) => a.id.localeCompare(b.id));
/** #260 Les grilles d'un niveau, dans l'ordre (grille 1 d'abord). */
export const gridsOf = (theme: string, level: number) => ALL_GRIDS.filter((g) => g.theme === theme && g.level === level);

export const gridFor = (theme: string, level: number) => GRIDS.find((g) => g.theme === theme && g.level === level);
/** #262 La grille `k` (1, 2, …) d'un niveau. */
export const gridAt = (theme: string, level: number, k = 1) => ALL_GRIDS.find((g) => g.theme === theme && g.level === level && (g.grid ?? 1) === k);
export const rulesFor = (level: number) => LEVELS.find((l) => l.level === level) ?? LEVELS[0];
