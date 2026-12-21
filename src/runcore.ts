// #347 Envoi des runs, classement d'une grille et historique des essais (git reflog).
// La logique pure, sans navigateur (testée par node --test) : file d'envoi hors ligne, numéro d'essai,
// étiquettes de l'historique, message de rebase, formats.

export interface Run {
  /** Identifiant d'envoi choisi par l'appareil : un envoi refait ne crée pas de doublon côté serveur. */
  clientId: string;
  gridId: string;
  version: number;
  score: number;
  durationMs: number;
  mysteryMs: number | null;
  checks: number;
  wordTimesMs: number[];
  appVersion: string;
  /** #349 Run joué contre le fantôme d'un lien de duel : le duel est clos (close_duel) une fois le run envoyé. */
  duelCode?: string;
}

/** Un run prêt à être envoyé, d'après le résultat de la partie ; null si la durée manque (grille reprise d'une ancienne sauvegarde). */
export function buildRun(
  gridId: string,
  version: number,
  r: { score: number; stars: number; durationMs?: number; mysteryMs?: number; wordTimesMs?: number[] },
  appVersion: string,
  clientId: string,
  duelCode?: string,
): Run | null {
  if (r.durationMs === undefined || !Number.isFinite(r.durationMs)) return null;
  const duration = Math.max(0, Math.round(r.durationMs));
  return {
    clientId,
    gridId,
    version,
    score: Math.max(0, Math.round(r.score)),
    durationMs: duration,
    mysteryMs: r.mysteryMs === undefined ? null : Math.min(duration, Math.max(0, Math.round(r.mysteryMs))),
    checks: Math.min(3, Math.max(0, r.stars)),
    wordTimesMs: (r.wordTimesMs ?? []).slice(0, 40).map((t) => Math.min(duration, Math.max(0, Math.round(t)))),
    appVersion,
    ...(duelCode ? { duelCode } : {}),
  };
}

/** Un identifiant d'envoi : horodatage et tirage au sort (suffisant : unique par joueur côté serveur). */
export const newClientId = (now = Date.now(), rand = Math.random) => `${now.toString(36)}-${Math.floor(rand() * 36 ** 6).toString(36).padStart(6, "0")}`;

// ── File d'envoi hors ligne ────────────────────────────────────────────────────────────

/** Au plus 50 runs en attente : les plus anciens passent après les plus récents si la file déborde. */
export const QUEUE_MAX = 50;

const isRun = (x: unknown): x is Run => {
  if (typeof x !== "object" || x === null) return false;
  const r = x as Record<string, unknown>;
  const n = (v: unknown) => typeof v === "number" && Number.isFinite(v) && v >= 0;
  return (
    typeof r.clientId === "string" && r.clientId.length > 0 && r.clientId.length <= 64 &&
    typeof r.gridId === "string" && r.gridId.length > 0 && r.gridId.length <= 64 &&
    n(r.version) && n(r.score) && n(r.durationMs) && (r.mysteryMs === null || n(r.mysteryMs)) && n(r.checks) && (r.checks as number) <= 3 &&
    Array.isArray(r.wordTimesMs) && r.wordTimesMs.every(n) && typeof r.appVersion === "string" &&
    (r.duelCode === undefined || (typeof r.duelCode === "string" && /^[A-Z0-9]{5}$/.test(r.duelCode)))
  );
};

/** Relit la file gardée : les entrées abîmées sont ignorées. */
export const parseQueue = (raw: unknown): Run[] => (Array.isArray(raw) ? raw.filter(isRun).slice(-QUEUE_MAX) : []);

/** Ajoute un run à la file (sans doublon d'identifiant). */
export function enqueue(queue: Run[], run: Run): Run[] {
  if (queue.some((q) => q.clientId === run.clientId)) return queue;
  return [...queue, run].slice(-QUEUE_MAX);
}

/** Retire de la file un run envoyé (ou refusé pour de bon par le serveur). */
export const dequeue = (queue: Run[], clientId: string): Run[] => queue.filter((q) => q.clientId !== clientId);

// ── Historique d'une grille (git reflog) ───────────────────────────────────────────────

export interface Attempt {
  attempt: number;
  score: number;
  durationMs: number;
  mysteryMs: number | null;
  isDuel: boolean;
  /** Envoi encore en attente de réseau. */
  pending?: boolean;
}
export type Tag = "classé" | "record" | "duel";

/**
 * Les essais du serveur, puis ceux encore en file : le serveur numérote dans l'ordre d'arrivée, donc les
 * runs en attente prennent les numéros suivants (1 si le joueur n'a encore rien envoyé sur cette grille).
 */
export function withPending(server: Attempt[], queued: Run[], gridId: string): Attempt[] {
  let next = server.reduce((m, a) => Math.max(m, a.attempt), 0);
  const waiting = queued.filter((q) => q.gridId === gridId).map((q): Attempt => ({ attempt: ++next, score: q.score, durationMs: q.durationMs, mysteryMs: q.mysteryMs, isDuel: false, pending: true }));
  return [...server, ...waiting];
}

/** Du plus récent au plus ancien, avec les étiquettes : « classé » (essai 1), « record » (meilleur score, le premier atteint), « duel ». */
export function reflog(attempts: Attempt[]): { index: number; attempt: Attempt; tags: Tag[] }[] {
  const sorted = [...attempts].sort((a, b) => b.attempt - a.attempt);
  const best = attempts.reduce<Attempt | null>((b, a) => (!b || a.score > b.score || (a.score === b.score && a.attempt < b.attempt) ? a : b), null);
  return sorted.map((a, index) => {
    const tags: Tag[] = [];
    if (a.attempt === 1) tags.push("classé");
    if (best && a.attempt === best.attempt) tags.push("record");
    if (a.isDuel) tags.push("duel");
    return { index, attempt: a, tags };
  });
}

// ── Classement ─────────────────────────────────────────────────────────────────────────

export type Metric = "score" | "time" | "mystery";
export const METRICS: { id: Metric; label: string }[] = [
  { id: "score", label: "Score" },
  { id: "time", label: "Temps" },
  { id: "mystery", label: "Merge final" },
];

/** Réponse de submit_run pour un premier essai classé. */
export interface SubmitReply {
  attempt: number;
  ranked: boolean;
  rank?: number;
  total?: number;
  beaten?: number;
  nearest?: string | null;
}

/** « rebase +3 ↑ tu doubles null_ptr » quand un premier essai double des joueurs ; null sinon. */
export function rebaseMessage(r: SubmitReply): string | null {
  if (!r.ranked || !r.beaten || r.beaten < 1) return null;
  const who = r.nearest ? r.nearest.replace(/#\d{4}$/, "") : null;
  return who ? `rebase +${r.beaten} ↑ tu doubles ${who}` : `rebase +${r.beaten} ↑`;
}

/** 2480 → « 2 480 » (espace insécable fine, comme les autres nombres du jeu). */
export const fmtNumber = (n: number) => String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, "\u202f");

/** 65_000 ms → « 1:05 » ; 3 725 000 ms → « 1:02:05 ». */
export function fmtTime(ms: number): string {
  const s = Math.max(0, Math.round(ms / 1000));
  const h = Math.floor(s / 3600), m = Math.floor((s % 3600) / 60), sec = s % 60;
  const two = (n: number) => String(n).padStart(2, "0");
  return h ? `${h}:${two(m)}:${two(sec)}` : `${m}:${two(sec)}`;
}

/** La valeur d'une ligne selon la métrique choisie. */
export const fmtMetric = (metric: Metric, v: number) => (metric === "score" ? fmtNumber(v) : fmtTime(v));

// ── #348 Classements Branche et Général ───────────────────────────────────────────────

export type Scope = "grid" | "branch" | "overall" | "duels";
export const SCOPES: { id: Scope; label: string }[] = [
  { id: "grid", label: "Grille" },
  { id: "branch", label: "Branche" },
  { id: "overall", label: "Général" },
  { id: "duels", label: "Duels" },
];

/** Ligne de sous-titre d'un classement : périmètre, nombre de grilles, de joueur·se·s. Les temps sont classés par grilles jouées d'abord. */
export function scopeSub(scope: Scope, p: { where: string; branch: string; grids: number; players: number; metric: Metric }): string {
  const players = `${fmtNumber(p.players)} joueur·se${p.players > 1 ? "·s" : ""}`;
  if (scope === "grid") return `${p.where} · ${players} · premier essai`;
  if (scope === "duels") return `Duels · victoires, puis écart cumulé (score A − score B) · ${players}`;
  const head = scope === "branch" ? `Branche ${p.branch} · ${p.grids} grille${p.grids > 1 ? "s" : ""}` : "Toutes les branches";
  const tail = p.metric === "score" ? "somme des premiers essais" : "plus de grilles jouées d'abord, puis temps cumulé";
  return `${head} · ${players} · ${tail}`;
}
