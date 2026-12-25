// #173 Mode Hotfix : règles pures (planning des incidents, chrono, SLA, jetons, grille générée).
// Aucun import, aucune API du navigateur : ce module est testé tel quel par `node --test` (scripts/lib/hotfix.test.mjs).

/** Chrono de départ selon le niveau d'origine (secondes). */
export const HOTFIX_CLOCK: Record<number, number> = { 1: 120, 2: 105, 3: 90 };
/** Mot juste : +10 s. Erreur : −5 s. À tous les niveaux. */
export const HOTFIX_BONUS = 10;
export const HOTFIX_PENALTY = 5;
/** Nombre de mots d'un hotfix. */
export const HOTFIX_WORDS = 6;
/** Deux incidents par jour. */
export const INCIDENTS_PER_DAY = 2;
/** Grade à partir duquel le mode est ouvert (indice dans GRADES : Alternant·e). */
export const HOTFIX_GRADE = 1;
/** Fenêtre où un incident peut tomber (heures locales) et écart minimal entre les deux incidents d'un jour. */
export const WINDOW = { from: 8 * 60, to: 21 * 60, gap: 2 * 60 };

export const clockFor = (level: number) => HOTFIX_CLOCK[level] ?? HOTFIX_CLOCK[1];

/** « 1:45 » */
export const fmtClock = (sec: number) => `${Math.floor(sec / 60)}:${String(Math.floor(sec % 60)).padStart(2, "0")}`;
/** « 01:44 » */
export const fmtMmss = (sec: number) => `${String(Math.floor(sec / 60)).padStart(2, "0")}:${String(Math.floor(sec % 60)).padStart(2, "0")}`;

/** SLA d'un incident résolu : P1 en 60 s ou moins, P2 en 90 s ou moins, P3 au-delà. */
export function slaFor(seconds: number): "P1" | "P2" | "P3" {
  return seconds <= 60 ? "P1" : seconds <= 90 ? "P2" : "P3";
}

/** Jetons de debug d'un hotfix : 0 avant Alternant·e, puis +1 par grade, 3 au plus. */
export const hotfixTokens = (gradeIndex: number) => (gradeIndex < HOTFIX_GRADE ? 0 : Math.min(3, gradeIndex));

/** Le mode est ouvert à partir du grade Alternant·e (2e grade). */
export const hotfixUnlocked = (gradeIndex: number) => gradeIndex >= HOTFIX_GRADE;

/** Tag du patch : v1.0.<p>. */
export const patchTag = (p: number) => `v1.0.${p}`;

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

// ───────────────────────────── planning

/** Jour local « 2026-12-07 ». */
export function dayOf(t: number): string {
  const d = new Date(t);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}

/** Minuit local qui ouvre ce jour (timestamp). */
export function startOfDay(day: string): number {
  const [y, m, d] = day.split("-").map(Number);
  return new Date(y, m - 1, d).getTime();
}

/** Minuit local qui ferme ce jour : l'incident n'est plus jouable à partir de là. */
export function endOfDay(day: string): number {
  const [y, m, d] = day.split("-").map(Number);
  return new Date(y, m - 1, d + 1).getTime();
}

/**
 * Les deux heures d'incident d'un jour pour un appareil, en minutes depuis minuit (triées).
 * Tirées au hasard dans la fenêtre 8 h – 21 h, à au moins 2 h d'écart : aucun créneau fixe, rien d'affiché.
 */
export function incidentMinutes(day: string, device: string): number[] {
  const rand = rng(hash32(`${day}|${device}|hotfix`));
  const span = WINDOW.to - WINDOW.from;
  // La seconde heure est tirée dans ce qui reste une fois l'écart retiré : l'écart est toujours tenu.
  const a = Math.floor(rand() * (span - WINDOW.gap));
  const b = Math.floor(rand() * (span - WINDOW.gap));
  const [lo, hi] = a <= b ? [a, b] : [b, a];
  return [WINDOW.from + lo, WINDOW.from + hi + WINDOW.gap];
}

/** Timestamps des incidents d'un jour. */
export function incidentTimes(day: string, device: string): number[] {
  const base = startOfDay(day);
  return incidentMinutes(day, device).map((m) => {
    const d = new Date(base);
    d.setHours(Math.floor(m / 60), m % 60, 0, 0);
    return d.getTime();
  });
}

/** Créneaux du jour (0, 1) déjà tombés à l'instant `now`. */
export const dueSlots = (now: number, device: string): number[] =>
  incidentTimes(dayOf(now), device)
    .map((t, slot) => ({ t, slot }))
    .filter((x) => x.t <= now)
    .map((x) => x.slot);

// ───────────────────────────── incidents

export type IncidentStatus = "pending" | "won" | "lost" | "missed";

export interface HotfixWord {
  answer: string;
  clue: string;
  fact: string;
  theme: string;
  /** #177 Définition d'origine, gardée pour le post-mortem quand `clue` est une alternative. */
  orig?: string;
  number: number;
  dir: "across" | "down";
  row: number;
  col: number;
}

export interface Incident {
  /** Numéro de l'incident : +1 à chaque incident reçu, gagné, perdu ou manqué. */
  n: number;
  day: string;
  slot: number;
  /** Quand il est apparu. */
  at: number;
  level: number;
  /** Branche du commit d'origine (feat(<theme>): niveau <level>). */
  theme: string;
  width: number;
  height: number;
  words: HotfixWord[];
  status: IncidentStatus;
  /** Partie lancée : le chrono tourne jusqu'à `deadline` (bonus et pénalités l'avancent ou le reculent). */
  startedAt?: number;
  deadline?: number;
  /** Mots déjà trouvés (indices), pour reprendre après un rechargement. */
  found?: number[];
  /** Fin de partie. */
  seconds?: number;
  sla?: "P1" | "P2" | "P3";
  tag?: string;
  /** Alerte déjà sonnée (le pager ne sonne qu'une fois), alerte repoussée (Snooze). */
  alerted?: boolean;
  snoozed?: boolean;
  /** Fin vue sur l'accueil (l'animation du graph ne se joue qu'une fois). */
  shown?: boolean;
}

export interface HotfixState {
  device: string;
  /** Compteur d'incidents reçus. */
  count: number;
  /** Compteur de patchs (victoires) : v1.0.<patch>. */
  patch: number;
  incidents: Incident[];
  /** Créneaux déjà traités (« 2026-12-07#0 »), même quand aucun incident n'a pu être créé. */
  slots: string[];
  /** Conseil « hint: » déjà montré. */
  hintSeen: boolean;
}

export const emptyState = (device: string): HotfixState => ({ device, count: 0, patch: 0, incidents: [], slots: [], hintSeen: false });

/**
 * Fait avancer le planning : les incidents d'un jour passé non joués deviennent « manqués » (sans pénalité),
 * ceux dont le chrono est fini deviennent perdus, et chaque créneau tombé aujourd'hui crée un incident (si `make` en fournit un).
 * Renvoie les incidents créés.
 */
export function advance(
  state: HotfixState,
  now: number,
  unlocked: boolean,
  make: (n: number, day: string, slot: number) => Omit<Incident, "n" | "day" | "slot" | "at" | "status"> | null,
): Incident[] {
  const today = dayOf(now);
  for (const inc of state.incidents) {
    if (inc.status !== "pending") continue;
    if (inc.deadline !== undefined && now >= inc.deadline) {
      inc.status = "lost";
      inc.found ??= [];
    } else if (inc.startedAt === undefined && now >= endOfDay(inc.day)) inc.status = "missed";
  }
  const created: Incident[] = [];
  if (!unlocked) return created;
  for (const slot of dueSlots(now, state.device)) {
    const id = `${today}#${slot}`;
    if (state.slots.includes(id)) continue;
    const body = make(state.count + 1, today, slot);
    if (!body) continue; // pas de niveau jouable : le créneau sera retenté à la prochaine ouverture
    state.slots.push(id);
    state.count++;
    const inc: Incident = { ...body, n: state.count, day: today, slot, at: now, status: "pending" };
    state.incidents.push(inc);
    created.push(inc);
  }
  // On ne garde que les derniers jours : le graph n'en montre que deux
  state.slots = state.slots.filter((s) => s >= dayOf(now - 3 * 864e5));
  if (state.incidents.length > 6) state.incidents = state.incidents.slice(-6);
  return created;
}

/** Les incidents montrés sur le graph : les deux derniers reçus. */
export const visibleIncidents = (state: HotfixState) => state.incidents.slice(-INCIDENTS_PER_DAY);

/** Incident encore jouable (apparu, pas encore joué, avant minuit). */
export const isPlayable = (inc: Incident, now: number) =>
  inc.status === "pending" && (inc.startedAt !== undefined ? (inc.deadline ?? 0) > now : now < endOfDay(inc.day));

// ───────────────────────────── chrono

/** Secondes restantes (jamais négatives). */
export const remaining = (deadline: number, now: number) => Math.max(0, (deadline - now) / 1000);

/** Le chrono passe sous un seuil (en secondes) entre deux lectures. */
export const crossed = (before: number, after: number, at: number) => before > at && after <= at;

// ───────────────────────────── choix du niveau et des mots

export interface Candidate {
  answer: string;
  clue: string;
  fact: string;
  theme: string;
  /** #177 Définitions alternatives : en Hotfix, la première remplace la définition d'origine. */
  alt?: string[];
}

/** #177 Définition montrée en Hotfix : l'alternative si le mot en a une, sinon la définition d'origine. */
export const hotfixClue = (w: Pick<Candidate, "clue" | "alt">): { clue: string; orig?: string } => {
  const alt = w.alt?.find((a) => a.trim());
  return alt ? { clue: alt, orig: w.clue } : { clue: w.clue };
};

export interface LevelPool {
  level: number;
  /** Branches dont un niveau de ce numéro a été joué (origine possible du hotfix). */
  played: string[];
  /** Mots déjà vus (notion débloquée) des grilles de ce niveau, toutes branches mêlées. */
  seen: Candidate[];
}

/** Niveaux éligibles : déjà joués, avec au moins 6 mots déjà vus. */
export const eligibleLevels = (pools: LevelPool[]) => pools.filter((p) => p.played.length > 0 && p.seen.length >= HOTFIX_WORDS);

/**
 * Tire le niveau d'origine, la branche d'origine et une grille de 6 mots. Si aucune grille ne se construit
 * avec un niveau, on essaie d'autres mots du même niveau, puis un autre niveau éligible.
 */
export function drawIncident(pools: LevelPool[], seed: number): { level: number; theme: string; width: number; height: number; words: HotfixWord[] } | null {
  const rand = rng(seed);
  for (const pool of shuffle(eligibleLevels(pools), rand)) {
    // Les mots courts tiennent sur un téléphone : on les préfère quand il y en a assez
    const short = pool.seen.filter((w) => w.answer.length <= MAX_LEN);
    const words = short.length >= HOTFIX_WORDS ? short : pool.seen;
    let best: { width: number; height: number; words: HotfixWord[] } | null = null;
    for (let attempt = 0; attempt < 16; attempt++) {
      const grid = buildCrossword(shuffle(words, rand).slice(0, HOTFIX_WORDS), rand);
      if (grid && (!best || Math.max(grid.width, grid.height) < Math.max(best.width, best.height))) best = grid;
      if (best && Math.max(best.width, best.height) <= TARGET) break;
    }
    if (best) {
      const theme = pool.played[Math.floor(rand() * pool.played.length)];
      return { level: pool.level, theme, ...best };
    }
  }
  return null;
}

/** Longueur maximale préférée d'un mot, et taille visée de la grille (environ 8 × 9). */
const MAX_LEN = 8;
const TARGET = 9;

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
function greedy(words: Candidate[], max?: { width: number; height: number }): Placed[] | null {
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
            if (max && (b.w > max.width || b.h > max.height)) continue;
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
function numbered(placed: Placed[]): HotfixWord[] {
  const b = bounds(placed);
  const list = placed.map((p) => ({ ...p, row: p.row - b.r0, col: p.col - b.c0 }));
  const starts = [...new Set(list.map((p) => key(p.row, p.col)))].sort((a, z) => {
    const [ar, ac] = a.split(",").map(Number), [zr, zc] = z.split(",").map(Number);
    return ar - zr || ac - zc;
  });
  return list
    .map((p) => ({ answer: p.w.answer, ...hotfixClue(p.w), fact: p.w.fact, theme: p.w.theme, number: starts.indexOf(key(p.row, p.col)) + 1, dir: p.dir, row: p.row, col: p.col }))
    .sort((a, z) => a.number - z.number || (a.dir === z.dir ? 0 : a.dir === "across" ? -1 : 1));
}

/**
 * Petite grille de mots croisés construite à la volée : chaque mot croise un mot déjà posé, aucune lettre ne touche
 * un autre mot sur le côté, les cases avant et après un mot restent vides. Plusieurs mélanges, la plus compacte gagne.
 * `max` : dimensions à ne pas dépasser (examens, #550).
 */
export function buildCrossword(words: Candidate[], rand: () => number, tries = 40, max?: { width: number; height: number }): { width: number; height: number; words: HotfixWord[] } | null {
  if (words.length < 2) return null;
  let best: { placed: Placed[]; area: number } | null = null;
  for (let t = 0; t < tries; t++) {
    // Le mot le plus long au centre d'abord, une fois sur deux : il donne plus de croisements
    const order = shuffle(words, rand);
    if (t % 2 === 0) order.sort((a, z) => z.answer.length - a.answer.length);
    const placed = greedy(order, max);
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
export function checkCrossword(g: { width: number; height: number; words: HotfixWord[] }): string[] {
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
