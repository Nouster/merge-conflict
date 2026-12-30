// #272 Carrière : 13 grades sur des paliers de notions uniques (ils suivent la taille du catalogue), version semver qui avance à chaque notion.
// Logique pure (sans DOM ni stockage), testée par scripts/lib/career.test.mjs.

export interface GradeDef {
  name: string;
  /** #659 Notions uniques à débloquer, pour un catalogue de `SCALED_FOR` notions. */
  at: number;
  color: string;
}

export const GRADE_DEFS: GradeDef[] = [
  { name: "Stagiaire", at: 5, color: "#8b949e" },
  { name: "Alternant·e", at: 50, color: "#7ee787" },
  { name: "Junior", at: 120, color: "#3fb950" },
  { name: "Développeur·se", at: 210, color: "#58a6ff" },
  { name: "Confirmé·e", at: 330, color: "#a371f7" },
  { name: "Senior", at: 500, color: "#f0883e" },
  { name: "Expert·e", at: 730, color: "#ff7b72" },
  { name: "Tech lead", at: 1010, color: "#f778ba" },
  { name: "Référent·e technique", at: 1350, color: "#d2a8ff" },
  { name: "Architecte", at: 1740, color: "#f0b429" },
  { name: "Mentor", at: 2180, color: "#56d4dd" },
  { name: "CTO", at: 2660, color: "#e3b341" },
  { name: "Core maintainer", at: 3140, color: "#ffffff" },
];

/** Indice du dernier grade (Core maintainer). */
export const LAST = GRADE_DEFS.length - 1;

/** #659 Taille du catalogue pour laquelle `at` a été réglé. */
export const SCALED_FOR = 3628;

/**
 * Les seuils réels pour `total` notions dans les branches ouvertes : ils grandissent avec le catalogue (#633), arrondis à 10,
 * sans jamais passer sous `at`. Stagiaire reste fixe : il vient du tutoriel git init et de ses 6 notions.
 */
export function thresholds(total: number): number[] {
  return GRADE_DEFS.map((g, i) => (i === 0 ? g.at : Math.max(g.at, Math.round(((g.at / SCALED_FOR) * total) / 10) * 10)));
}

export interface Counts {
  /** Notions débloquées (uniques), avec ou sans aide (#659). */
  found: number;
  /** Notions de toutes les branches ouvertes. */
  total: number;
}

/** Indice du grade atteint, -1 sous Stagiaire. */
export function gradeIndex(c: Counts): number {
  const th = thresholds(c.total);
  let index = -1;
  th.forEach((t, i) => {
    if (c.total > 0 && c.found >= t) index = i;
  });
  return index;
}

export interface Version {
  major: number;
  minor: number;
  patch: number;
}

/**
 * MAJEUR = rang du grade (Stagiaire 1 … Core maintainer 13), MINEUR = dizaines de notions depuis ce grade, PATCH = unités.
 * Sous Stagiaire : v0.0.n. `index` peut dépasser ce que les notions donnent (grade conservé) : l'écart reste à 0.
 */
export function version(index: number, c: Counts): Version {
  if (index < 0) return { major: 0, minor: 0, patch: c.found };
  const since = Math.max(0, c.found - thresholds(c.total)[index]);
  return { major: index + 1, minor: Math.floor(since / 10), patch: since % 10 };
}

export const versionText = (v: Version) => `v${v.major}.${v.minor}.${v.patch}`;

/** Anciens grades (0 Stagiaire … 6 Architecte) → grade de même nom dans l'échelle à 13 : personne ne redescend. */
const LEGACY_TO_NEW = [0, 2, 3, 4, 5, 7, 9];
export const legacyGrade = (oldIndex: number) => (oldIndex < 0 ? -1 : LEGACY_TO_NEW[Math.min(oldIndex, LEGACY_TO_NEW.length - 1)]);

/**
 * #586 Position de la ligne de carrière : le grade atteint, plus la part du chemin vers le suivant.
 * Sous Stagiaire (index -1), la part se compte depuis la ligne « Sans grade » (position 0).
 */
export function linePosition(index: number, next: { done: number; total: number } | null): number {
  const part = next && next.total > 0 ? Math.max(0, Math.min(1, next.done / next.total)) : 0;
  return Math.max(0, index) + (index >= LAST ? 0 : part);
}
