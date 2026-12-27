// #300 « Depuis ta dernière visite » : valeurs déjà vues (stats, jauge de grade).
// Logique pure, sans DOM, testée dans scripts/lib/seen.test.mjs.

export type Seen = Record<string, number>;

/**
 * Pour chaque valeur, d'où partir et où arriver. Première visite (rien de vu) : pas d'animation (from = to).
 * Une valeur qui a baissé (git reset --hard) ne défile pas à l'envers : elle s'affiche directement.
 */
export function rollFrom(prev: Seen | null, now: Seen): Record<string, { from: number; to: number }> {
  const out: Record<string, { from: number; to: number }> = {};
  for (const [k, to] of Object.entries(now)) {
    const p = prev?.[k];
    out[k] = { from: typeof p === "number" && p < to ? p : to, to };
  }
  return out;
}

/** Valeur intermédiaire d'un compteur qui défile (t de 0 à 1, départ rapide puis freinage). */
export function rollAt(from: number, to: number, t: number): number {
  const k = Math.max(0, Math.min(1, t));
  return Math.round(from + (to - from) * (1 - (1 - k) ** 3));
}
