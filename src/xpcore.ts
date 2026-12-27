// #661 Écran d'XP : les calculs (sans DOM), testés par scripts/lib/xp.test.mjs.

/** Jusqu'à 12 mots sur la ligne ; au-delà, 11 puis un commit empilé « +N autres ». */
export const MAX_COMMITS = 12;
/** Mots montrés sur la carte repliée avant « +N ». */
export const CARD_WORDS = 4;

export function commitLabels(words: string[], n: number): string[] {
  const shown = words.slice(0, n);
  if (words.length <= MAX_COMMITS || n < MAX_COMMITS) return shown;
  return [...shown.slice(0, MAX_COMMITS - 1), `+${n - MAX_COMMITS + 1} autres notions`];
}

export const cardChips = (words: string[]): string[] =>
  words.length > CARD_WORDS ? [...words.slice(0, CARD_WORDS), `+${words.length - CARD_WORDS} notions`] : words;

/** Instant (ms) où part le mot j (à partir de 1) : plus vite après le 12e. */
export const wordDelay = (j: number) => Math.min(j, MAX_COMMITS) * 90 + Math.max(0, j - MAX_COMMITS) * 35;

/** Part du chemin (0 à 1) entre le seuil du grade tenu et celui du suivant. */
export const between = (value: number, from: number, to: number) => (to > from ? Math.max(0, Math.min(1, (value - from) / (to - from))) : 1);

/** À partir de ce grade visé (Mentor), on dit « encore N » : « x / objectif » découragerait. */
export const LAST_GRADES = 10;

export function goalText(value: number, goal: number, next: number): string {
  const fr = (n: number) => n.toLocaleString("fr-FR");
  // Chaque compteur dit son unité
  return next >= LAST_GRADES && value < goal ? `encore ${fr(goal - value)} notions` : `${fr(Math.min(value, goal))} / ${fr(goal)} notions`;
}

/** Les notions absentes au début de la grille. Par contenu : la synchronisation du compte retrie la liste. */
export function newSince(now: string[], had: string[]): string[] {
  const known = new Set(had);
  return now.filter((w) => !known.has(w));
}
