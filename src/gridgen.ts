// #550 Tirage et construction des grilles d'examen : règles pures.
// Aucun import, aucune API du navigateur : ce module est testé tel quel par `node --test` (scripts/lib/gridgen.test.mjs).

/** « 01:44 » */
export const fmtMmss = (sec: number) => `${String(Math.floor(sec / 60)).padStart(2, "0")}:${String(Math.floor(sec % 60)).padStart(2, "0")}`;

// ───────────────────────────── hasard déterministe

/** Empreinte 32 bits d'un texte (FNV-1a). */
export function hash32(s: string): number {
  let x = 2166136261;
  for (let i = 0; i < s.length; i++) x = Math.imul(x ^ s.charCodeAt(i), 16777619) >>> 0;
  return x >>> 0;
}

/** Générateur pseudo-aléatoire déterministe (mulberry32). */
export function rng(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function shuffle<T>(arr: T[], rand: () => number): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

// ───────────────────────────── mots

export interface Candidate {
  answer: string;
  clue: string;
  fact: string;
  theme: string;
  /** #177 Définitions alternatives : la première remplace la définition d'origine. */
  alt?: string[];
}

export interface PlacedWord {
  answer: string;
  clue: string;
  fact: string;
  theme: string;
  /** #177 Définition d'origine, gardée quand `clue` est une alternative. */
  orig?: string;
  number: number;
  dir: "across" | "down";
  row: number;
  col: number;
}

/** #177 Définition montrée en examen : l'alternative si le mot en a une, sinon la définition d'origine. */
export const altClue = (w: Pick<Candidate, "clue" | "alt">): { clue: string; orig?: string } => {
  const alt = w.alt?.find((a) => a.trim());
  return alt ? { clue: alt, orig: w.clue } : { clue: w.clue };
};

// ───────────────────────────── générateur de grille

type Dir = "across" | "down";
const DIRS: Record<Dir, [number, number]> = { across: [0, 1], down: [1, 0] };
const key = (r: number, c: number) => `${r},${c}`;

interface Placed {
  w: Candidate;
  row: number;
  col: number;
  dir: Dir;
}

/** Peut-on poser ce mot ici ? Renvoie le nombre de croisements, ou -1. */
function canPlace(cells: Map<string, { letter: string; dirs: Set<Dir> }>, word: string, row: number, col: number, dir: Dir): number {
  const [dr, dc] = DIRS[dir];
  const [pr, pc] = [dc, dr];
  if (cells.has(key(row - dr, col - dc))) return -1;
  if (cells.has(key(row + dr * word.length, col + dc * word.length))) return -1;
  let crossings = 0;
  for (let i = 0; i < word.length; i++) {
    const r = row + dr * i, c = col + dc * i;
    const ex = cells.get(key(r, c));
    if (ex) {
      if (ex.letter !== word[i] || ex.dirs.has(dir)) return -1;
      crossings++;
    } else if (cells.has(key(r + pr, c + pc)) || cells.has(key(r - pr, c - pc))) return -1;
  }
  return crossings;
}

function put(cells: Map<string, { letter: string; dirs: Set<Dir> }>, word: string, row: number, col: number, dir: Dir) {
  const [dr, dc] = DIRS[dir];
  for (let i = 0; i < word.length; i++) {
    const k = key(row + dr * i, col + dc * i);
    const cell = cells.get(k) ?? { letter: word[i], dirs: new Set<Dir>() };
    cell.dirs.add(dir);
    cells.set(k, cell);
  }
}

function bounds(placed: Placed[]) {
  let r0 = Infinity, c0 = Infinity, r1 = -Infinity, c1 = -Infinity;
  for (const p of placed) {
    const [dr, dc] = DIRS[p.dir];
    r0 = Math.min(r0, p.row);
    c0 = Math.min(c0, p.col);
    r1 = Math.max(r1, p.row + dr * (p.w.answer.length - 1));
    c1 = Math.max(c1, p.col + dc * (p.w.answer.length - 1));
  }
  return { r0, c0, h: r1 - r0 + 1, w: c1 - c0 + 1 };
}

/** Une tentative gloutonne : chaque mot croise un mot déjà posé, au plus compact. */
function greedy(words: Candidate[]): Placed[] | null {
  const cells = new Map<string, { letter: string; dirs: Set<Dir> }>();
  const placed: Placed[] = [{ w: words[0], row: 0, col: 0, dir: "across" }];
  put(cells, words[0].answer, 0, 0, "across");
  let rest = words.slice(1);
  while (rest.length) {
    let best: { p: Placed; score: number; idx: number } | null = null;
    rest.forEach((w, idx) => {
      for (const [k, cell] of cells) {
        const [r, c] = k.split(",").map(Number);
        for (let i = 0; i < w.answer.length; i++) {
          if (w.answer[i] !== cell.letter) continue;
          for (const dir of ["across", "down"] as Dir[]) {
            if (cell.dirs.has(dir)) continue;
            const [dr, dc] = DIRS[dir];
            const row = r - dr * i, col = c - dc * i;
            const x = canPlace(cells, w.answer, row, col, dir);
            if (x < 1) continue;
            const b = bounds([...placed, { w, row, col, dir }]);
            // Compact et carré : la plus petite grille, puis la moins allongée, puis le plus de croisements
            const score = b.w * b.h + Math.abs(b.w - b.h) * 2 - x * 3;
            if (!best || score < best.score) best = { p: { w, row, col, dir }, score, idx };
          }
        }
      }
    });
    if (!best) return null;
    const b: { p: Placed; idx: number } = best;
    placed.push(b.p);
    put(cells, b.p.w.answer, b.p.row, b.p.col, b.p.dir);
    rest = rest.filter((_, i) => i !== b.idx);
  }
  return placed;
}

/** Numérotation classique : de haut en bas, de gauche à droite ; deux mots qui partent de la même case partagent le numéro. */
export function numbered(placed: Placed[]): PlacedWord[] {
  const b = bounds(placed);
  const list = placed.map((p) => ({ ...p, row: p.row - b.r0, col: p.col - b.c0 }));
  const starts = [...new Set(list.map((p) => key(p.row, p.col)))].sort((a, z) => {
    const [ar, ac] = a.split(",").map(Number), [zr, zc] = z.split(",").map(Number);
    return ar - zr || ac - zc;
  });
  return list
    .map((p) => ({ answer: p.w.answer, ...altClue(p.w), fact: p.w.fact, theme: p.w.theme, number: starts.indexOf(key(p.row, p.col)) + 1, dir: p.dir, row: p.row, col: p.col }))
    .sort((a, z) => a.number - z.number || (a.dir === z.dir ? 0 : a.dir === "across" ? -1 : 1));
}

/**
 * Petite grille de mots croisés construite à la volée : chaque mot croise un mot déjà posé, aucune lettre ne touche
 * un autre mot sur le côté, les cases avant et après un mot restent vides. Plusieurs mélanges, la plus compacte gagne.
 * `max` : dimensions à ne pas dépasser (examens, #550).
 */
export function buildCrossword(words: Candidate[], rand: () => number, tries = 40): { width: number; height: number; words: PlacedWord[] } | null {
  if (words.length < 2) return null;
  let best: { placed: Placed[]; area: number } | null = null;
  for (let t = 0; t < tries; t++) {
    // Le mot le plus long au centre d'abord, une fois sur deux : il donne plus de croisements
    const order = shuffle(words, rand);
    if (t % 2 === 0) order.sort((a, z) => z.answer.length - a.answer.length);
    const placed = greedy(order);
    if (!placed) continue;
    const b = bounds(placed);
    const area = b.w * b.h + Math.abs(b.w - b.h) * 2;
    if (!best || area < best.area) best = { placed, area };
  }
  if (!best) return null;
  const b = bounds(best.placed);
  return { width: b.w, height: b.h, words: numbered(best.placed) };
}

/** Vérifie une grille générée : mots dans la grille, croisements cohérents, aucun contact interdit, tout est relié. */
export function checkCrossword(g: { width: number; height: number; words: PlacedWord[] }): string[] {
  const errors: string[] = [];
  const cells = new Map<string, { letter: string; dirs: Set<Dir>; owners: number[] }>();
  g.words.forEach((w, i) => {
    const [dr, dc] = DIRS[w.dir];
    for (let j = 0; j < w.answer.length; j++) {
      const r = w.row + dr * j, c = w.col + dc * j;
      if (r < 0 || c < 0 || r >= g.height || c >= g.width) errors.push(`${w.answer} sort de la grille`);
      const k = key(r, c);
      const ex = cells.get(k);
      if (ex) {
        if (ex.letter !== w.answer[j]) errors.push(`${w.answer} : lettre en conflit en ${k}`);
        if (ex.dirs.has(w.dir)) errors.push(`${w.answer} : chevauchement en ${k}`);
        ex.dirs.add(w.dir);
        ex.owners.push(i);
      } else cells.set(k, { letter: w.answer[j], dirs: new Set([w.dir]), owners: [i] });
    }
  });
  for (const w of g.words) {
    const [dr, dc] = DIRS[w.dir];
    if (cells.has(key(w.row - dr, w.col - dc))) errors.push(`${w.answer} : case avant le mot occupée`);
    if (cells.has(key(w.row + dr * w.answer.length, w.col + dc * w.answer.length))) errors.push(`${w.answer} : case après le mot occupée`);
  }
  // Deux cases voisines appartiennent forcément à un même mot (sinon deux mots se touchent)
  for (const [k, cell] of cells) {
    const [r, c] = k.split(",").map(Number);
    for (const [nr, nc] of [[r, c + 1], [r + 1, c]]) {
      const n = cells.get(key(nr, nc));
      if (n && !cell.owners.some((o) => n.owners.includes(o))) errors.push(`contact interdit entre ${k} et ${key(nr, nc)}`);
    }
  }
  // Tous les mots sont reliés
  const seen = new Set([0]);
  let grew = true;
  while (grew) {
    grew = false;
    for (const cell of cells.values())
      if (cell.owners.some((o) => seen.has(o)))
        for (const o of cell.owners)
          if (!seen.has(o)) {
            seen.add(o);
            grew = true;
          }
  }
  if (seen.size !== g.words.length) errors.push("mots non reliés");
  return errors;
}
