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

export type HomeHint = "premiere-grille" | "profil" | "onglet-notions";

/** La bulle de cette visite de l'accueil : une au plus. `grids` : grilles finies ; `seen` : bulles déjà montrées ; `init` : git init fini ou passé (#828). */
export function homeHint(grids: number, seen: string[], init: "done" | "skipped" | undefined): HomeHint | null {
  const due: HomeHint | null = !grids ? (init ? "premiere-grille" : null) : !seen.includes("profil") ? "profil" : grids >= 2 ? "onglet-notions" : null;
  return due && !seen.includes(due) ? due : null;
}
