// #826 Score maximal d'une grille : le meilleur ordre des mots trouvé, avec les règles du jeu (scorecore.ts, tokencore.ts).
// À ne pas confondre avec maxScore(), la borne anti-triche du serveur, plus haute.
import { createHash } from "node:crypto";
import { SCORE, SERIES_WORDS, cascadePoints, linksOf, wordBase } from "../../src/scorecore.ts";
import { GOAL, TOKEN_CAP, TOKEN_POINTS, seriesStep } from "../../src/tokencore.ts";

const cellsOf = (w) => Array.from(w.answer, (_, i) => (w.dir === "across" ? `${w.row},${w.col + i}` : `${w.row + i},${w.col}`));

/** Change dès que la grille ou le barème change : les valeurs enregistrées sont alors à recalculer. */
export function fingerprint(grid) {
  const rules = [SCORE, SERIES_WORDS, GOAL, TOKEN_CAP, TOKEN_POINTS];
  const words = grid.words.map((w) => [w.answer.length, w.row, w.col, w.dir]);
  return createHash("sha256").update(JSON.stringify([rules, grid.level, words])).digest("hex").slice(0, 16);
}

/** Les voisins de chaque mot, une fois par case partagée (comme linksOf). */
function neighbours(grid) {
  const placed = grid.words.map((w, i) => ({ i, cells: cellsOf(w) }));
  return placed.map((w) => linksOf(w, placed, () => true).map((l) => l.other.i));
}

/** Points des mots et de la cascade pour un ordre de commits sans faute ni aide. */
function wordPoints(grid, near, order) {
  const at = new Array(order.length);
  order.forEach((i, k) => (at[i] = k));
  let points = 0;
  for (let k = 0; k < order.length; k++) {
    const i = order[k];
    const mult = SCORE.combo[Math.min(k + 1, SCORE.combo.length - 1)];
    let links = 0;
    for (const j of near[i]) if (at[j] < k) links++;
    points += Math.round(wordBase(grid.words[i].answer.length, grid.level) * mult) + cascadePoints(links, mult);
  }
  return points;
}

/** Tout ce qui ne dépend pas de l'ordre : merge final sans lettre, grille livrée, ◆ gardés, récompenses de série main pleine. */
function fixedPoints(words) {
  let series = { run: 0, paid: false, given: false };
  let points = SCORE.mysteryGuess + SCORE.delivered + TOKEN_CAP * SCORE.tokenLeft;
  for (let streak = GOAL; streak <= words; streak++) {
    series = seriesStep(series, TOKEN_CAP);
    if (series.reward) points += TOKEN_POINTS;
  }
  return points;
}

/** Score d'une partie parfaite jouée dans cet ordre. */
export const orderScore = (grid, order) => wordPoints(grid, neighbours(grid), order) + fixedPoints(grid.words.length);

function mulberry32(a) {
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Recuit simulé à graine fixe : le même résultat à chaque lancement. Très probablement l'optimum, sans preuve. */
export function bestOrder(grid, runs = 12, steps = 150000) {
  const near = neighbours(grid);
  const n = grid.words.length;
  let best = null;
  let bestValue = -1;
  for (let r = 0; r < runs; r++) {
    const random = mulberry32(826 + r);
    const order = [...Array(n).keys()];
    for (let i = n - 1; i > 0; i--) {
      const j = (random() * (i + 1)) | 0;
      [order[i], order[j]] = [order[j], order[i]];
    }
    let value = wordPoints(grid, near, order);
    for (let t = 0; t < steps; t++) {
      const heat = 120 * 0.01 ** (t / steps);
      const from = (random() * n) | 0;
      const to = (random() * n) | 0;
      order.splice(to, 0, order.splice(from, 1)[0]);
      const next = wordPoints(grid, near, order);
      if (next >= value || random() < Math.exp((next - value) / heat)) value = next;
      else order.splice(from, 0, order.splice(to, 1)[0]);
      if (value > bestValue) {
        bestValue = value;
        best = [...order];
      }
    }
  }
  return { order: best, score: bestValue + fixedPoints(n) };
}
