// Croisements d'une grille, sans navigateur : lus par les mots à trous, la composition des grilles et les tests.
import type { Grid } from "./types";

/** Pour chaque mot, les mots qui le croisent, dans l'ordre de ses cases. */
export function crossings(words: Grid["words"]): number[][] {
  const cells = words.map((w) => [...w.answer].map((_, i) => (w.dir === "across" ? `${w.row},${w.col + i}` : `${w.row + i},${w.col}`)));
  return cells.map((own, a) => own.flatMap((c) => cells.flatMap((other, b) => (b !== a && other.includes(c) ? [b] : []))));
}
