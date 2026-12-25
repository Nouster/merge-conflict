// #272 Carrière : 13 grades sur des paliers fixes de notions uniques, version semver qui avance à chaque notion.
// Logique pure (sans DOM ni stockage), testée par scripts/lib/career.test.mjs.

export interface GradeDef {
  name: string;
  /** Notions uniques à atteindre (pour le dernier grade : « toutes », voir `thresholds`). */
  at: number;
  color: string;
}

export const GRADE_DEFS: GradeDef[] = [
  { name: "Stagiaire", at: 5, color: "#8b949e" },
  { name: "Alternant·e", at: 25, color: "#7ee787" },
  { name: "Junior", at: 60, color: "#3fb950" },
  { name: "Développeur·se", at: 110, color: "#58a6ff" },
  { name: "Confirmé·e", at: 180, color: "#a371f7" },
  { name: "Senior", at: 270, color: "#f0883e" },
  { name: "Expert·e", at: 380, color: "#ff7b72" },
  { name: "Tech lead", at: 510, color: "#f778ba" },
  { name: "Référent·e technique", at: 660, color: "#d2a8ff" },
  { name: "Architecte", at: 840, color: "#f0b429" },
  { name: "Mentor", at: 1050, color: "#56d4dd" },
  { name: "CTO", at: 1250, color: "#e3b341" },
  { name: "Core maintainer", at: Infinity, color: "#ffffff" },
];

/** Jusqu'à Junior (indice 2), les notions découvertes comptent ; à partir de Développeur·se, seulement les maîtrisées. */
export const FIRST_MASTERED_GRADE = 3;

/** Indice du dernier grade (Core maintainer). */
export const LAST = GRADE_DEFS.length - 1;

/** Les seuils réels : le dernier grade est « toutes les notions » (jamais sous CTO + 1). */
export function thresholds(total: number): number[] {
  return GRADE_DEFS.map((g, i) => (i === LAST ? Math.max(total, GRADE_DEFS[LAST - 1].at + 1) : g.at));
}

export interface Counts {
  /** Notions débloquées (uniques). */
  found: number;
  /** Notions trouvées sans aide (uniques). */
  mastered: number;
  /** Notions de toutes les branches ouvertes. */
  total: number;
}

/** Ce qui compte pour atteindre le grade d'indice `i`. */
export const countFor = (i: number, c: Counts) => (i < FIRST_MASTERED_GRADE ? c.found : c.mastered);

/** Indice du grade atteint, -1 sous Stagiaire. */
export function gradeIndex(c: Counts): number {
  const th = thresholds(c.total);
  let index = -1;
  th.forEach((t, i) => {
    if (c.total > 0 && countFor(i, c) >= t) index = i;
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
  const since = Math.max(0, countFor(index, c) - thresholds(c.total)[index]);
  return { major: index + 1, minor: Math.floor(since / 10), patch: since % 10 };
}

export const versionText = (v: Version) => `v${v.major}.${v.minor}.${v.patch}`;

/** Anciens grades (0 Stagiaire … 6 Architecte) → grade de même nom dans l'échelle à 13 : personne ne redescend. */
const LEGACY_TO_NEW = [0, 2, 3, 4, 5, 7, 9];
export const legacyGrade = (oldIndex: number) => (oldIndex < 0 ? -1 : LEGACY_TO_NEW[Math.min(oldIndex, LEGACY_TO_NEW.length - 1)]);

/** Un mot compte comme maîtrisé s'il a été trouvé seul, ou si on ne sait pas (mot d'avant l'historique). */
export const isMastered = (how: "solo" | "token" | "revealed" | null | undefined) => how === undefined || how === null || how === "solo";

/**
 * #586 Position de la ligne de carrière : le grade atteint, plus la part du chemin vers le suivant.
 * Sous Stagiaire (index -1), la part se compte depuis la ligne « Sans grade » (position 0).
 */
export function linePosition(index: number, next: { done: number; total: number } | null): number {
  const part = next && next.total > 0 ? Math.max(0, Math.min(1, next.done / next.total)) : 0;
  return Math.max(0, index) + (index >= LAST ? 0 : part);
}
