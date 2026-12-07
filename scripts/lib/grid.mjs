// Outils partagés : placement des mots et vérification des grilles.

/** Générateur pseudo-aléatoire déterministe (mulberry32). */
export function rng(seed) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function shuffle(arr, rand) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

const key = (r, c) => `${r},${c}`;
const DIRS = { across: [0, 1], down: [1, 0] };

/** Vérifie qu'un mot peut être posé sans coller ni contredire les mots déjà posés. */
function canPlace(cells, word, row, col, dir) {
  const [dr, dc] = DIRS[dir];
  const [pr, pc] = [dc, dr]; // direction perpendiculaire
  // Les cases juste avant et juste après le mot doivent être vides
  if (cells.has(key(row - dr, col - dc))) return -1;
  if (cells.has(key(row + dr * word.length, col + dc * word.length))) return -1;
  let crossings = 0;
  for (let i = 0; i < word.length; i++) {
    const r = row + dr * i;
    const c = col + dc * i;
    const existing = cells.get(key(r, c));
    if (existing) {
      if (existing.letter !== word[i]) return -1;
      if (existing.dirs.has(dir)) return -1;
      crossings++;
    } else {
      // Une case neuve ne doit pas toucher de lettre sur les côtés
      if (cells.has(key(r + pr, c + pc)) || cells.has(key(r - pr, c - pc))) return -1;
    }
  }
  return crossings;
}

function put(cells, word, row, col, dir) {
  const [dr, dc] = DIRS[dir];
  for (let i = 0; i < word.length; i++) {
    const k = key(row + dr * i, col + dc * i);
    const cell = cells.get(k) ?? { letter: word[i], dirs: new Set() };
    cell.dirs.add(dir);
    cells.set(k, cell);
  }
}

function bounds(cells) {
  let minR = Infinity, minC = Infinity, maxR = -Infinity, maxC = -Infinity;
  for (const k of cells.keys()) {
    const [r, c] = k.split(",").map(Number);
    minR = Math.min(minR, r); maxR = Math.max(maxR, r);
    minC = Math.min(minC, c); maxC = Math.max(maxC, c);
  }
  return { minR, minC, height: maxR - minR + 1, width: maxC - minC + 1 };
}

/** Une tentative de placement : renvoie la liste des mots posés, ou null. */
function attempt(words, rand, maxSize) {
  const order = [words[0], ...shuffle(words.slice(1), rand)];
  const cells = new Map();
  const placed = [];
  const first = order[0];
  const firstDir = rand() < 0.5 ? "across" : "down";
  put(cells, first.answer, 0, 0, firstDir);
  placed.push({ ...first, row: 0, col: 0, dir: firstDir });

  let pending = order.slice(1);
  let progress = true;
  while (pending.length && progress) {
    progress = false;
    const rest = [];
    for (const w of pending) {
      const options = [];
      for (const [k, cell] of cells) {
        const [r, c] = k.split(",").map(Number);
        for (let i = 0; i < w.answer.length; i++) {
          if (w.answer[i] !== cell.letter) continue;
          for (const dir of ["across", "down"]) {
            if (cell.dirs.has(dir)) continue;
            const [dr, dc] = DIRS[dir];
            const row = r - dr * i;
            const col = c - dc * i;
            const crossings = canPlace(cells, w.answer, row, col, dir);
            if (crossings < 1) continue;
            // estimation de la taille après placement
            const b = bounds(cells);
            const endR = row + dr * (w.answer.length - 1);
            const endC = col + dc * (w.answer.length - 1);
            const h = Math.max(b.minR + b.height - 1, endR) - Math.min(b.minR, row) + 1;
            const wd = Math.max(b.minC + b.width - 1, endC) - Math.min(b.minC, col) + 1;
            if (h > maxSize || wd > maxSize) continue;
            options.push({ row, col, dir, score: crossings * 10 - (h * wd) / 10 - Math.abs(h - wd) + rand() * 4 });
          }
        }
      }
      if (!options.length) { rest.push(w); continue; }
      options.sort((a, b) => b.score - a.score);
      const best = options[0];
      put(cells, w.answer, best.row, best.col, best.dir);
      placed.push({ ...w, row: best.row, col: best.col, dir: best.dir });
      progress = true;
    }
    pending = rest;
  }
  if (pending.length) return null;
  return { cells, placed };
}

/** Place tous les mots ; essaie de nombreuses fois et garde la grille la plus compacte. */
export function layout(words, seed, { tries = 4000, maxSize = 15 } = {}) {
  const rand = rng(seed);
  const sorted = [...words].sort((a, b) => b.answer.length - a.answer.length);
  let best = null;
  for (let t = 0; t < tries; t++) {
    const res = attempt(sorted, rand, maxSize);
    if (!res) continue;
    const b = bounds(res.cells);
    let crossings = 0;
    for (const c of res.cells.values()) if (c.dirs.size === 2) crossings++;
    const score = crossings * 6 - b.width * b.height / 4 - Math.abs(b.width - b.height) * 2;
    if (!best || score > best.score) best = { ...res, b, score };
  }
  if (!best) throw new Error("Impossible de placer tous les mots : ajoute des lettres communes ou augmente maxSize.");
  const { minR, minC, width, height } = best.b;
  const placed = best.placed.map((w) => ({ ...w, row: w.row - minR, col: w.col - minC }));
  return { width, height, placed };
}

/** Numérote les mots comme une grille classique (sens de lecture). */
export function number(placed) {
  const starts = [...new Set(placed.map((w) => key(w.row, w.col)))]
    .map((k) => k.split(",").map(Number))
    .sort((a, b) => a[0] - b[0] || a[1] - b[1]);
  const num = new Map(starts.map(([r, c], i) => [key(r, c), i + 1]));
  return placed
    .map((w) => ({ ...w, number: num.get(key(w.row, w.col)) }))
    .sort((a, b) => (a.dir === b.dir ? a.number - b.number : a.dir === "across" ? -1 : 1));
}

/** Choisit, pour chaque lettre du mot mystère, une case de la grille portant cette lettre. */
export function pickMysteryCells(width, height, words, answer, seed) {
  const letters = letterMap(width, height, words).map;
  const rand = rng(seed * 7919);
  const used = new Set();
  const out = [];
  for (const ch of answer) {
    const candidates = [...letters.entries()]
      .filter(([k, l]) => l === ch && !used.has(k))
      .map(([k]) => k);
    if (!candidates.length) throw new Error(`Lettre « ${ch} » du mot mystère introuvable dans la grille.`);
    // On privilégie les cases éloignées de celles déjà choisies, pour répartir le mot dans la grille
    let pick = null, bestD = -1;
    for (const k of shuffle(candidates, rand)) {
      const [r, c] = k.split(",").map(Number);
      const d = out.length ? Math.min(...out.map(([r2, c2]) => Math.abs(r - r2) + Math.abs(c - c2))) : 0;
      if (d > bestD) { bestD = d; pick = k; }
    }
    used.add(pick);
    out.push(pick.split(",").map(Number));
  }
  return out;
}

/** Construit la carte des lettres ; renvoie aussi les erreurs de cohérence. */
export function letterMap(width, height, words) {
  const map = new Map();
  const errors = [];
  for (const w of words) {
    const [dr, dc] = DIRS[w.dir] ?? [0, 0];
    if (!DIRS[w.dir]) errors.push(`${w.answer} : direction inconnue « ${w.dir} »`);
    for (let i = 0; i < w.answer.length; i++) {
      const r = w.row + dr * i, c = w.col + dc * i;
      if (r < 0 || c < 0 || r >= height || c >= width) {
        errors.push(`${w.answer} sort de la grille`);
        break;
      }
      const k = key(r, c);
      const prev = map.get(k);
      if (prev && prev !== w.answer[i]) errors.push(`${w.answer} : conflit en (${r},${c}) « ${prev} » ≠ « ${w.answer[i]} »`);
      map.set(k, w.answer[i]);
    }
  }
  return { map, errors };
}

const tokens = (s) => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toUpperCase().split(/[^A-Z]+/);

/** #177 `alt`, s'il est là : liste non vide de définitions non vides, sans la réponse dedans. */
export function altErrors(w) {
  if (w.alt === undefined) return [];
  if (!Array.isArray(w.alt) || !w.alt.length) return [`${w.answer} : « alt » doit être une liste non vide`];
  const errors = [];
  for (const a of w.alt) {
    if (typeof a !== "string" || !a.trim()) errors.push(`${w.answer} : définition alternative vide`);
    else if (tokens(a).includes(w.answer)) errors.push(`${w.answer} : la définition alternative contient la réponse`);
  }
  return errors;
}

/** Vérifie une grille générée. Renvoie la liste des problèmes (vide si tout va bien). */
export function validateGrid(grid) {
  const errors = [];
  const { width, height, words, mystery } = grid;
  if (!Number.isInteger(width) || !Number.isInteger(height)) errors.push("width/height manquants");
  if (!Array.isArray(words) || words.length < 3) errors.push("il faut au moins 3 mots");
  if (errors.length) return errors;

  for (const w of words) {
    if (!/^[A-Z]{2,}$/.test(w.answer)) errors.push(`${w.answer} : seulement des majuscules sans accent`);
    if (!w.clue?.trim()) errors.push(`${w.answer} : définition manquante`);
    if (!w.fact?.trim()) errors.push(`${w.answer} : « Le savais-tu ? » manquant`);
    errors.push(...altErrors(w));
  }
  const answers = words.map((w) => w.answer);
  if (new Set(answers).size !== answers.length) errors.push("mot en double");

  const { map, errors: mapErrors } = letterMap(width, height, words);
  errors.push(...mapErrors);

  // Toute suite de 2 lettres ou plus doit être un mot attendu (pas de mot accidentel)
  const declared = new Set(words.map((w) => `${w.dir}:${w.row},${w.col}:${w.answer.length}`));
  for (const [dir, [dr, dc]] of Object.entries(DIRS)) {
    for (let r = 0; r < height; r++) {
      for (let c = 0; c < width; c++) {
        if (!map.has(key(r, c)) || map.has(key(r - dr, c - dc))) continue;
        let len = 0;
        while (map.has(key(r + dr * len, c + dc * len))) len++;
        if (len >= 2 && !declared.has(`${dir}:${r},${c}:${len}`)) {
          let s = "";
          for (let i = 0; i < len; i++) s += map.get(key(r + dr * i, c + dc * i));
          errors.push(`suite de lettres non prévue « ${s} » (${dir} en ${r},${c})`);
        }
      }
    }
  }

  // Grille d'un seul tenant
  const all = [...map.keys()];
  const seen = new Set([all[0]]);
  const stack = [all[0]];
  while (stack.length) {
    const [r, c] = stack.pop().split(",").map(Number);
    for (const [a, b] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
      const k = key(r + a, c + b);
      if (map.has(k) && !seen.has(k)) { seen.add(k); stack.push(k); }
    }
  }
  if (seen.size !== map.size) errors.push("la grille n'est pas d'un seul tenant");

  // Mot mystère
  if (!mystery || !/^[A-Z]{2,}$/.test(mystery.answer ?? "")) errors.push("mot mystère manquant ou invalide");
  else {
    const cells = mystery.cells ?? [];
    if (cells.length !== mystery.answer.length) errors.push("mot mystère : nombre de cases incorrect");
    const ks = cells.map(([r, c]) => key(r, c));
    if (new Set(ks).size !== ks.length) errors.push("mot mystère : case utilisée deux fois");
    const spelled = ks.map((k) => map.get(k) ?? "?").join("");
    if (spelled !== mystery.answer) errors.push(`mot mystère : les cases donnent « ${spelled} », attendu « ${mystery.answer} »`);
  }
  return errors;
}
