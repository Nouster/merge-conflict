// #748 La grille du jour sur cet appareil. `daily:v1` (les résultats) suit le compte ; le reste est propre à l'appareil.
import { dayKey, parseDaily, target, trio, knownFromThemes, type Counts, type DailyDay, type DailyDays } from "./dailycore";
import { ALL_GRIDS } from "./config";
import { loadProgress } from "./storage";
import { readJson, writeJson } from "./syncstate";
import type { Grid } from "./types";

export type DailyGrid = Grid & { techno: string };
const modules = import.meta.glob<DailyGrid>("./daily/*.json", { eager: true, import: "default" });
const GRIDS = Object.values(modules);
export const COUNTS: Counts = {};
for (const g of GRIDS) COUNTS[g.techno] = Math.max(COUNTS[g.techno] ?? 0, g.grid ?? 1);

/** La grille prête à jouer : règles du niveau 1, une branche `daily/<techno>`, hors des branches du jeu. */
export function dailyGrid(techno: string, k: number, title: string): DailyGrid | undefined {
  const g = GRIDS.find((x) => x.techno === techno && x.grid === k);
  return g && { ...g, theme: `daily-${techno}`, level: 1, title, branch: `daily/${techno}` };
}

export const today = () => dayKey(new Date());
export const loadDays = (): DailyDays => parseDaily(readJson<unknown>("daily:v1", {}));

/** Le premier résultat d'un jour est gardé. */
export function recordDay(key: string, result: DailyDay) {
  const days = loadDays();
  if (!days[key]) writeJson("daily:v1", { ...days, [key]: result });
}

export interface Today {
  date: string;
  ids: string[];
  pick: string;
}

/** Le trio d'un jour, fixé à sa première lecture. */
export function choices(date = today()): Today {
  const saved = readJson<Today | null>("daily-today:v1", null);
  if (saved?.date === date && saved.ids?.length && saved.ids.every((t) => COUNTS[t])) return saved;
  const ids = trio(loadDays(), date, knownBranches(), COUNTS);
  return { date, ids, pick: ids[0] };
}
export const saveChoices = (t: Today) => writeJson("daily-today:v1", t);

const knownBranches = () => {
  const done = loadProgress();
  return knownFromThemes(ALL_GRIDS.filter((g) => done[g.id]).map((g) => g.theme));
};

export const previewTrio = (date: string) => trio(loadDays(), date, knownBranches(), COUNTS);

/** L'onglet Daily a été ouvert aujourd'hui : son point s'éteint. */
export const markDailySeen = () => writeJson("daily-seen:v1", today());
export const dailyDue = () => readJson<string>("daily-seen:v1", "") !== today() && target(loadDays(), today()) !== null;
/** La grille d'aujourd'hui est faite : la première case de l'icône s'allume. */
export const dailyDone = () => {
  const days = loadDays(), now = today();
  return target(days, now) === null && Object.values(days).some((d) => d.on === now);
};

// Jours dont les points ont déjà été vus dans Stats (gain vert depuis la dernière visite)
const SEEN = "daily-points-seen:v1";

/** Visite de Stats : les jours déjà vus ; ceux de maintenant les remplacent. La toute première fois, seul aujourd'hui est nouveau. */
export function takeDailySeen(days: DailyDays): Set<string> {
  const seen = readJson<string[] | null>(SEEN, null) ?? Object.keys(days).filter((k) => days[k].on !== today());
  writeJson(SEEN, Object.keys(days));
  return new Set(seen);
}

/** Avant d'écrire la sauvegarde en ligne : les jours venus d'un autre appareil comptent comme vus. */
export function syncDailySeen(after: DailyDays) {
  const seen = readJson<string[] | null>(SEEN, null);
  if (!seen) return;
  const local = loadDays();
  writeJson(SEEN, [...seen, ...Object.keys(after).filter((k) => !local[k])]);
}

/** git reset --hard. */
export function resetDaily() {
  writeJson("daily:v1", {});
  writeJson("daily-today:v1", null);
  writeJson("daily-seen:v1", "");
  writeJson(SEEN, null);
}
