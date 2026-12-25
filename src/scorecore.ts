// Barème des points, sans dépendance : lu par le jeu (config.ts) et par les scripts (bornes anti-triche, #347).

/** Barème (v4, #497) : 1 ◆ vaut 200 points partout, le combo multiplie tout ce qui se joue mot par mot. */
export const SCORE = {
  levelBase: [50, 80, 110], // #497 base d'un mot aux niveaux 1, 2 et 3 : un niveau plus dur rapporte plus
  perLetter: 10,
  combo: [1, 1, 1.5, 2, 2.5, 3], // multiplicateur selon le nombre de mots réussis d'affilée
  wordError: 100, // niveaux 2 et 3 : mot faux au commit (#443)
  mysteryBase: 2500, // #497 toujours plus qu'un mot, même trouvé en dernier
  mysteryEarlyMax: 1500, // bonus maximal si le merge final est trouvé avec la grille vide
  mysteryWrong: 200,
  tokenLeft: 200, // un ◆ gardé à la fin, la série tenue, la base du linter
  links: [0, 20, 60, 120, 200, 300, 420], // #481 #497 bonus selon le nombre de mots déjà trouvés que le mot relie (6 au plus), × combo
};

/** #497 Points d'un mot de `length` lettres au niveau `level`, avant le combo. */
export const wordBase = (length: number, level: number) => SCORE.levelBase[Math.min(Math.max(level, 1), SCORE.levelBase.length) - 1] + SCORE.perLetter * length;

/** #481 Bonus de la cascade pour `n` liaisons, avant le combo. */
export const linkPoints = (n: number) => SCORE.links[Math.min(n, SCORE.links.length - 1)];

/** #497 Bonus de la cascade pour `n` liaisons, au combo `mult` du mot. */
export const cascadePoints = (n: number, mult = 1) => Math.round(linkPoints(n) * mult);

/** #481 #497 Part du bonus portée par chaque explosion, au combo `mult` : 3 liaisons à ×1 donnent 20, 40, 60. */
export const linkShares = (n: number, mult = 1) => Array.from({ length: n }, (_, i) => cascadePoints(i + 1, mult) - cascadePoints(i, mult));

/** #481 Liaisons d'un mot : ses cases partagées avec un mot que `counts` accepte, dans l'ordre des lettres. */
export function linksOf<W extends { cells: string[] }>(word: W, words: W[], counts: (w: W) => boolean): { cell: string; other: W }[] {
  return word.cells.flatMap((cell) => words.filter((w) => w !== word && counts(w) && w.cells.includes(cell)).map((other) => ({ cell, other })));
}

// ── #347 Bornes de plausibilité d'une grille, vérifiées par le serveur (supabase submit_run) ──

/** Version du barème d'une grille côté serveur : à augmenter si le contenu d'une grille change ses points. */
export const GRID_VERSION = 2; // #497 barème v4

/** Plafond du multiplicateur de combo. */
const MAX_COMBO = Math.max(...SCORE.combo);
/** Jetons en main au plus (comme TOKEN_CAP de tokencore.ts). */
const MAX_TOKENS = 5;
/** Mots à ×3 tenus pour une récompense de série (comme COMBO_TOKEN_WORDS de config.ts). */
const SERIES_WORDS = 2;
/** Durée plancher : une grille ne se joue pas plus vite qu'une frappe soutenue de 150 ms par case, plus 5 s de lecture. */
const MS_PER_CELL = 150;
const BASE_MS = 5000;

interface BoundsGrid {
  level: number;
  words: { answer: string; row: number; col: number; dir: string }[];
}

const cellsOf = (w: BoundsGrid["words"][number]) =>
  Array.from(w.answer, (_, i) => (w.dir === "across" ? `${w.row},${w.col + i}` : `${w.row + i},${w.col}`));

/** #497 Gain maximal d'un mot : palier ×3, relié à tous les mots qu'il croise, avec une récompense de série. Toujours sous le merge final. */
export function maxWordGain(grid: BoundsGrid, index: number): number {
  const placed = grid.words.map((w) => ({ cells: cellsOf(w) }));
  const w = grid.words[index];
  return Math.round(wordBase(w.answer.length, grid.level) * MAX_COMBO) + cascadePoints(linksOf(placed[index], placed, () => true).length, MAX_COMBO) + SCORE.tokenLeft;
}

/**
 * Score maximal, sans marge (#497) : tous les mots au palier ×3 et reliés par tous leurs croisements (#481), merge final à vide,
 * 5 ◆ gardés et toutes les récompenses de série possibles. Une vraie partie fait toujours moins.
 */
export function maxScore(grid: BoundsGrid): number {
  const words = grid.words.reduce((n, w) => n + Math.round(wordBase(w.answer.length, grid.level) * MAX_COMBO), 0);
  const placed = grid.words.map((w) => ({ cells: cellsOf(w) }));
  const links = placed.reduce((n, w) => n + cascadePoints(linksOf(w, placed, () => true).length, MAX_COMBO), 0);
  // ×3 dès le 5e mot d'affilée, puis une récompense tous les 2 mots : un ◆ (compté dans les 5 gardés) ou 200 points
  const atMax = Math.max(0, grid.words.length - SCORE.combo.indexOf(MAX_COMBO) + 1);
  const series = Math.floor(atMax / SERIES_WORDS) * SCORE.tokenLeft;
  return words + links + SCORE.mysteryBase + SCORE.mysteryEarlyMax + MAX_TOKENS * SCORE.tokenLeft + series;
}

/** Durée minimale (ms) : nombre de cases distinctes × 150 ms + 5 s. */
export function minDuration(grid: BoundsGrid): number {
  const cells = new Set(grid.words.flatMap(cellsOf));
  return BASE_MS + MS_PER_CELL * cells.size;
}
