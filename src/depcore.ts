// #585 Cherry-pick : les règles, sans navigateur. Un mot trouvé au combo ×3 offre une lettre à un mot lié
// (le « voir aussi » de sa fiche) pas encore trouvé, et qui ne le croise pas.
export const CHERRY_COMBO = 3;
export const CHERRY_MAX = 3;

export interface DepWord {
  answer: string;
  cells: string[];
  solved: boolean;
}

export interface Pick<W> {
  word: W;
  cell: string;
  letter: string;
}

/**
 * La lettre offerte, ou rien. `open` : la case est encore à remplir par le joueur. Les mots liés sont essayés dans
 * l'ordre de la fiche ; la lettre commune avec le mot trouvé passe devant, puis une case vide ou fausse.
 */
export function cherryPick<W extends DepWord>(
  source: DepWord,
  words: W[],
  related: readonly string[],
  opts: { combo: number; given: number; open(cell: string): boolean; answerAt(cell: string): string; valueAt(cell: string): string },
): Pick<W> | null {
  if (opts.combo < CHERRY_COMBO || opts.given >= CHERRY_MAX) return null;
  for (const mot of related) {
    const word = words.find((w) => w.answer === mot);
    if (!word || word.solved || word.cells.some((c) => source.cells.includes(c))) continue;
    const free = word.cells.filter((c) => opts.open(c));
    const shared = free.filter((c) => source.answer.includes(opts.answerAt(c)));
    const rank = (list: string[]) => list.find((c) => opts.valueAt(c) !== opts.answerAt(c)) ?? list[0];
    const cell = rank(shared) ?? rank(free);
    if (cell) return { word, cell, letter: opts.answerAt(cell) };
  }
  return null;
}
