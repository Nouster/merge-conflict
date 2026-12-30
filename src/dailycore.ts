// #748 La grille du jour : technos, jours, rattrapage et choix des 3. Logique pure, sans navigateur (scripts/lib/dailycore.test.mjs).

export type Family = "web" | "server" | "system";
export interface Techno {
  name: string;
  /** Couleur de la techno : anneau, branche, label, bulle, puce. Jamais un vert (les verts sont ceux des cases). */
  color: string;
  family: Family;
}

/** La seule table des technos : les logos sont dans src/logos/daily/<id>.svg. */
export const TECHNOS: Record<string, Techno> = {
  html: { name: "HTML", color: "#ff7a45", family: "web" },
  css: { name: "CSS", color: "#e58cff", family: "web" },
  js: { name: "JavaScript", color: "#fbe945", family: "web" },
  react: { name: "React", color: "#57b4ff", family: "web" },
  python: { name: "Python", color: "#ffb454", family: "server" },
  java: { name: "Java", color: "#ff86a8", family: "server" },
  php: { name: "PHP", color: "#8a8cff", family: "server" },
  bash: { name: "Bash", color: "#d0d7de", family: "system" },
  go: { name: "Go", color: "#6ff0f5", family: "system" },
  rust: { name: "Rust", color: "#b98d74", family: "system" },
};

/** Une grille finie, rangée au jour pour lequel elle compte. */
export interface DailyDay {
  /** Techno et numéro de la grille. */
  t: string;
  g: number;
  pts: number;
  errors: number;
  /** Jour où elle a été commencée (différent du jour compté pour un rattrapage). */
  on: string;
  /** Heure de fin (ms epoch) : sur deux appareils, la première finie est gardée. */
  at: number;
}
export type DailyDays = Record<string, DailyDay>;
/** Nombre de grilles livrées par techno. */
export type Counts = Record<string, number>;

const DAY = 86_400_000;
const utc = (key: string) => Date.parse(`${key}T00:00:00Z`);
const pad = (n: number) => String(n).padStart(2, "0");
/** Le jour de l'appareil (heure locale). */
export const dayKey = (d: Date) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
export const addDays = (key: string, n: number) => new Date(utc(key) + n * DAY).toISOString().slice(0, 10);
/** 0 : lundi, 6 : dimanche. */
export const weekday = (key: string) => (new Date(utc(key)).getUTCDay() + 6) % 7;
export const monday = (key: string) => addDays(key, -weekday(key));
/** Numéro de semaine ISO. */
export function weekNumber(key: string): number {
  const thursday = addDays(monday(key), 3);
  return Math.floor((utc(thursday) - utc(`${thursday.slice(0, 4)}-01-01`)) / (7 * DAY)) + 1;
}

/** Les jours de la semaine (lundi à vendredi) du jour `key`. */
export const weekOf = (key: string) => [0, 1, 2, 3, 4].map((i) => addDays(monday(key), i));

/**
 * Le jour que la grille d'aujourd'hui fait compter : le jour même en semaine ; le week-end, le premier jour manqué
 * de la semaine (un le samedi, un le dimanche). null : rien à jouer.
 */
export function target(days: DailyDays, today: string): string | null {
  if (weekday(today) < 5) return days[today] ? null : today;
  if (Object.values(days).some((d) => d.on === today)) return null;
  return weekOf(today).find((k) => !days[k]) ?? null;
}

/** Ce que dit la bulle d'un jour manqué de la semaine encore rattrapable ("" : rien). */
export function catchUpText(days: DailyDays, today: string, key: string): string {
  const wd = weekday(today);
  const missed = weekOf(today).filter((k) => !days[k] && (wd >= 5 || k < today));
  const playedToday = Object.values(days).some((d) => d.on === today);
  const left = wd < 5 ? 2 : wd === 5 ? (playedToday ? 1 : 2) : playedToday ? 0 : 1;
  const rank = missed.indexOf(key);
  if (rank < 0 || rank >= left) return "";
  if (wd < 5) return "Rattrapable ce week-end";
  return key === target(days, today) ? "À rattraper aujourd'hui" : "Rattrapable demain";
}

/** Le prochain jour après `today` où il y aura une grille à jouer, à résultats inchangés. */
export function nextPlayDay(days: DailyDays, today: string): string {
  for (let i = 1; i <= 7; i++) {
    const d = addDays(today, i);
    if (target(days, d)) return d;
  }
  return addDays(today, 1);
}

const playedGrids = (days: DailyDays, t: string) => Object.values(days).filter((d) => d.t === t);

/** La prochaine grille non jouée de la techno ; quand il n'en reste pas, celle jouée il y a le plus longtemps. */
export function nextGrid(days: DailyDays, t: string, count: number): number {
  const last = new Map<number, number>();
  for (const d of playedGrids(days, t)) last.set(d.g, Math.max(d.at, last.get(d.g) ?? 0));
  for (let g = 1; g <= count; g++) if (!last.has(g)) return g;
  return [...last].filter(([g]) => g <= count).sort((a, b) => a[1] - b[1])[0]?.[0] ?? 1;
}

const exhausted = (days: DailyDays, t: string, count: number) => new Set(playedGrids(days, t).map((d) => d.g).filter((g) => g <= count)).size >= count;

/** Branches du jeu où une grille finie fait « connaître » une techno du Daily. */
const FROM_BRANCH: Record<string, string[]> = {
  web: ["html", "css", "js"],
  poo: ["java"],
  spring: ["java"],
  patterns: ["java"],
  tests: ["java"],
  data: ["python"],
  git: ["bash"],
  devops: ["bash"],
  iac: ["bash"],
};
export const knownFromThemes = (themes: readonly string[]) => [...new Set(themes.flatMap((t) => FROM_BRANCH[t] ?? []))];

/** Tirage fixé par le jour : le même trio tant que le jour ne change pas. */
function seeded(seed: string) {
  let a = 2166136261;
  for (let i = 0; i < seed.length; i++) a = Math.imul(a ^ seed.charCodeAt(i), 16777619);
  return () => {
    a = Math.imul(a ^ (a >>> 15), 2246822507);
    a = Math.imul(a ^ (a >>> 13), 3266489909);
    return ((a ^= a >>> 16) >>> 0) / 4294967296;
  };
}

/**
 * Les 3 technos proposées le jour `date` : une connue, une voisine (même famille), une à découvrir (autre famille,
 * jamais jouée si possible). Celle jouée la veille ne revient pas, sauf si c'est la seule connue.
 */
export function trio(history: DailyDays, date: string, branches: readonly string[], counts: Counts): string[] {
  // Ce qui est joué le jour même ne change pas le choix du jour
  const days: DailyDays = Object.fromEntries(Object.entries(history).filter(([, d]) => d.on < date));
  const rand = seeded(date);
  const all = Object.keys(TECHNOS).filter((t) => counts[t]);
  const available = all.filter((t) => !exhausted(days, t, counts[t]));
  if (available.length < 3) {
    // Les grilles jouées il y a le plus longtemps reviennent
    const oldest = (t: string) => Math.min(...playedGrids(days, t).map((d) => d.at));
    available.push(...all.filter((t) => !available.includes(t)).sort((a, b) => oldest(a) - oldest(b)).slice(0, 3 - available.length));
  }
  const yesterday = new Set(Object.values(days).filter((d) => d.on === addDays(date, -1)).map((d) => d.t));
  const played = new Set(Object.values(days).map((d) => d.t));
  const familiar = new Set([...played, ...branches]);
  const out: string[] = [];
  const draw = (pool: string[]) => {
    const free = pool.filter((t) => available.includes(t) && !out.includes(t));
    const t = free[Math.floor(rand() * free.length)];
    if (t) out.push(t);
    return t;
  };
  const fresh = (list: string[]) => list.filter((t) => !yesterday.has(t));
  const known = all.filter((t) => familiar.has(t));
  const first = draw(fresh(known)) ?? draw(known) ?? draw(fresh(["html", "css", "bash"])) ?? draw(fresh(all));
  const family = first ? TECHNOS[first].family : "web";
  const others = fresh(all).filter((t) => TECHNOS[t].family !== family);
  if (!draw(fresh(all).filter((t) => TECHNOS[t].family === family))) draw(others);
  if (!draw(others.filter((t) => !played.has(t) && !familiar.has(t))) && !draw(others.filter((t) => !played.has(t)))) draw(others);
  while (out.length < 3 && (draw(fresh(all)) || draw(all)));
  return out;
}

/** Une partie en pause, telle que la page Daily la lit. */
interface Paused {
  score?: number;
  words?: { solved: boolean }[];
  cells?: Record<string, readonly unknown[]>;
}
/** Grille commencée : mots trouvés sur le total ; null sinon (une grille abandonnée ne garde que ses erreurs). */
export function startedWords(save: unknown): { found: number; total: number } | null {
  const s = save as Paused | null | undefined;
  if (!s?.words || !s.cells) return null;
  const found = s.words.filter((w) => w.solved).length;
  return found || s.score || Object.values(s.cells).some((c) => c[0] !== "") ? { found, total: s.words.length } : null;
}
/** Les commits de sa branche sur le graphe : un par quart de grille commencé, de 1 à 4. */
export const commitsOf = (p: { found: number; total: number } | null) => (p ? Math.min(4, Math.max(1, Math.ceil((p.found / p.total) * 4))) : 0);

/** Les points de toutes les grilles du jour : chaque jour compte une fois. */
export const dailyPoints = (days: DailyDays) => Object.values(days).reduce((n, d) => n + d.pts, 0);

/** La bulle d'un label : grilles, record et erreurs de la techno. */
export function labelStats(days: DailyDays, t: string) {
  const list = playedGrids(days, t);
  return { grids: list.length, best: Math.max(0, ...list.map((d) => d.pts)), errors: list.reduce((a, d) => a + d.errors, 0) };
}

/** Les technos déjà jouées, la dernière jouée en premier. */
export function playedTechnos(days: DailyDays): string[] {
  const sorted = Object.values(days).sort((a, b) => b.at - a.at);
  return [...new Set(sorted.map((d) => d.t))].filter((t) => TECHNOS[t]);
}

/** Le vert d'une case : 0 erreur, le plus fort ; 3 et plus, le plus foncé. */
export const greenOf = (errors: number) => Math.min(3, Math.max(0, errors));

/** Un seul point doré à la fois : Daily passe avant Setup. */
export function dotTab(at: string, daily: boolean, setup: boolean): "#/daily" | "#/setup" | null {
  if (daily && at !== "#/daily") return "#/daily";
  return setup && at !== "#/setup" ? "#/setup" : null;
}

// ───────────────────────────── sauvegarde

export function parseDaily(raw: unknown): DailyDays {
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) return {};
  const num = (x: unknown) => (typeof x === "number" && Number.isFinite(x) && x > 0 ? Math.floor(x) : 0);
  const isDay = (x: unknown): x is string => typeof x === "string" && /^\d{4}-\d{2}-\d{2}$/.test(x);
  const out: DailyDays = {};
  for (const [key, v] of Object.entries(raw)) {
    const d = v as Partial<DailyDay> | null;
    if (!isDay(key) || !d || typeof d.t !== "string" || !num(d.g)) continue;
    out[key] = { t: d.t, g: num(d.g), pts: num(d.pts), errors: num(d.errors), on: isDay(d.on) ? d.on : key, at: num(d.at) };
  }
  return out;
}

const rank = (d: DailyDay) => JSON.stringify([d.t, d.g, d.pts, d.errors, d.on]);
/** Deux appareils le même jour : le premier résultat fini est gardé. */
export function mergeDaily(a: DailyDays, b: DailyDays): DailyDays {
  const keys = [...new Set([...Object.keys(a), ...Object.keys(b)])].sort();
  return Object.fromEntries(
    keys.map((k) => {
      const x = a[k], y = b[k];
      if (!x || !y) return [k, x ?? y];
      return [k, x.at !== y.at ? (x.at < y.at ? x : y) : rank(x) <= rank(y) ? x : y];
    }),
  );
}
