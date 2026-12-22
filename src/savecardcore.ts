// #405 Quand proposer la sauvegarde : logique pure, sans navigateur (testée par scripts/lib/savecard.test.mjs).

/** Carte de l'accueil : fois où le joueur a répondu « Plus tard », et son grade à ce moment-là. */
export interface CardMemory {
  later: number;
  grade: number;
}
export const emptyCard = (): CardMemory => ({ later: 0, grade: -1 });

/** La carte arrive à la 3e grille finie. */
export const CARD_FROM = 3;
/** Elle se montre 3 fois au plus : après trois « Plus tard », le bouton de la barre suffit. */
export const CARD_MAX = 3;

/** Le bouton de la barre, avec son point : tant que le joueur n'est pas connecté, même sans grille (retrouver une sauvegarde). */
export const showButton = (signedIn: boolean) => !signedIn;

/** La carte : 3 grilles finies, pas connecté ; après « Plus tard », elle attend le grade suivant. */
export const showCard = (grids: number, signedIn: boolean, grade: number, m: CardMemory) =>
  !signedIn && grids >= CARD_FROM && m.later < CARD_MAX && (m.later === 0 || grade > m.grade);

export const later = (m: CardMemory, grade: number): CardMemory => ({ later: m.later + 1, grade });

type Records = Record<string, { best: number; stars: number; plays: number }>;
const mark = (r: Records[string]) => `${r.best}/${r.stars}/${r.plays}`;

/** Ce qui est envoyé, retenu en court pour compter les grilles qui attendent. */
export const sentMarks = (grids: Records): Record<string, string> => Object.fromEntries(Object.entries(grids).map(([id, r]) => [id, mark(r)]));
export const pendingGrids = (grids: Records, sent: Record<string, string>) => Object.entries(grids).filter(([id, r]) => sent[id] !== mark(r)).length;

/** « 3 grilles » */
export const gridsText = (n: number) => `${n} grille${n > 1 ? "s" : ""}`;

/** Points du mini graph de la carte : 6 au plus, l'animation d'envoi tient dans les 3,6 s de la carte. */
export const cardDots = (grids: number) => Math.min(6, Math.max(1, grids));
