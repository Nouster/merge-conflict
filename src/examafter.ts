// #690 Examen débloqué : quand l'annoncer, et la grille qui attend le joueur après l'examen. Sans DOM (testé par node).

/** La grille proposée à la fin de la grille qui a ouvert l'examen. */
export interface AfterExam {
  branch: string;
  title: string;
  counter: string;
  href: string;
  /** Le Setup a été ouvert depuis l'univers gagné : la grille reste épinglée en bas. */
  setup?: boolean;
}

/** Une annonce par examen, rejouée après un refus (nouvelle tentative). */
export const announceKey = (grade: number, attempt: number) => `exam:${grade}.${attempt}`;

/** La clé à retenir si l'écran de fin doit annoncer l'examen, sinon null. Jamais pendant un duel : son résultat passe d'abord. */
export function announcement(o: { open: boolean; duel: boolean; grade: number; attempt: number; seen: readonly string[]; prefix?: string }): string | null {
  const key = `${o.prefix ?? ""}${announceKey(o.grade, o.attempt)}`;
  return o.open && !o.duel && !o.seen.includes(key) ? key : null;
}

let waiting: AfterExam | null = null;
export const keepAfter = (next: AfterExam) => void (waiting = { ...next });
export const afterExam = () => waiting;
export const forgetAfter = () => void (waiting = null);
/** La grille reste en attente sur l'examen, et sur le Setup (avec son solde) ouvert depuis l'univers gagné. */
export const keepsAfter = (hash: string) => hash === "#/examen" || hash === "#/setup" || hash === "#/stats";
/** « Poo, les bases 3/5 » */
export const afterName = (next: AfterExam) => `${next.title}${next.counter ? ` ${next.counter}` : ""}`;
