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
  ownerDurationMs: number;
  guestDurationMs: number;
  ownerMysteryMs: number | null;
  guestMysteryMs: number | null;
}

export function parseDuelResult(raw: unknown): DuelResult | null {
  if (typeof raw !== "object" || raw === null) return null;
  const r = raw as Record<string, unknown>;
  const n = (v: unknown): v is number => typeof v === "number" && Number.isFinite(v);
  if (r.status !== "ok" || !n(r.diff) || typeof r.owner !== "string" || !n(r.owner_score) || !n(r.guest_score)) return null;
  return {
    diff: r.diff,
    winner: r.winner === "owner" || r.winner === "guest" ? r.winner : null,
    owner: r.owner,
    ownerScore: r.owner_score,
    guestScore: r.guest_score,
    ownerDurationMs: n(r.owner_duration_ms) ? r.owner_duration_ms : 0,
    guestDurationMs: n(r.guest_duration_ms) ? r.guest_duration_ms : 0,
    ownerMysteryMs: n(r.owner_mystery_ms) ? r.owner_mystery_ms : null,
    guestMysteryMs: n(r.guest_mystery_ms) ? r.guest_mystery_ms : null,
  };
}

// ── #350 Écran de fin : diff, verdict, bilans ──────────────────────────────────────────

/** +420, −170, 0 (vrai signe moins) : la couleur ne porte jamais seule le sens. */
export const fmtSigned = (n: number) => (n > 0 ? `+${spaced(n)}` : n < 0 ? `\u2212${spaced(-n)}` : "0");
const spaced = (n: number) => String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, "\u202f");
const clock = (ms: number) => `${Math.floor(Math.round(ms / 1000) / 60)}:${String(Math.round(ms / 1000) % 60).padStart(2, "0")}`;

export interface DiffLine {
  label: string;
  /** Valeur de l'ami·e (A) et la tienne (B), déjà formatées. */
  a: string;
  b: string;
  /** « + » vert si tu fais mieux, « − » rouge si moins bien, « = » si pareil ou si une valeur manque. */
  sign: "+" | "\u2212" | "=";
}

/** Les trois lignes du diff : score (plus haut = mieux), temps et merge final (plus bas = mieux). */
export function diffLines(r: DuelResult): DiffLine[] {
  const line = (label: string, a: number | null, b: number | null, fmt: (n: number) => string, higherIsBetter: boolean): DiffLine => {
    const text = (v: number | null) => (v === null ? "\u2014" : fmt(v));
    if (a === null || b === null || a === b) return { label, a: text(a), b: text(b), sign: "=" };
    return { label, a: text(a), b: text(b), sign: (b > a) === higherIsBetter ? "+" : "\u2212" };
  };
  return [
    line("Score", r.ownerScore, r.guestScore, spaced, true),
    line("Temps", r.ownerDurationMs, r.guestDurationMs, clock, false),
    line("Merge final", r.ownerMysteryMs, r.guestMysteryMs, clock, false),
  ];
}

/** Écart du point de vue du joueur : ton score − celui de l'ami·e (diff est A − B, vu du lien). */
export const myGap = (r: DuelResult) => r.guestScore - r.ownerScore;

export interface Verdict {
  /** true : victoire, false : défaite, null : égalité parfaite. */
  win: boolean | null;
  text: string;
}

/** Gagne le score le plus haut ; à égalité, le temps le plus court. */
export function verdict(r: DuelResult): Verdict {
  if (r.winner === "guest") return { win: true, text: r.guestScore === r.ownerScore ? "Approved · victoire au temps" : "Approved · victoire au score" };
  if (r.winner === "owner") return { win: false, text: r.guestScore === r.ownerScore ? "Changes requested · défaite au temps" : "Changes requested · défaite" };
  return { win: null, text: "Égalité parfaite" };
}

export interface DuelSummary {
  wins: number;
  losses: number;
  gap: number;
  /** Face-à-face avec l'adversaire du duel demandé. */
  vs: { pseudo: string; wins: number; losses: number; gap: number } | null;
}

export function parseSummary(raw: unknown): DuelSummary | null {
  if (typeof raw !== "object" || raw === null) return null;
  const r = raw as Record<string, unknown>;
  const n = (v: unknown): v is number => typeof v === "number" && Number.isFinite(v);
  if (!n(r.wins) || !n(r.losses) || !n(r.gap)) return null;
  const v = r.vs as Record<string, unknown> | null;
  const vs = v && typeof v.pseudo === "string" && n(v.wins) && n(v.losses) && n(v.gap) ? { pseudo: v.pseudo, wins: v.wins, losses: v.losses, gap: v.gap } : null;
  return { wins: r.wins, losses: r.losses, gap: r.gap, vs };
}

/** « 3 V – 1 D · écart +420 » */
export const headToHead = (v: { wins: number; losses: number; gap: number }) => `${v.wins} V \u2013 ${v.losses} D \u00b7 \u00e9cart ${fmtSigned(v.gap)}`;

/** « 9 V · +1 840 » : la valeur d'une ligne du classement des duels. */
export const duelValue = (wins: number, gap: number) => `${wins} V \u00b7 ${fmtSigned(gap)}`;

/** Une phrase à partager à la fin d'un duel. */
export function shareText(r: DuelResult): string {
  const who = shortName(r.owner);
  const v = verdict(r);
  const outcome = v.win === true ? `J'ai battu ${who}` : v.win === false ? `${who} m'a battu·e` : `Égalité avec ${who}`;
  return `${outcome} en duel sur Merge Conflict : ${spaced(r.guestScore)} contre ${spaced(r.ownerScore)} (écart ${fmtSigned(myGap(r))}).`;
}
