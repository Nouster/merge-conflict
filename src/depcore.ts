// #585 #655 Cherry-pick : les règles, sans navigateur. Chaque mot trouvé sans joker offre une lettre à un autre mot,
// et trois quand le combo atteint ×3.
import { SCORE } from "./scorecore.ts";

/** Lettres offertes au plus dans un même mot. */
export const GIFTS_PER_WORD = 2;
/** Lettres qui partent quand le combo atteint son palier maximal. */
export const BURST = 3;
/** Longueur de la série qui déclenche la rafale. */
export const BURST_STREAK = SCORE.combo.length - 1;

export const giftsFor = (streak: number) => (streak === BURST_STREAK ? BURST : 1);

/** Hauteur de la note d'arrivée (demi-tons) : une marche par palier du combo ; dans une rafale, chaque lettre monte encore. */
const STEPS = [0, 0, 2, 4, 7, 9];
export const arrivalPitch = (streak: number, rank = 0) => STEPS[Math.min(streak, STEPS.length - 1)] + [0, 3, 7][rank];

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

/** Ce que les règles demandent à la grille. */
export interface DepBoard {
  valueAt(cell: string): string;
  answerAt(cell: string): string;
  golden(cell: string): boolean;
  /** Lettre offerte par un cherry-pick. */
  gift(cell: string): boolean;
  /** Lettre posée au départ (#652). */
  given(cell: string): boolean;
  /** La case est à l'écran. */
  visible(cell: string): boolean;
}

const missing = (w: DepWord, b: DepBoard) => w.cells.filter((c) => !b.valueAt(c));

const middle = (w: DepWord) => {
  const [r, c] = w.cells[0].split(",").map(Number), [r2, c2] = w.cells[w.cells.length - 1].split(",").map(Number);
  return [(r + r2) / 2, (c + c2) / 2];
};

/**
 * La lettre offerte, ou rien : la première case libre du mot choisi. Un mot à l'écran passe devant, puis un mot lié
 * (le « voir aussi » de la fiche), puis le moins aidé, puis le plus proche. Jamais la dernière lettre d'un mot,
 * jamais une case dorée, jamais un mot qui croise celui qu'on vient de trouver. `words` : tous les mots de la grille ;
 * `barred` : ceux qui ne reçoivent rien (mot verrouillé, mots déjà servis par la même rafale).
 */
export function cherryPick<W extends DepWord>(source: DepWord, words: W[], related: readonly string[], b: DepBoard, barred: (w: W) => boolean = () => false): Pick<W> | null {
  const [r, c] = middle(source);
  const closed = words.filter((w) => !w.solved && barred(w));
  const free = (w: W) =>
    w.cells.find(
      (cell) => !b.valueAt(cell) && !b.golden(cell) && words.every((x) => x.solved || !x.cells.includes(cell) || (missing(x, b).length > 1 && !closed.includes(x))),
    );
  const list = words.flatMap((word) => {
    if (word.solved || closed.includes(word) || word.cells.some((x) => source.cells.includes(x))) return [];
    const gifts = word.cells.filter((x) => b.gift(x)).length;
    const cell = gifts < GIFTS_PER_WORD ? free(word) : undefined;
    if (!cell) return [];
    const [y, x] = middle(word), link = related.indexOf(word.answer);
    const helped = gifts + (word.cells.some((k) => b.given(k)) ? 1 : 0);
    return [{ word, cell, order: [b.visible(cell) ? 0 : 1, link < 0 ? related.length : link, helped, Math.hypot(y - r, x - c)] }];
  });
  list.sort((p, q) => p.order.map((v, i) => v - q.order[i]).find((d) => d) ?? 0);
  return list.length ? { word: list[0].word, cell: list[0].cell, letter: b.answerAt(list[0].cell) } : null;
}

/** Les mots qui passent par cette case et n'ont plus qu'une case vide. */
export const almostDone = <W extends DepWord>(words: W[], cell: string, b: { valueAt(cell: string): string }): W[] => words.filter((w) => !w.solved && w.cells.includes(cell) && w.cells.filter((c) => !b.valueAt(c)).length === 1);
