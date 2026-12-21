// #349 Duels par lien : la logique pure (sans navigateur, testée par node --test) :
// lien et code, run figé de l'ami·e (le fantôme), messages quand le lien ne marche pas.
/** Un code de duel : 5 caractères A-Z et 0-9 (voir la table duels). */
const CODE = /^[A-Z0-9]{5}$/;
/** Le lien est `…/#/pr/<code>` : seulement le code, jamais de données. */
export const duelHash = (code: string) => `#/pr/${code}`;

/** Le code d'un hash `#/pr/K7Q2M` (casse libre), ou null. */
export function parseDuelHash(hash: string): string | null {
  const m = hash.match(/^#\/pr\/([A-Za-z0-9]{5})$/);
  return m && CODE.test(m[1].toUpperCase()) ? m[1].toUpperCase() : null;
}

/** Le lien à partager, d'après l'adresse du jeu (la partie après # est remplacée). */
export const duelLink = (href: string, code: string) => `${href.split("#")[0]}${duelHash(code)}`;

/** Le run figé de l'ami·e, tel qu'il est joué en fantôme. */
export interface Ghost {
  code: string;
  gridId: string;
  version: number;
  /** pseudo#tag */
  owner: string;
  score: number;
  durationMs: number;
  mysteryMs: number | null;
  /** Heure de chaque mot trouvé (ms depuis le début), dans l'ordre. */
  wordTimesMs: number[];
}

export type DuelStatus = "unknown" | "expired" | "closed" | "own" | "offline" | "outdated";
export type DuelLookup = { status: "open"; ghost: Ghost } | { status: DuelStatus; owner?: string };

/** Lit la réponse de get_duel ; toute réponse abîmée donne « inconnu ». */
export function parseDuel(raw: unknown): DuelLookup {
  if (typeof raw !== "object" || raw === null) return { status: "unknown" };
  const r = raw as Record<string, unknown>;
  const owner = typeof r.owner === "string" ? r.owner : undefined;
  if (r.status === "expired" || r.status === "closed" || r.status === "own") return { status: r.status, owner };
  const n = (v: unknown): v is number => typeof v === "number" && Number.isFinite(v) && v >= 0;
  const times = Array.isArray(r.word_times_ms) ? r.word_times_ms : null;
  if (r.status !== "open" || typeof r.code !== "string" || typeof r.grid_id !== "string" || !n(r.version) || !owner || !n(r.score) || !n(r.duration_ms) || !times || !times.every(n)) {
    return { status: "unknown" };
  }
  return {
    status: "open",
    ghost: {
      code: r.code,
      gridId: r.grid_id,
      version: r.version,
      owner,
      score: r.score,
      durationMs: r.duration_ms,
      mysteryMs: n(r.mystery_ms) ? r.mystery_ms : null,
      wordTimesMs: [...(times as number[])].sort((a, b) => a - b),
    },
  };
}

/** Le pseudo sans son #tag. */
export const shortName = (handle: string) => handle.replace(/#\d{4}$/, "");

/** Le message affiché quand le lien n'ouvre pas de duel. */
export function duelMessage(status: DuelStatus, owner?: string): string {
  const who = owner ? shortName(owner) : "Ton ami·e";
  switch (status) {
    case "expired":
      return `Ce duel a expiré : un lien reste valable 7 jours. Demande à ${who} d'en créer un nouveau.`;
    case "closed":
      return "Ce duel a déjà été joué : un lien ne sert qu'une fois. Demande une revanche pour en obtenir un autre.";
    case "own":
      return "C'est ton propre lien : envoie-le à un·e ami·e, c'est lui ou elle qui doit le jouer.";
    case "offline":
      return "Impossible de joindre le serveur pour l'instant. Vérifie ta connexion et réessaie.";
    case "outdated":
      return "Cette grille a changé depuis la création du duel : il ne peut plus être joué. Demande à ton ami·e d'en créer un nouveau.";
    default:
      return "Ce lien ne correspond à aucun duel. Vérifie le code, ou demande un nouveau lien à ton ami·e.";
  }
}

// ── Course contre le fantôme ───────────────────────────────────────────────────────────

/** Mots trouvés par le fantôme à l'instant t (ms). */
export const ghostFound = (g: Ghost, t: number) => g.wordTimesMs.filter((w) => w <= t).length;

/** Le fantôme a-t-il trouvé le merge final à l'instant t ? */
export const ghostMysteryReached = (g: Ghost, t: number) => g.mysteryMs !== null && t >= g.mysteryMs;

/** Place du repère doré sur la piste du fantôme (0 à 1) : la part des mots déjà trouvés quand il a trouvé le merge final. */
export const ghostMark = (g: Ghost, total: number) => (g.mysteryMs === null || total < 1 ? null : Math.min(1, ghostFound(g, g.mysteryMs) / total));

/** « rebase_queen a trouvé le merge final (1:05) » */
export const mysteryLine = (g: Ghost, time: string) => `${shortName(g.owner)} a trouvé le merge final (${time})`;

/** Part d'une piste remplie (0 à 1), sans dépasser la ligne d'arrivée. */
export const laneFill = (found: number, total: number) => (total < 1 ? 0 : Math.max(0, Math.min(1, found / total)));

// ── Fin du duel ────────────────────────────────────────────────────────────────────────

/** Réponse de close_duel : A = le lien (ami·e), B = l'invité·e (toi). diff = score A − score B. */
export interface DuelResult {
  diff: number;
  winner: "owner" | "guest" | null;
  owner: string;
  ownerScore: number;
  guestScore: number;
}

export function parseDuelResult(raw: unknown): DuelResult | null {
  if (typeof raw !== "object" || raw === null) return null;
  const r = raw as Record<string, unknown>;
  if (r.status !== "ok" || typeof r.diff !== "number" || typeof r.owner !== "string" || typeof r.owner_score !== "number" || typeof r.guest_score !== "number") return null;
  return { diff: r.diff, winner: r.winner === "owner" || r.winner === "guest" ? r.winner : null, owner: r.owner, ownerScore: r.owner_score, guestScore: r.guest_score };
}
