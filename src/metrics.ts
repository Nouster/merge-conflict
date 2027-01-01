// #805 Mesures anonymes : envoi de « +1 » sans compte ni identifiant, sur le modèle de funnel.ts.
// Les repères restent sur l'appareil. Rien n'est gardé ni envoyé si le navigateur demande à ne pas être suivi.
import { COMMIT, IS_DEVELOP } from "./env";
import { optedOut, send } from "./funnel";
import { addError, addFinished, addSolved, errorName, newEntry, onLaunch, scriptPosition, take, type Entry, type Finished, type How, type Tracked } from "./metricscore";
import { GRID_VERSION } from "./scorecore";
import { loadGridSave, loadProgress } from "./storage";

const PREFIX = IS_DEVELOP ? "merge-conflict:develop:" : "merge-conflict:";
const GRIDS = `${PREFIX}metrics:v1`;
const LAST = `${PREFIX}momentum:v1`;
/** Erreurs techniques envoyées au plus par visite. */
const MAX_REPORTS = 5;

const read = <T>(key: string, empty: T): T => {
  try {
    return (JSON.parse(localStorage.getItem(key) ?? "null") as T) ?? empty;
  } catch {
    return empty;
  }
};
const write = (key: string, value: unknown) => {
  try {
    if (value === null) localStorage.removeItem(key);
    else localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch {
    return false; // navigation privée : rien n'est compté
  }
};
const grids = () => read<Record<string, Tracked>>(GRIDS, {});

/** Envoie en une requête ce qui attend pour cette grille. */
function flush(id: string) {
  const all = grids();
  const e = all[id];
  if (!e || optedOut()) return;
  const { batch, rest } = take(e);
  if (!batch && rest !== 0) return;
  // le repère d'abord : jamais deux fois la même chose
  if (write(GRIDS, { ...all, [id]: rest }) && batch) send("count_grid", { p_grid: id, p_version: e.v, p_steps: batch.s, p_words: batch.w });
}
const flushAll = () => Object.keys(grids()).forEach(flush);

/** Change l'état gardé d'une grille ; `change` rend vrai s'il faut envoyer tout de suite. */
function update(id: string, change: (e: Entry) => boolean | void) {
  const all = grids();
  const e = all[id];
  if (!e || optedOut()) return;
  const now = change(e);
  if (write(GRIDS, all) && now) flush(id);
}

export interface GridMetrics {
  error(word: number): void;
  solved(word: number, how: How, total: number, open: number[]): void;
  /** La grille est quittée. */
  leave(): void;
}

/**
 * Au lancement d'une grille de branche (ni Daily, ni examen). Rend le suivi de sa première partie,
 * sauf en duel : les duels ne comptent ni les étapes ni les mots.
 */
export function launchGrid(id: string, duel: boolean): GridMetrics | undefined {
  if (optedOut()) return;
  const { count, keep } = onLaunch(read<Finished | null>(LAST, null), id, Date.now());
  if (!keep) write(LAST, null);
  if (count) send("count_momentum", { p_level: count, p_step: "next" });
  if (duel) return;
  const all = grids();
  if (all[id] === undefined) {
    // déjà finie ou entamée avant la mesure : ce n'est pas une première partie
    const first = !loadProgress()[id] && loadGridSave(id) === undefined;
    if (!write(GRIDS, { ...all, [id]: first ? newEntry(GRID_VERSION) : 0 })) return;
    flush(id);
  }
  return {
    error: (word) => update(id, (e) => addError(e, word)),
    solved: (word, how, total, open) => update(id, (e) => addSolved(e, word, how, total, open)),
    leave: () => flush(id),
  };
}

/** La grille est finie (écran de fin). */
export function finishGrid(id: string, level: number, duel: boolean) {
  if (optedOut()) return;
  if (write(LAST, { grid: id, level, at: Date.now() })) send("count_momentum", { p_level: level, p_step: "finished" });
  if (!duel) update(id, (e) => (addFinished(e), true));
}

const device = () => (!matchMedia("(pointer: coarse)").matches ? "desktop" : Math.min(screen.width, screen.height) < 600 ? "phone" : "tablet");

/** À appeler au démarrage : envoie les restes, puis surveille le départ et les erreurs non rattrapées. */
export function startMetrics() {
  flushAll();
  window.addEventListener("pagehide", flushAll);
  document.addEventListener("visibilitychange", () => document.visibilityState === "hidden" && flushAll());
  const seen = new Set<string>();
  const report = (error: unknown, where: string) => {
    const pos = scriptPosition(where, location.origin);
    // Sans erreur ni script du jeu (extension, « Script error. ») : rien à corriger chez nous
    if (optedOut() || (!pos && !(error instanceof Error))) return;
    const name = errorName(error);
    if (seen.size >= MAX_REPORTS || seen.has(`${name} ${pos}`)) return;
    seen.add(`${name} ${pos}`);
    send("count_error", { p_app: COMMIT || "dev", p_device: device(), p_name: name, p_pos: pos });
  };
  window.addEventListener("error", (e) => report(e.error, e.filename ? `${e.filename}:${e.lineno}:${e.colno}` : ""));
  window.addEventListener("unhandledrejection", (e) => report(e.reason, String((e.reason as Error | undefined)?.stack ?? "")));
}
