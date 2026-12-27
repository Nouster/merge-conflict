// #176 Historique par mot, enregistré sans rien afficher : comment chaque mot a été trouvé sur cet appareil.
// Logique pure (sans DOM ni stockage), testée par scripts/lib/wordhistory.test.mjs.

/** Du meilleur au moins bon : trouvé seul, trouvé avec un jeton (lettre révélée, linter), mot révélé. */
export type How = "solo" | "token" | "revealed";

export interface WordEntry {
  /** Date de la dernière rencontre (ISO), null pour un mot repris d'avant l'historique. */
  last: string | null;
  /** #661 Date de découverte (ISO), posée une seule fois ; absente pour un mot repris d'avant, on se sert alors de `last`. */
  first?: string;
  /** Meilleur résultat jusqu'ici, null quand il est inconnu (mot repris d'avant l'historique). */
  how: How | null;
  /** Nombre de rencontres (mot validé ou révélé). */
  seen: number;
  /** Nombre d'erreurs sur ce mot (commit faux, conflit au merge). */
  errors: number;
}

export type WordHistory = Record<string, WordEntry>;

const RANK: Record<How, number> = { solo: 3, token: 2, revealed: 1 };

/** Clé d'un mot : `theme:MOT`, par exemple `poo:SINGLETON`. */
export const wordKey = (theme: string, answer: string) => `${theme}:${answer}`;

/** Le meilleur des deux résultats (un résultat inconnu cède toujours la place). */
export const bestHow = (a: How | null, b: How | null): How | null => (!a ? b : !b ? a : RANK[b] > RANK[a] ? b : a);

/** Ajoute une rencontre. Renvoie un nouvel historique, sans toucher à l'ancien. */
export function record(hist: WordHistory, theme: string, answer: string, how: How, errors: number, now: number): WordHistory {
  const k = wordKey(theme, answer);
  const prev = hist[k];
  // Un mot d'avant la date de découverte garde sa dernière rencontre connue ; un mot repris sans date n'en reçoit pas
  const first = prev ? (prev.first ?? prev.last) : new Date(now).toISOString();
  return {
    ...hist,
    [k]: {
      last: new Date(now).toISOString(),
      ...(first ? { first } : {}),
      how: bestHow(prev?.how ?? null, how),
      seen: (prev?.seen ?? 0) + 1,
      errors: (prev?.errors ?? 0) + Math.max(0, errors),
    },
  };
}

/** Reprise : chaque mot déjà débloqué reçoit une entrée au résultat inconnu, sans écraser une entrée existante. */
export function migrate(hist: WordHistory, unlocked: Record<string, string[]>): WordHistory {
  const out = { ...hist };
  for (const [theme, words] of Object.entries(unlocked))
    for (const answer of words) {
      const k = wordKey(theme, answer);
      out[k] ??= { last: null, how: null, seen: 0, errors: 0 };
    }
  return out;
}

/** #661 Les clés des mots, de la découverte la plus récente à la plus ancienne. */
export function newestFirst(hist: WordHistory): string[] {
  const at = (k: string) => hist[k].first ?? hist[k].last ?? "";
  return Object.keys(hist).sort((a, b) => at(b).localeCompare(at(a)));
}
