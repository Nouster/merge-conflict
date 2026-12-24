// #481 Mots d'une grille avec leurs cases, pour les tests de la cascade et des bornes de score.
export const placedWords = (g) =>
  g.words.map((w) => ({ answer: w.answer, cells: [...w.answer].map((_, i) => (w.dir === "across" ? `${w.row},${w.col + i}` : `${w.row + i},${w.col}`)) }));
