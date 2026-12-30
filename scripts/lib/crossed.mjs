// #615 Grilles croisées : les mots sont choisis ET placés ensemble, pour obtenir le plus de croisements possible.
// Recherche locale : on retire quelques mots d'une grille, on complète avec les meilleurs candidats de la réserve, on garde si l'ensemble y gagne.
// Plusieurs grilles se composent en même temps : elles se partagent les mots, un mot rendu par l'une sert aussitôt à une autre.
// Le résultat ne dépend que de la graine et du nombre d'essais, jamais de la vitesse de la machine.
import { crossings, lockSizes, pickLock } from "../../src/lockcore.ts";
import { LONG_WORD, fillRate, letterMap, rng } from "./grid.mjs";

/** Cible d'une grille croisée, vérifiée par `npm run validate`. */
export const CROSSED = {
  minWords: 30, maxWords: 34, // environ 32
  maxCols: 13, maxRows: 19, minFill: 0.45,
  minCrossings: 42, // cases partagées par deux mots
  maxIsolated: 2, // mots à un seul croisement
  minStandard: 16, // mots à 3 ou 4 croisements : les cascades courantes
  hub: 5, minHubs: 1, maxHubs: 2, // mots capables d'un « cthulhu » : ils restent rares
  maxCross: 6, // dernier palier de SCORE.links
  specials: 2, // mots réservés aux cases spéciales, dans les grilles 3 et suivantes de chaque niveau
};
/** À partir de ce nombre de croisements, un mot reste libre pour les grandes cascades (docs/mot-verrouille.md). */
const CASCADE = 4;

/** Mots réservés aux cases spéciales attendus dans cette grille. */
export const specialsWanted = ({ grid = 1 }) => (grid >= 3 ? CROSSED.specials : 0);

/**
 * Mots qui peuvent porter une case spéciale : 2 ou 3 croisements, aucun avec un mot relié à 4 mots ou plus.
 * `cross` : pour chaque mot, les indices des mots qui le croisent. Renvoie un groupe de mots qui ne se croisent pas (`want` au plus).
 */
export function specialWords(cross, want = CROSSED.specials) {
  const fits = cross.flatMap((own, i) => (own.length >= 2 && own.length < CASCADE && own.every((k) => cross[k].length < CASCADE) ? [i] : []));
  let best = [];
  const grow = (group, from) => {
    if (group.length > best.length) best = group;
    for (let i = from; i < fits.length && best.length < want; i++) if (!group.some((g) => cross[g].includes(fits[i]))) grow([...group, fits[i]], i + 1);
  };
  grow([], 0);
  return best;
}

/** Mesures d'une grille : { words, crossings, average, isolated, standard, hubs, maxCross, fill, specials }. */
export function crossedStats(grid) {
  const cross = crossings(grid.words);
  const n = cross.map((c) => c.length), links = n.reduce((a, b) => a + b, 0);
  return {
    words: n.length,
    crossings: links / 2,
    average: links / n.length,
    isolated: n.filter((x) => x < 2).length,
    standard: n.filter((x) => x === 3 || x === 4).length,
    hubs: n.filter((x) => x >= CROSSED.hub).length,
    maxCross: Math.max(...n),
    fill: fillRate(grid.width, grid.height, grid.words),
    specials: specialWords(cross).length,
  };
}

/** Ce qui manque à une grille croisée pour atteindre la cible (vide : tout va bien). */
export function crossedErrors(grid) {
  const t = CROSSED, s = crossedStats(grid), errors = [];
  const pct = (x) => `${Math.floor(x * 100)} %`; // arrondi en dessous : jamais « 45 %, il en faut 45 % »
  if (s.words < t.minWords || s.words > t.maxWords) errors.push(`${s.words} mots, il en faut ${t.minWords} à ${t.maxWords}`);
  if (grid.width > t.maxCols) errors.push(`${grid.width} colonnes, ${t.maxCols} au plus`);
  if (grid.height > t.maxRows) errors.push(`${grid.height} lignes, ${t.maxRows} au plus`);
  if (s.fill < t.minFill) errors.push(`${pct(s.fill)} des cases remplies, il en faut ${pct(t.minFill)}`);
  if (s.crossings < t.minCrossings) errors.push(`${s.crossings} croisements, il en faut ${t.minCrossings}`);
  if (s.isolated > t.maxIsolated) errors.push(`${s.isolated} mots à un seul croisement, ${t.maxIsolated} au plus`);
  if (s.standard < t.minStandard) errors.push(`${s.standard} mots à 3 ou 4 croisements, il en faut ${t.minStandard}`);
  if (s.hubs < t.minHubs || s.hubs > t.maxHubs) errors.push(`${s.hubs} mot(s) à ${t.hub} croisements ou plus, il en faut ${t.minHubs} ou ${t.maxHubs}`);
  if (s.maxCross > t.maxCross) errors.push(`un mot croisé par ${s.maxCross} mots, ${t.maxCross} au plus`);
  const want = specialsWanted(grid);
  if (s.specials < want) errors.push(`${s.specials} mot(s) pour les cases spéciales, il en faut ${want} (2 ou 3 croisements, sans se croiser ni toucher un mot relié à ${CASCADE} mots ou plus)`);
  return errors;
}

// ───────────────────────────── Recherche

/** Cadre de travail, avec une bordure vide d'une case pour éviter les contrôles de bord. */
const S = CROSSED.maxCols + 2;
const ACROSS = 0, DOWN = 1;
const STEP = [1, S];

/** Poids de la note d'une grille ; un croisement vaut 10. `first`, `last` : première et dernière apparition permise d'un mot,
 * `must` : première apparition d'un mot qui ne doit pas se perdre. */
const WEIGHT = { cross: 10, missing: 60, isolated: 25, standard: 25, hub: 40, first: 20, must: 50, last: -5, special: 80, letter: 50, fill: 100, related: 2, avoid: 6 };
/** Marge visée au-dessus des minimums de remplissage et de croisements. */
const MARGIN = { fill: 0.01, crossings: 2 };

function emptyState(pool, rows) {
  const size = S * (rows + 2);
  return {
    letter: new Uint8Array(size), // 0 : case vide
    by: [new Int16Array(size).fill(-1), new Int16Array(size).fill(-1)], // mot horizontal, mot vertical de la case
    start: new Int16Array(pool.length).fill(-1),
    dir: new Uint8Array(pool.length),
    cross: new Uint8Array(pool.length),
    placed: [],
    long: 0,
  };
}

const copyState = (s) => ({ letter: s.letter.slice(), by: [s.by[0].slice(), s.by[1].slice()], start: s.start.slice(), dir: s.dir.slice(), cross: s.cross.slice(), placed: [...s.placed], long: s.long });

/** Croisements obtenus en posant le mot `codes` ici, ou -1 si c'est impossible. */
function fits(s, codes, start, dir, rows) {
  const n = codes.length, step = STEP[dir], side = STEP[1 - dir];
  const row = Math.floor(start / S), col = start % S;
  if (row < 1 || col < 1 || (dir === ACROSS ? col + n - 1 > CROSSED.maxCols : row + n - 1 > rows)) return -1;
  const { letter } = s;
  if (letter[start - step] || letter[start + step * n]) return -1;
  let count = 0;
  for (let i = 0, k = start; i < n; i++, k += step) {
    if (letter[k]) {
      if (letter[k] !== codes[i] || s.by[dir][k] >= 0) return -1;
      if (s.cross[s.by[1 - dir][k]] >= CROSSED.maxCross) return -1;
      count++;
    } else if (letter[k - side] || letter[k + side]) return -1;
  }
  return count > CROSSED.maxCross ? -1 : count;
}

function place(s, pool, w, start, dir) {
  const { codes } = pool[w], step = STEP[dir];
  for (let i = 0, k = start; i < codes.length; i++, k += step) {
    s.letter[k] = codes[i];
    s.by[dir][k] = w;
    const other = s.by[1 - dir][k];
    if (other >= 0) { s.cross[other]++; s.cross[w]++; }
  }
  s.start[w] = start;
  s.dir[w] = dir;
  s.placed.push(w);
  if (codes.length > LONG_WORD) s.long++;
}

function remove(s, pool, w) {
  if (s.start[w] < 0) return; // déjà sorti avec un voisin
  const { codes } = pool[w], dir = s.dir[w], step = STEP[dir], start = s.start[w];
  for (let i = 0, k = start; i < codes.length; i++, k += step) {
    s.by[dir][k] = -1;
    const other = s.by[1 - dir][k];
    if (other >= 0) s.cross[other]--;
    else s.letter[k] = 0;
  }
  s.start[w] = -1;
  s.cross[w] = 0;
  s.placed.splice(s.placed.indexOf(w), 1);
  if (codes.length > LONG_WORD) s.long--;
  // Deux lettres restées côte à côte formeraient une suite imprévue : le mot qui croisait la seconde sort aussi
  for (let i = 1, k = start; i < codes.length; i++, k += step)
    if (s.letter[k] && s.letter[k + step]) {
      const other = s.by[1 - dir][k + step];
      if (other >= 0) remove(s, pool, other);
    }
}

/** Mots qui croisent `w`. */
function neighbours(s, pool, w) {
  const out = [], other = s.by[1 - s.dir[w]], step = STEP[s.dir[w]];
  for (let i = 0, k = s.start[w]; i < pool[w].codes.length; i++, k += step) if (other[k] >= 0) out.push(other[k]);
  return out;
}

/** Ne garde que le plus grand bloc de mots reliés. */
function keepLargest(s, pool) {
  const left = new Set(s.placed);
  let best = [];
  while (left.size) {
    const [first] = left;
    left.delete(first);
    const group = [first];
    for (let i = 0; i < group.length; i++) for (const n of neighbours(s, pool, group[i])) if (left.delete(n)) group.push(n);
    if (group.length > best.length) best = group;
  }
  for (const w of s.placed.filter((x) => !best.includes(x))) remove(s, pool, w);
}

/** Ajoute des mots, le meilleur emplacement d'abord (avec un peu de hasard), jusqu'à `count`. */
function complete(s, pool, index, { count, rows, free, wants }, rand, noise) {
  if (!s.placed.length) {
    const w = free[Math.floor(rand() * free.length)];
    if (w === undefined) return;
    const n = pool[w].codes.length, dir = rand() < 0.5 ? ACROSS : DOWN, at = (max, len) => 1 + Math.floor((max - len) / 2);
    place(s, pool, w, dir === ACROSS ? at(rows, 1) * S + at(CROSSED.maxCols, n) : at(rows, n) * S + at(CROSSED.maxCols, 1), dir);
  }
  // Une partie de la réserve seulement à chaque passage : plus rapide, et plus varié
  const open = new Uint8Array(pool.length);
  for (const w of free) if (free.length <= count || wants[w] >= WEIGHT.missing || rand() < 0.6) open[w] = 1;
  // Emplacements possibles, en triplets mot, départ, sens : tenus à jour après chaque mot plutôt que cherchés à nouveau
  let spots = [];
  const look = (k) => {
    const dir = s.by[ACROSS][k] < 0 ? ACROSS : s.by[DOWN][k] < 0 ? DOWN : -1;
    if (dir < 0) return;
    const list = index[s.letter[k]];
    for (let j = 0; j < list.length; j += 2) {
      const w = list[j], start = k - list[j + 1] * STEP[dir];
      if (open[w] && s.start[w] < 0 && start >= S) spots.push(w, start, dir);
    }
  };
  for (let k = S; k < s.letter.length - S; k++) if (s.letter[k]) look(k);
  while (s.placed.length < count) {
    let best = -1, bestScore = -Infinity, kept = 0;
    for (let j = 0; j < spots.length; j += 3) {
      const w = spots[j], { codes } = pool[w];
      if (s.start[w] >= 0 || (s.long && codes.length > LONG_WORD)) continue;
      const c = fits(s, codes, spots[j + 1], spots[j + 2], rows);
      if (c < 1) continue; // une place perdue ne revient pas : les lettres ne font que s'ajouter
      const score = c * WEIGHT.cross + wants[w] + rand() * noise;
      if (score > bestScore) { bestScore = score; best = kept; }
      spots[kept] = w; spots[kept + 1] = spots[j + 1]; spots[kept + 2] = spots[j + 2];
      kept += 3;
    }
    if (best < 0) return;
    const [w, start, dir] = spots.slice(best, best + 3);
    spots.length = kept;
    place(s, pool, w, start, dir);
    for (let i = 0, k = start; i < pool[w].codes.length; i++, k += STEP[dir]) look(k);
  }
}

/** Note d'une grille : plus elle est haute, mieux c'est. */
function rate(s, pool, { count, needs, specials, locks, wants }) {
  const cross = s.placed.map((w) => neighbours(s, pool, w));
  let cells = 0, r0 = Infinity, r1 = 0, c0 = Infinity, c1 = 0;
  const left = new Map(needs);
  for (let k = S; k < s.letter.length - S; k++) {
    const l = s.letter[k];
    if (!l) continue;
    cells++;
    const r = Math.floor(k / S), c = k % S;
    if (r < r0) r0 = r;
    if (r > r1) r1 = r;
    if (c < c0) c0 = c;
    if (c > c1) c1 = c;
    if (left.has(l)) left.set(l, left.get(l) - 1);
  }
  let links = 0, isolated = 0, hubs = 0, standard = 0, want = 0, related = 0;
  s.placed.forEach((w, i) => {
    links += cross[i].length;
    if (cross[i].length < 2) isolated++;
    if (cross[i].length >= CROSSED.hub) hubs++;
    else if (cross[i].length >= 3) standard++;
    want += wants[w];
    for (const n of cross[i]) related += pool[w].avoid.has(pool[n].answer) ? -WEIGHT.avoid : pool[w].related.has(pool[n].answer) ? WEIGHT.related : 0;
  });
  let missingLetters = 0;
  for (const n of left.values()) missingLetters += Math.max(0, n);
  const fill = cells / ((r1 - r0 + 1) * (c1 - c0 + 1));
  let score = (links / 2) * WEIGHT.cross + want + related + fill * WEIGHT.fill;
  // Sous un minimum, chaque point manquant coûte bien plus cher
  score -= Math.max(0, CROSSED.minFill + MARGIN.fill - fill) * WEIGHT.fill * 10;
  score -= Math.max(0, CROSSED.minCrossings + MARGIN.crossings - links / 2) * WEIGHT.cross;
  score -= (count - s.placed.length) * WEIGHT.missing + Math.max(0, isolated - CROSSED.maxIsolated) * WEIGHT.isolated + missingLetters * WEIGHT.letter;
  score -= Math.max(0, CROSSED.minHubs - hubs, hubs - CROSSED.maxHubs) * WEIGHT.hub + Math.max(0, CROSSED.minStandard - standard) * WEIGHT.standard;
  if (specials || locks.length) {
    const rank = new Map(s.placed.map((w, i) => [w, i]));
    const ranked = cross.map((own) => own.map((n) => rank.get(n)));
    score -= (specials - specialWords(ranked, specials).length) * WEIGHT.special;
    // Mot verrouillé du niveau 1 : le nombre de mots clés préféré, sinon le repli, sinon une lourde perte
    const size = locks.findIndex((n) => ranked.some((own) => own.length === n && own.every((k) => ranked[k].length < CASCADE)));
    if (locks.length) score -= size < 0 ? WEIGHT.special : size * WEIGHT.cross;
  }
  return score;
}

/** Copie de la grille où 1 à 8 mots ont été retirés (au hasard, autour d'un mot, ou les moins croisés) puis remplacés. */
function change(s, pool, index, goal, rand) {
  const next = copyState(s), n = 1 + Math.floor(rand() * 8), way = rand();
  const pick = () => next.placed[Math.floor(rand() * next.placed.length)];
  if (way < 0.4) for (let i = 0; i < n && next.placed.length > 1; i++) remove(next, pool, pick());
  else if (way < 0.75) {
    const center = pick();
    for (const w of [center, ...neighbours(next, pool, center)].slice(0, n)) if (next.placed.length > 1) remove(next, pool, w);
  } else
    for (let i = 0; i < n && next.placed.length > 1; i++) {
      const a = pick(), b = pick();
      remove(next, pool, next.cross[a] <= next.cross[b] ? a : b);
    }
  keepLargest(next, pool);
  complete(next, pool, index, goal, rand, 12);
  return next;
}

/**
 * Compose plusieurs grilles ensemble, en puisant dans la même réserve de mots.
 * words : [{ answer, level?, used?, must?, related?, avoid? }] ; `level` : jamais dans une grille d'un niveau plus bas, `used` : apparitions déjà
 *   prises ailleurs, `must` : à placer dans au moins une grille, `related` : réponses de la même famille,
 *   `avoid` : réponses faciles à confondre, à ne pas croiser.
 * grids : [{ count, level?, grid?, mystery?, banned?, wants?, from?, turns?, specials? }] ; level et grid fixent les mots réservés (cases
 *   spéciales, mot verrouillé), `mystery` : merge final dont les lettres doivent être présentes, `banned` : réponses interdites,
 *   `wants` : intérêt de certains mots (Map réponse → valeur, 10 = un croisement), `from` : placement de départ, à améliorer,
 *   `turns` : part des essais par rapport aux autres grilles (1 par défaut).
 * maxUses : apparitions d'un mot au plus. steps : essais par grille.
 * Renvoie une grille { width, height, placed, errors } par demande ; `errors` est vide si elle atteint la cible.
 */
export function composeGrids(words, grids, seed, { maxUses = 1, steps = 3000, maxRows = CROSSED.maxRows } = {}) {
  const pool = words.map((w) => ({ answer: w.answer, related: new Set(w.related ?? []), avoid: new Set(w.avoid ?? []), codes: Uint8Array.from(w.answer, (ch) => ch.charCodeAt(0) - 64) }));
  const index = Array.from({ length: 27 }, () => []);
  pool.forEach((p, w) => p.codes.forEach((l, i) => index[l].push(w, i)));
  const uses = words.map((w) => w.used ?? 0);
  const rand = rng(seed);

  const goals = grids.map(({ count, level = 0, grid = 1, mystery = "", banned = [], wants = new Map(), specials = specialsWanted({ grid }) }) => {
    const needs = new Map(), no = new Set(banned);
    for (const ch of mystery) needs.set(ch.charCodeAt(0) - 64, (needs.get(ch.charCodeAt(0) - 64) ?? 0) + 1);
    const allowed = words.flatMap((w, i) => ((w.level ?? 0) > level || no.has(w.answer) || w.answer.length > Math.max(maxRows, CROSSED.maxCols) ? [] : [i]));
    return { count, rows: maxRows, needs, specials, locks: lockSizes({ level, grid }), allowed, base: words.map((w) => wants.get(w.answer) ?? 0), wants: [], free: [] };
  });
  /** Mots disponibles pour une grille et intérêt de chacun, selon ce que les autres grilles utilisent. */
  const share = (goal, s) => {
    goal.free = [];
    for (const w of goal.allowed) {
      const elsewhere = uses[w] - (s.start[w] >= 0 ? 1 : 0);
      if (elsewhere >= maxUses) continue;
      goal.free.push(w);
      goal.wants[w] = goal.base[w] + (maxUses === 1 ? 0 : elsewhere === 0 ? (words[w].must ? WEIGHT.must : WEIGHT.first) : elsewhere === maxUses - 1 ? WEIGHT.last : 0);
    }
  };
  const count = (s, by) => { for (const w of s.placed) uses[w] += by; };

  let hot = 14;
  const now = goals.map((goal, g) => {
    const s = emptyState(pool, maxRows);
    share(goal, s);
    for (const { answer, row, col, dir } of grids[g].from ?? []) {
      const w = pool.findIndex((p) => p.answer === answer), way = dir === "down" ? DOWN : ACROSS, start = (row + 1) * S + col + 1;
      if (goal.free.includes(w) && s.start[w] < 0 && fits(s, pool[w].codes, start, way, maxRows) >= 0) place(s, pool, w, start, way);
    }
    if (s.placed.length) hot = 6; // un placement de départ est amélioré, pas refait
    keepLargest(s, pool);
    complete(s, pool, index, goal, rand, 5);
    count(s, 1);
    return s;
  });
  const order = grids.flatMap((g, i) => Array(g.turns ?? 1).fill(i));
  let total = 0, best = [...now], bestTotal = 0; // gain depuis le départ
  for (let step = 0, all = steps * grids.length; step < all; step++) {
    const heat = hot * (1 - step / all) + 0.5;
    const g = order[Math.floor(rand() * order.length)], goal = goals[g], s = now[g];
    if (!s.placed.length) continue;
    share(goal, s);
    const next = change(s, pool, index, goal, rand);
    const gain = rate(next, pool, goal) - rate(s, pool, goal);
    if (gain < 0 && rand() >= Math.exp(gain / heat)) continue;
    count(s, -1);
    count(next, 1);
    now[g] = next;
    total += gain;
    if (total > bestTotal) { best = [...now]; bestTotal = total; }
  }

  return best.map((s, g) => {
    const at = s.placed.map((w) => ({ w, row: Math.floor(s.start[w] / S), col: s.start[w] % S, down: s.dir[w] === DOWN }));
    const r0 = Math.min(...at.map((p) => p.row)), c0 = Math.min(...at.map((p) => p.col));
    const placed = at.map(({ w, row, col, down }) => ({ answer: words[w].answer, row: row - r0, col: col - c0, dir: down ? "down" : "across" }));
    const { level = 0, grid = 1, mystery = "" } = grids[g], size = sizeOf(placed);
    const errors = layoutErrors({ level, grid, ...size, words: placed }, mystery);
    if (placed.length < grids[g].count) errors.unshift(`${placed.length} mots placés sur ${grids[g].count}`);
    return { ...size, placed, errors };
  });
}

/** Une seule grille : essaie jusqu'à `tries` graines et renvoie la première dans la cible, sinon la moins mauvaise. */
export function composeGrid(words, grid, seed, { tries = 1, ...options } = {}) {
  let best = null;
  for (let k = 0; k < tries && !(best && !best.errors.length); k++) {
    const [found] = composeGrids(words, [{ count: words.length, ...grid, ...(k ? { from: [] } : {}) }], seed + k * 7919, options);
    if (!best || found.errors.length < best.errors.length) best = found;
  }
  return best;
}

const sizeOf = (placed) => ({
  width: Math.max(...placed.map((p) => p.col + (p.dir === "across" ? p.answer.length : 1))),
  height: Math.max(...placed.map((p) => p.row + (p.dir === "down" ? p.answer.length : 1))),
});

// ───────────────────────────── Placement enregistré dans le contenu

/** Placement à écrire dans le contenu (champ `layout`) : « ligne colonne sens MOT ». */
export const layoutLines = (placed) => placed.map((p) => `${p.row} ${p.col} ${p.dir} ${p.answer}`);

/** Lit des lignes « ligne colonne sens MOT » : [{ answer, row, col, dir }]. */
export const readLayout = (lines = []) =>
  lines.map((line) => {
    const m = /^(\d+) (\d+) (across|down) ([A-Z]+)$/.exec(line);
    if (!m) throw new Error(`« ${line} » : placement illisible, « ligne colonne across|down MOT » attendu`);
    return { answer: m[4], row: Number(m[1]), col: Number(m[2]), dir: m[3] };
  });

/** Grille d'un fichier de contenu à partir de son champ `layout` ; lève une erreur s'il ne correspond plus aux mots. */
export function savedLayout(src, name = "grille") {
  const placed = readLayout(src.layout), words = new Map(src.words.map((w) => [w.answer, w]));
  if (placed.length !== words.size || new Set(placed.map((p) => p.answer)).size !== words.size || placed.some((p) => !words.has(p.answer)))
    throw new Error(`${name} : « layout » ne place plus les mots de la grille (relance « npm run grids:place »).`);
  return { ...sizeOf(placed), placed: placed.map((p) => ({ ...words.get(p.answer), ...p })) };
}

/** Vrai si toutes les lettres du merge final ont chacune leur case. */
export function hasLetters(grid, answer) {
  const left = [...letterMap(grid.width, grid.height, grid.words).map.values()];
  return [...answer].every((ch) => { const i = left.indexOf(ch); return i >= 0 && left.splice(i, 1).length > 0; });
}

/** Tout ce qu'une grille proposée ne respecte pas, mot verrouillé et merge final compris. */
export function layoutErrors(grid, mystery = "") {
  const errors = crossedErrors(grid);
  if (lockSizes(grid).length && !pickLock(grid)) errors.push("aucun mot ne peut être verrouillé");
  if (!hasLetters(grid, mystery)) errors.push("il manque des lettres du merge final");
  return errors;
}
