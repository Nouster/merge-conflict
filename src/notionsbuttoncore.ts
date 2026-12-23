/** #435 Bouton Notions de l'accueil : calculs de l'anneau (un tour toutes les 10 notions). */
export const RING_STEP = 10;

/** Part de l'anneau remplie, de 0 à 1 ; un palier atteint reste plein. */
export const ringFill = (count: number) => (count <= 0 ? 0 : (count % RING_STEP || RING_STEP) / RING_STEP);

/** Notions gagnées depuis la dernière visite de l'accueil (0 à la première visite ou après un reset). */
export const gained = (before: number | null, now: number) => (before === null ? 0 : Math.max(0, now - before));

/** Étapes de l'anneau de `before` à `now` : s'il passe un palier, il se remplit avant de repartir. */
export function ringSteps(before: number, now: number): number[] {
  const from = ringFill(before);
  const to = ringFill(now);
  const crossed = from < 1 && Math.floor((now - 1) / RING_STEP) > Math.floor(Math.max(0, before - 1) / RING_STEP);
  const restart = from === 1 && now > before;
  if (restart) return [0, to];
  return crossed ? [from, 1, 0, to] : [from, to];
}
