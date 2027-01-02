// #818 Le rythme des bulles d'aide, sans DOM (testé par node --test).

export const MAX_PER_GRID = 2;
/** Mots trouvés entre deux bulles d'une même grille. */
export const WORD_GAP = 3;

/** Les bulles déjà montrées sur la grille en cours, et le nombre de mots trouvés à la dernière. */
export interface Pace {
  shown: number;
  last: number;
}

/** « réponses en anglais » compte comme une bulle, montrée avant le premier mot. */
export const startPace = (langHint: boolean): Pace => ({ shown: langHint ? 1 : 0, last: 0 });

export const canShow = (p: Pace, found: number) => p.shown < MAX_PER_GRID && (p.shown === 0 || found - p.last >= WORD_GAP);

export const spend = (p: Pace, found: number): Pace => ({ shown: p.shown + 1, last: found });

export type HomeHint = "barre" | "barre-avance" | "premiere-grille" | "profil" | "onglet-notions";

/** La bulle de cette visite de l'accueil : une au plus, sauf à la toute première (la barre de progression, puis la première grille). `left` : notions qui manquent avant l'examen, 0 s'il n'y en a pas à annoncer. `grids` : grilles finies ; `seen` : bulles déjà montrées ; `init` : git init fini ou passé (#828). */
export function homeHint(grids: number, seen: string[], init: "done" | "skipped" | undefined, left = 0): HomeHint | null {
  const order: [HomeHint, boolean][] = grids
    ? [["barre-avance", left > 0], ["profil", grids >= 2], ["onglet-notions", grids >= 3]]
    : [["barre", Boolean(init) && !seen.includes("premiere-grille")], ["premiere-grille", Boolean(init)]];
  return order.find(([id, due]) => due && !seen.includes(id))?.[0] ?? null;
}
