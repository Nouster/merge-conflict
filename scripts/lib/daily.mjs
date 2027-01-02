// #748 Grille du jour : réserve de mots (content/daily/<techno>.json) et grilles jouables (src/daily/<techno>-<n>.json).
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { number, pickMysteryCells, validateGrid } from "./grid.mjs";

export const TECHNOS = ["html", "css", "js", "react", "python", "java", "php", "bash", "go", "rust"];
/** Cibles de l'issue #748, § 7. */
export const DAILY = { words: 80, shortWords: 40, shortLength: 6, finals: 4, grids: 4, minWords: 14, maxWords: 16, minCrossings: 14, cols: 11, rows: 13, minEasy: 4, clueMax: 90 };

export const readBank = (root, techno) => JSON.parse(readFileSync(join(root, "content", "daily", `${techno}.json`), "utf8"));
export const readBanks = (root) => {
  const dir = join(root, "content", "daily");
  return existsSync(dir) ? readdirSync(dir).filter((f) => f.endsWith(".json")).sort().map((f) => readBank(root, f.slice(0, -5))) : [];
};

/** Grille jouable, au format de src/grids, à partir d'un placement enregistré. */
export function buildGrid(bank, entry, n) {
  const byAnswer = new Map(bank.words.map((w) => [w.answer, w]));
  const words = number(entry.layout).map(({ answer, row, col, dir, number }) => ({ number, dir, row, col, answer, clue: byAnswer.get(answer)?.clue, fact: byAnswer.get(answer)?.fact }));
  const width = Math.max(...words.map((w) => w.col + (w.dir === "across" ? w.answer.length : 1)));
  const height = Math.max(...words.map((w) => w.row + (w.dir === "down" ? w.answer.length : 1)));
  const { answer, clue, fact } = bank.finals.find((f) => f.answer === entry.final);
  return { id: `daily-${bank.techno}-${n}`, techno: bank.techno, grid: n, width, height, mystery: { answer, clue, fact, cells: pickMysteryCells(width, height, words, answer, n) }, words };
}

/** Nombre de cases partagées par deux mots. */
export function crossings(grid) {
  const letters = grid.words.reduce((n, w) => n + w.answer.length, 0);
  const cells = new Set(grid.words.flatMap((w) => [...w.answer].map((_, i) => (w.dir === "across" ? `${w.row},${w.col + i}` : `${w.row + i},${w.col}`))));
  return letters - cells.size;
}

const tokens = (s) => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toUpperCase().split(/[^A-Z]+/);

/** Problèmes d'un placement : cibles, mots faciles, réponses qui se trahissent entre elles. */
export function bankGridErrors(bank, entry) {
  let grid;
  try {
    grid = buildGrid(bank, entry, 1);
  } catch (e) {
    return [e.message];
  }
  const errors = validateGrid(grid);
  const n = grid.words.length;
  if (n < DAILY.minWords || n > DAILY.maxWords) errors.push(`${n} mots, entre ${DAILY.minWords} et ${DAILY.maxWords} attendus`);
  if (crossings(grid) < DAILY.minCrossings) errors.push(`${crossings(grid)} croisements, ${DAILY.minCrossings} au moins`);
  if (grid.width > DAILY.cols || grid.height > DAILY.rows) errors.push(`${grid.width} × ${grid.height}, ${DAILY.cols} × ${DAILY.rows} au plus`);
  const easy = new Set(bank.words.filter((w) => w.easy).map((w) => w.answer));
  if (grid.words.filter((w) => easy.has(w.answer)).length < DAILY.minEasy) errors.push(`${DAILY.minEasy} mots faciles au moins`);
  const all = [...grid.words, grid.mystery];
  for (const a of all)
    for (const b of all) {
      if (a === b) continue;
      if (b.answer.includes(a.answer)) errors.push(`${a.answer} est contenu dans ${b.answer}`);
      if (tokens(b.clue).includes(a.answer)) errors.push(`l'indice de ${b.answer} contient ${a.answer}`);
      if (tokens(b.fact).includes(a.answer)) errors.push(`le « Savais-tu » de ${b.answer} dévoile ${a.answer}`);
    }
  return errors;
}

/** Problèmes de la réserve d'une techno (hors comparaison avec le reste du jeu). */
export function bankErrors(bank) {
  const errors = [];
  const { words, finals } = bank;
  if (words.length !== DAILY.words) errors.push(`${words.length} mots, ${DAILY.words} attendus`);
  if (finals.length !== DAILY.finals) errors.push(`${finals.length} merges finals, ${DAILY.finals} attendus`);
  const short = words.filter((w) => w.answer.length <= DAILY.shortLength).length;
  if (short < DAILY.shortWords) errors.push(`${short} mots de ${DAILY.shortLength} lettres ou moins, ${DAILY.shortWords} attendus`);
  for (const w of [...words, ...finals]) {
    if (!/^[A-Z]{3,10}$/.test(w.answer)) errors.push(`${w.answer} : 3 à 10 majuscules sans accent`);
    if (!w.clue?.trim() || !w.fact?.trim()) errors.push(`${w.answer} : indice ou « Savais-tu » manquant`);
    if (w.clue?.length > DAILY.clueMax) errors.push(`${w.answer} : indice de ${w.clue.length} caractères, ${DAILY.clueMax} au plus`);
    if (tokens(w.clue ?? "").includes(w.answer)) errors.push(`${w.answer} : l'indice contient la réponse`);
    if (w.fact?.includes("___")) errors.push(`${w.answer} : trou dans le « Savais-tu »`);
  }
  return errors;
}
