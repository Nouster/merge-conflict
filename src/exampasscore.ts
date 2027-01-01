// Examen réussi : paliers de l'explosion et temps de la séquence. Sans DOM (testé par node).

/** Attente minimale entre le dernier mot et la séquence (la cascade finit d'abord). */
export const PASS_WAIT = 450;
/** Temps (ms) : appuis ignorés au début, charge, puis après l'explosion : départ de l'avatar, traversée ; après le grade : les boutons. */
export const DEAF = 300, CHARGE = 850, DASH_AT = 370, DASH = 430, NEXT_AT = 1500;
/** Protection des boutons qui naissent sous le doigt. */
export const ARM = 600;

/** L'explosion grandit avec l'examen : symboles, secousse, rang du son, arrêt sur image. */
export const examTier = (i: number) =>
  i <= 4 ? { bits: 20, k: 1, boom: 2, stop: 110 }
  : i <= 8 ? { bits: 28, k: 1.2, boom: 3, stop: 110 }
  : i <= 11 ? { bits: 36, k: 1.4, boom: 4, stop: 110 }
  : { bits: 60, k: 1.8, boom: 6, stop: 180 };

/** Un appui pendant la séquence (`phase` 0 : avant l'explosion). */
export const skipTo = (elapsed: number, phase: number): "boom" | "end" | null =>
  elapsed < DEAF ? null : phase === 0 ? "boom" : "end";

/** L'accord du grade monte d'un demi-ton tous les 2 grades. */
export const gradeStep = (i: number) => Math.floor(i / 2);
