// Barème des points, sans dépendance : lu par le jeu (config.ts) et par les scripts (bornes anti-triche, #347).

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

// ── #347 Bornes de plausibilité d'une grille, vérifiées par le serveur (supabase submit_run) ──

/** Version du barème d'une grille côté serveur : à augmenter si le contenu d'une grille change ses points. */
export const GRID_VERSION = 1;

/** Plafond du multiplicateur de combo. */
const MAX_COMBO = Math.max(...SCORE.combo);
/** Jetons restants (5 au plus en main) et bonus de jetons de combo ou en trop : large marge, le but est d'écarter l'impossible. */
const SLACK = 5 * SCORE.tokenLeft + 2000;
/** Durée plancher : une grille ne se joue pas plus vite qu'une frappe soutenue de 150 ms par case, plus 5 s de lecture. */
const MS_PER_CELL = 150;
const BASE_MS = 5000;

interface BoundsGrid {
  words: { answer: string; row: number; col: number; dir: string }[];
}

/** Score maximal : tous les mots au palier ×3, merge final à vide, jetons et marge. */
export function maxScore(grid: BoundsGrid): number {
  const words = grid.words.reduce((n, w) => n + Math.round((SCORE.wordBase + SCORE.perLetter * w.answer.length) * MAX_COMBO), 0);
  return words + SCORE.mysteryBase + SCORE.mysteryEarlyMax + SLACK;
}

/** Durée minimale (ms) : nombre de cases distinctes × 150 ms + 5 s. */
export function minDuration(grid: BoundsGrid): number {
  const cells = new Set<string>();
  for (const w of grid.words) {
    for (let i = 0; i < w.answer.length; i++) cells.add(w.dir === "across" ? `${w.row},${w.col + i}` : `${w.row + i},${w.col}`);
  }
  return BASE_MS + MS_PER_CELL * cells.size;
}
