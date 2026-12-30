// Les mots d'un examen sont choisis ET placés ensemble, pour qu'ils se croisent le plus possible.
// Recherche locale : on retire quelques mots, on complète avec les meilleurs candidats, on garde si la grille y gagne.
// Même principe que scripts/lib/crossed.mjs (grilles du jeu, calculées à l'avance), en plus court : ici le joueur attend.
// Logique pure, sans navigateur ; le résultat ne dépend que des mots et du hasard fourni, jamais de la vitesse de l'appareil.

export interface LayoutWord {
  answer: string;
  /** Branche du mot. */
  theme: string;
}

export interface LayoutGoal {
  /** Nombre de mots voulu. */
  count: number;
  cols: number;
  rows: number;
  /** Mots d'une même branche au plus. */
  perTheme: number;
  /** Nombre de retouches essayées. */
  steps: number;
}

export interface PlacedWord<T> {
  w: T;
  row: number;
  col: number;
  dir: "across" | "down";
}

/** Un croisement vaut 10. `isolated` : mot tenu par une seule case ; `cell` : case du rectangle qui entoure la grille. */
const WEIGHT = { cross: 10, missing: 60, isolated: 25, cell: 0.25 };
/** Part de hasard dans le choix d'un emplacement. */
const NOISE = 12;
/** Une grille un peu moins bonne est parfois gardée, de moins en moins souvent. */
const HOT = 14;

interface State {
  /** 0 : case vide. */
  letter: Uint8Array;
  /** Le mot horizontal et le mot vertical de chaque case, -1 sans mot. */
  by: [Int16Array, Int16Array];
  /** Case de départ de chaque mot, -1 s'il n'est pas posé. */
  start: Int16Array;
  dir: Uint8Array;
  placed: number[];
}

const copy = (s: State): State => ({ letter: s.letter.slice(), by: [s.by[0].slice(), s.by[1].slice()], start: s.start.slice(), dir: s.dir.slice(), placed: [...s.placed] });

/** Compose une grille avec des mots tous différents ; elle a moins de `count` mots s'il n'y a pas la place. */
export function composeLayout<T extends LayoutWord>(pool: T[], goal: LayoutGoal, rand: () => number): PlacedWord<T>[] {
  const { count, cols, rows } = goal;
  const width = cols + 2; // une bordure vide évite les contrôles de bord
  const size = width * (rows + 2);
  const step = [1, width];
  const codes = pool.map((p) => Uint8Array.from(p.answer, (ch) => ch.charCodeAt(0)));
  /** Pour chaque lettre : les mots qui la contiennent et sa place, en paires. */
  const index = new Map<number, number[]>();
  codes.forEach((c, w) => c.forEach((l, i) => index.set(l, [...(index.get(l) ?? []), w, i])));

  /** Croisements obtenus en posant le mot ici, -1 si c'est impossible. */
  const fits = (s: State, w: number, start: number, dir: number): number => {
    const n = codes[w].length, d = step[dir], side = step[1 - dir];
    const row = Math.floor(start / width), col = start % width;
    if (row < 1 || col < 1 || (dir ? row + n - 1 > rows : col + n - 1 > cols)) return -1;
    if (s.letter[start - d] || s.letter[start + d * n]) return -1;
    let crossed = 0;
    for (let i = 0, k = start; i < n; i++, k += d) {
      if (s.letter[k]) {
        if (s.letter[k] !== codes[w][i] || s.by[dir][k] >= 0) return -1;
        crossed++;
      } else if (s.letter[k - side] || s.letter[k + side]) return -1;
    }
    return crossed;
  };
  const place = (s: State, w: number, start: number, dir: number) => {
    codes[w].forEach((l, i) => {
      s.letter[start + step[dir] * i] = l;
      s.by[dir][start + step[dir] * i] = w;
    });
    s.start[w] = start;
    s.dir[w] = dir;
    s.placed.push(w);
  };
  const remove = (s: State, w: number) => {
    if (s.start[w] < 0) return; // déjà sorti avec un voisin
    const dir = s.dir[w], d = step[dir], start = s.start[w], n = codes[w].length;
    for (let i = 0, k = start; i < n; i++, k += d) {
      s.by[dir][k] = -1;
      if (s.by[1 - dir][k] < 0) s.letter[k] = 0;
    }
    s.start[w] = -1;
    s.placed.splice(s.placed.indexOf(w), 1);
    // Deux lettres restées côte à côte formeraient une suite imprévue : le mot qui croisait la seconde sort aussi
    for (let i = 1, k = start; i < n; i++, k += d) if (s.letter[k] && s.letter[k + d] && s.by[1 - dir][k + d] >= 0) remove(s, s.by[1 - dir][k + d]);
  };
  const neighbours = (s: State, w: number): number[] => {
    const out: number[] = [], other = s.by[1 - s.dir[w]];
    for (let i = 0, k = s.start[w]; i < codes[w].length; i++, k += step[s.dir[w]]) if (other[k] >= 0) out.push(other[k]);
    return out;
  };
  /** Ne garde que le plus grand bloc de mots reliés. */
  const keepLargest = (s: State) => {
    const left = new Set(s.placed);
    let best: number[] = [];
    for (const first of s.placed) {
      if (!left.delete(first)) continue;
      const group = [first];
      for (let i = 0; i < group.length; i++) for (const n of neighbours(s, group[i])) if (left.delete(n)) group.push(n);
      if (group.length > best.length) best = group;
    }
    for (const w of s.placed.filter((x) => !best.includes(x))) remove(s, w);
  };
  /** Ajoute des mots, le meilleur emplacement d'abord (avec un peu de hasard). */
  const complete = (s: State) => {
    const themes = new Map<string, number>();
    const add = (w: number, start: number, dir: number) => {
      place(s, w, start, dir);
      themes.set(pool[w].theme, (themes.get(pool[w].theme) ?? 0) + 1);
    };
    for (const w of s.placed) themes.set(pool[w].theme, (themes.get(pool[w].theme) ?? 0) + 1);
    if (!s.placed.length) {
      const w = Math.floor(rand() * pool.length);
      add(w, Math.ceil(rows / 2) * width + 1 + Math.floor((cols - codes[w].length) / 2), 0);
    }
    // Une partie de la réserve seulement à chaque passage : plus rapide, et plus varié
    const open = pool.map(() => pool.length <= count || rand() < 0.6);
    // Emplacements possibles, en triplets mot, départ, sens : tenus à jour après chaque mot plutôt que cherchés à nouveau
    const spots: number[] = [];
    const look = (k: number) => {
      const dir = s.by[0][k] < 0 ? 0 : s.by[1][k] < 0 ? 1 : -1;
      if (dir < 0) return;
      const list = index.get(s.letter[k])!;
      for (let j = 0; j < list.length; j += 2) {
        const start = k - list[j + 1] * step[dir];
        if (open[list[j]] && s.start[list[j]] < 0 && start >= width) spots.push(list[j], start, dir);
      }
    };
    for (let k = width; k < size - width; k++) if (s.letter[k]) look(k);
    while (s.placed.length < count) {
      let best = -1, top = -Infinity, kept = 0;
      for (let j = 0; j < spots.length; j += 3) {
        const w = spots[j];
        if (s.start[w] >= 0 || (themes.get(pool[w].theme) ?? 0) >= goal.perTheme) continue;
        const crossed = fits(s, w, spots[j + 1], spots[j + 2]);
        if (crossed < 1) continue; // une place perdue ne revient pas : les lettres ne font que s'ajouter
        const score = crossed * WEIGHT.cross + rand() * NOISE;
        if (score > top) {
          top = score;
          best = kept;
        }
        spots[kept] = w;
        spots[kept + 1] = spots[j + 1];
        spots[kept + 2] = spots[j + 2];
        kept += 3;
      }
      if (best < 0) return;
      const [w, start, dir] = spots.slice(best, best + 3);
      spots.length = kept;
      add(w, start, dir);
      for (let i = 0; i < codes[w].length; i++) look(start + i * step[dir]);
    }
  };
  const rate = (s: State): number => {
    let links = 0, isolated = 0, r0 = rows, r1 = 1, c0 = cols, c1 = 1;
    for (const w of s.placed) {
      const crossed = neighbours(s, w).length, n = codes[w].length - 1;
      const row = Math.floor(s.start[w] / width), col = s.start[w] % width;
      links += crossed;
      if (crossed < 2) isolated++;
      r0 = Math.min(r0, row);
      c0 = Math.min(c0, col);
      r1 = Math.max(r1, row + (s.dir[w] ? n : 0));
      c1 = Math.max(c1, col + (s.dir[w] ? 0 : n));
    }
    return (links / 2) * WEIGHT.cross - isolated * WEIGHT.isolated - (count - s.placed.length) * WEIGHT.missing - (r1 - r0 + 1) * (c1 - c0 + 1) * WEIGHT.cell;
  };
  /** Copie de la grille où 1 à 8 mots ont été retirés, au hasard ou autour d'un mot, puis remplacés. */
  const change = (s: State): State => {
    const next = copy(s), n = 1 + Math.floor(rand() * 8);
    const pick = () => next.placed[Math.floor(rand() * next.placed.length)];
    if (rand() < 0.6) for (let i = 0; i < n && next.placed.length > 1; i++) remove(next, pick());
    else {
      const center = pick();
      for (const w of [center, ...neighbours(next, center)].slice(0, n)) if (next.placed.length > 1) remove(next, w);
    }
    keepLargest(next);
    complete(next);
    return next;
  };

  if (!pool.length) return [];
  let now: State = { letter: new Uint8Array(size), by: [new Int16Array(size).fill(-1), new Int16Array(size).fill(-1)], start: new Int16Array(pool.length).fill(-1), dir: new Uint8Array(pool.length), placed: [] };
  complete(now);
  let score = rate(now), best = now, top = score;
  for (let i = 0; i < goal.steps; i++) {
    const next = change(now), gain = rate(next) - score;
    if (gain < 0 && rand() >= Math.exp(gain / (HOT * (1 - i / goal.steps) + 0.5))) continue;
    now = next;
    score += gain;
    if (score > top) {
      best = now;
      top = score;
    }
  }
  return best.placed.map((w) => ({ w: pool[w], row: Math.floor(best.start[w] / width), col: best.start[w] % width, dir: best.dir[w] ? "down" : "across" }));
}
