// #272 Badges de branche : Contributeur·rice (un niveau mergé), Reviewer (deux niveaux), Owner (toute la branche).
// Logique pure (sans DOM ni stockage), testée par scripts/lib/badges.test.mjs.

export interface Tier {
  key: "contrib" | "reviewer" | "owner";
  name: string;
  /** Libellé court du sticker. */
  short: string;
}

export const TIERS: Tier[] = [
  { key: "contrib", name: "Contributeur·rice", short: "Contrib." },
  { key: "reviewer", name: "Reviewer", short: "Reviewer" },
  { key: "owner", name: "Owner", short: "Owner" },
];

/** Niveaux à finir pour chaque badge : 1, 2, puis tous (« toute la branche »). */
export const levelsNeeded = (tier: number, levels: number) => (tier >= TIERS.length - 1 ? levels : Math.min(tier + 1, levels));

/** Un niveau est mergé quand toutes ses grilles sont finies. `remaining[i]` : grilles restantes du niveau i. */
export const levelsMerged = (remaining: readonly number[]) => remaining.filter((r) => r === 0).length;

/** Les badges gagnés : indices des paliers (0 Contributeur·rice, 1 Reviewer, 2 Owner). */
export function earnedTiers(remaining: readonly number[]): number[] {
  const levels = remaining.length;
  if (!levels) return [];
  const merged = levelsMerged(remaining);
  return TIERS.map((_, i) => i).filter((i) => merged >= levelsNeeded(i, levels));
}

/** Le prochain badge à gagner et les grilles qui manquent (les niveaux les plus avancés d'abord), ou null s'ils sont tous gagnés. */
export function nextBadge(remaining: readonly number[]): { tier: number; left: number } | null {
  const levels = remaining.length;
  if (!levels) return null;
  const got = earnedTiers(remaining).length;
  if (got >= TIERS.length) return null;
  const sorted = [...remaining].sort((a, b) => a - b);
  const left = sorted.slice(0, levelsNeeded(got, levels)).reduce((n, r) => n + r, 0);
  return { tier: got, left };
}

/** Clés « theme:tier » des badges gagnés, pour repérer les nouveaux. */
export const badgeKey = (theme: string, tier: number) => `${theme}:${TIERS[tier].key}`;
