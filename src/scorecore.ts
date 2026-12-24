// Barème des points, sans dépendance : lu par le jeu (config.ts) et par les scripts (bornes anti-triche, #347).

/** Barème */
export const SCORE = {
  wordBase: 50,
  perLetter: 10,
  combo: [1, 1, 1.5, 2, 2.5, 3], // multiplicateur selon le nombre de mots réussis d'affilée
  wordError: 50, // niveaux 2 et 3 : mot faux au commit (#443)
  mysteryBase: 300,
  mysteryEarlyMax: 700, // bonus maximal si le merge final est trouvé avec la grille vide
  mysteryWrong: 100,
  tokenLeft: 100,
  links: [0, 10, 25, 50, 100, 200, 300], // #481 bonus selon le nombre de mots déjà trouvés que le mot relie (6 au plus)
};

/** #481 Bonus de la cascade pour `n` liaisons ; le combo ne le multiplie pas. */
export const linkPoints = (n: number) => SCORE.links[Math.min(n, SCORE.links.length - 1)];

/** #481 Part du bonus portée par chaque explosion : 3 liaisons donnent 10, 15, 25. */
export const linkShares = (n: number) => Array.from({ length: n }, (_, i) => linkPoints(i + 1) - linkPoints(i));

/** #481 Liaisons d'un mot : ses cases partagées avec un mot que `counts` accepte, dans l'ordre des lettres. */
export function linksOf<W extends { cells: string[] }>(word: W, words: W[], counts: (w: W) => boolean): { cell: string; other: W }[] {
  return word.cells.flatMap((cell) => words.filter((w) => w !== word && counts(w) && w.cells.includes(cell)).map((other) => ({ cell, other })));
}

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

const cellsOf = (w: BoundsGrid["words"][number]) =>
  Array.from(w.answer, (_, i) => (w.dir === "across" ? `${w.row},${w.col + i}` : `${w.row + i},${w.col}`));

/** Score maximal : tous les mots au palier ×3 et reliés par tous leurs croisements (#481), merge final à vide, jetons et marge. */
export function maxScore(grid: BoundsGrid): number {
  const words = grid.words.reduce((n, w) => n + Math.round((SCORE.wordBase + SCORE.perLetter * w.answer.length) * MAX_COMBO), 0);
  const placed = grid.words.map((w) => ({ cells: cellsOf(w) }));
  const links = placed.reduce((n, w) => n + linkPoints(linksOf(w, placed, () => true).length), 0);
  return words + links + SCORE.mysteryBase + SCORE.mysteryEarlyMax + SLACK;
}

/** Durée minimale (ms) : nombre de cases distinctes × 150 ms + 5 s. */
export function minDuration(grid: BoundsGrid): number {
  const cells = new Set(grid.words.flatMap(cellsOf));
  return BASE_MS + MS_PER_CELL * cells.size;
}
