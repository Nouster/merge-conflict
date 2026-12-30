// #221 Musique par branche : une piste électro par branche, qui monte avec le combo (testé par node --test).

/** Les pistes : l'accueil (git graph) et une par branche. */
export const TRACKS = ["home", "git", "sql", "poo", "patterns", "tests", "devops", "web", "securite", "iac", "spring", "data"] as const;
export type TrackId = (typeof TRACKS)[number];

/** Tempo (bpm) de chaque piste : le premier est le tempo normal, les suivants les pointes de chaque palier de combo. L'accueil n'a pas de paliers. */
export const TEMPO: Record<TrackId, readonly number[]> = {
  home: [62, 62, 62, 62, 62],
  git: [72, 84, 98, 112, 128],
  sql: [84, 92, 102, 112, 124],
  poo: [70, 78, 88, 98, 110],
  patterns: [76, 84, 94, 104, 116],
  tests: [88, 98, 110, 120, 132],
  devops: [84, 92, 100, 110, 122],
  web: [86, 96, 106, 116, 124],
  securite: [84, 94, 104, 114, 124],
  iac: [80, 90, 100, 110, 122],
  spring: [96, 104, 112, 120, 130],
  // ML/Data : musique pas encore choisie, piste et tempos de git en attendant
  data: [72, 84, 98, 112, 128],
};

/**
 * #247 Sting d'ouverture, au tap sur « Jouer → » : trois clochettes de l'accueil (do5, mi5, la5, en notes MIDI)
 * à 0, 0,15 et 0,3 s, puis la piste de l'accueil part sur son premier temps à 0,45 s, au moment du merge.
 */
export const STING = { bells: [[72, 0], [76, 0.15], [81, 0.3]] as const, trackAt: 0.45 };

/** Nombre de paliers de combo (×1 → ×3). */
export const TIERS = 5;

/** Durée du fondu enchaîné entre deux pistes (s). */
export const CROSSFADE = 1.2;

export const isTrack = (id: string): id is TrackId => (TRACKS as readonly string[]).includes(id);

/** La piste d'une branche. Une branche sans piste à elle (pas encore composée) joue celle de git. */
export const trackFor = (theme: string): TrackId => (isTrack(theme) && theme !== "home" ? theme : "git");

const clampTier = (level: number) => Math.max(0, Math.min(TIERS - 1, Math.round(level)));

/** Durée de la montée de tempo quand le combo passe un palier (s). */
export const BURST = 3.5;

/** Tempo d'un palier de combo (celui de la montée ; le palier 0 est le tempo normal). */
export const tempoOf = (track: TrackId, level: number) => TEMPO[track][clampTier(level)];

/** Tempo visé à l'instant `now` : celui du palier pendant la montée, puis retour au tempo normal. */
export const targetTempo = (track: TrackId, level: number, now: number, burstUntil: number) => tempoOf(track, now < burstUntil ? level : 0);

/** Le tempo glisse vers sa cible à chaque double-croche : vite en montant (4 bpm), en douceur en redescendant (1,5 bpm). */
export const glide = (bpm: number, target: number) => (target > bpm ? Math.min(target, bpm + 4) : Math.max(target, bpm - 1.5));

/** Filtre passe-bas de la piste : il s'ouvre avec le palier ; l'accueil reste feutré. */
export const toneOf = (track: TrackId, level: number) => (track === "home" ? 1600 : 2200 + clampTier(level) * 1500);

/** Volume de la piste : l'accueil est la plus calme. */
export const gainOf = (track: TrackId) => (track === "home" ? 0.3 : 0.36);

/**
 * Première ouverture d'une branche : sa piste est découverte (une seule fois).
 * Renvoie la liste à enregistrer et la piste découverte, ou null si elle l'était déjà.
 */
export function discover(known: readonly string[], theme: string): { known: string[]; found: TrackId | null } {
  const track = isTrack(theme) && theme !== "home" ? theme : null;
  if (!track || known.includes(track)) return { known: [...known], found: null };
  return { known: [...known, track], found: track };
}

/** Lit la liste enregistrée des pistes découvertes (valeurs inconnues ignorées). */
export function parseKnown(raw: unknown): string[] {
  return Array.isArray(raw) ? [...new Set(raw.filter((x): x is string => typeof x === "string" && isTrack(x)))] : [];
}

/**
 * #482 Page Notions : la piste de l'accueil continue et suit le moment (filtre en Hz, volume, graves en dB,
 * réverbération). `home` est neutre : l'accueil sonne comme avant.
 */
export const MOODS = {
  home: { cut: 1600, vol: 1, low: 0, air: 0 },
  page: { cut: 900, vol: 0.5, low: -9, air: 0.55 },
  read: { cut: 650, vol: 0.36, low: -12, air: 0.55 },
  quiz: { cut: 1200, vol: 0.6, low: -6, air: 0.4 },
  hold: { cut: 600, vol: 0.35, low: -12, air: 0.55 },
  open: { cut: 2600, vol: 0.9, low: 0, air: 0.4 },
  duck: { cut: 900, vol: 0.3, low: -9, air: 0.4 },
} as const;
export type Mood = keyof typeof MOODS;

/** #482 Mauvaise réponse : le filtre plonge à cette fréquence pendant `sec` secondes. */
export const DIP = { cut: 600, sec: 0.7 };

/** #482 Sons propres à la page Notions : [note MIDI, départ (s), volume]. */
export const NOTIONS_BELLS = {
  /** Changement de niveau : une note (do, mi ou sol). */
  tab: (level: number) => [[[72, 76, 79][level] ?? 72, 0, 0.034]],
  branch: () => [[76, 0, 0.034], [79, 0.08, 0.034]],
  /** Le motif de « Jouer → » (STING), en plus discret. */
  launch: () => STING.bells.map(([m, dt], k) => [m, dt, k < 2 ? 0.045 : 0.05]),
  /** +1 ◆ : les clochettes du merge final, moitié moins fort. */
  gem: () => [79, 84, 88, 91].map((m, k) => [m, k * 0.07, 0.08]),
};
