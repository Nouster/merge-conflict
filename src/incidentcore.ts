// #204 Musique d'incident et gyrophares du Hotfix, sans navigateur (testés par node --test).
// Tout dépend du temps restant au chrono : tempo, filtre, disques, ping, alarme, cœur, lueur.

/** Tempo : 112 bpm, puis monte de 30 s à 10 s jusqu'à 140 bpm. */
export function incidentBpm(rem: number): number {
  if (rem > 30) return 112;
  if (rem > 10) return 112 + (30 - rem) * 1.4;
  return 140;
}

/** Passe-bas qui s'ouvre de 300 Hz (60 s et plus) à 4,8 kHz (0 s). */
export function incidentCutoff(rem: number): number {
  const r = Math.min(Math.max(rem, 0), 60);
  return Math.round(300 * Math.pow(2, 4 * (1 - r / 60)));
}

export type Phase = "calm" | "alarm" | "critical";

/** Au-dessus de 30 s, de 30 s à 10 s (alarme), sous 10 s (cœur). */
export function phaseOf(rem: number): Phase {
  return rem > 30 ? "calm" : rem > 10 ? "alarm" : "critical";
}

/** Ping de monitoring : toutes les 16, 8 puis 4 croches. */
export function pingEvery(rem: number): number {
  return rem > 40 ? 16 : rem > 25 ? 8 : 4;
}

/** Probabilité d'un clic de disque par croche : de plus en plus dense, muet sous 10 s. */
export function clickChance(rem: number): number {
  if (phaseOf(rem) === "critical") return 0;
  return 0.08 + 0.4 * (1 - Math.min(rem, 60) / 60);
}

export type Voice = "bass" | "octave" | "click" | "ping" | "alarm" | "heart";

/**
 * Ce qui joue sur une croche (8 croches par mesure de 4 temps, `s` compte les croches depuis le début).
 * `rand` est injecté pour les tests.
 */
export function incidentStep(s: number, rem: number, rand: () => number = Math.random): Voice[] {
  const k = s % 16, ph = phaseOf(rem), out: Voice[] = [];
  const crit = ph === "critical";
  // Basse en dents de scie sur chaque croche ; sous 10 s, seulement sur les temps forts (1 et 3)
  if (!crit || k % 8 === 0) out.push("bass");
  if (!crit && k % 4 === 2) out.push("octave");
  if (rand() < clickChance(rem)) out.push("click");
  if (s % pingEvery(rem) === 0) out.push("ping");
  // Alarme lointaine à deux tons, une mesure sur deux
  if (ph === "alarm" && k === 0 && Math.floor(s / 16) % 2 === 0) out.push("alarm");
  // Cœur sur chaque temps
  if (crit && s % 2 === 0) out.push("heart");
  return out;
}

/** Durée d'une croche en secondes. */
export const eighth = (rem: number) => 60 / incidentBpm(rem) / 2;

/**
 * Planifie les croches entre `from` et `to` (horloge audio, en secondes), à partir de `next`.
 * Le temps restant est relu à chaque croche : le tempo suit le chrono en continu.
 */
export function plan(next: number, step: number, to: number, remAt: (t: number) => number) {
  const steps: { t: number; s: number; rem: number }[] = [];
  while (next < to) {
    const rem = remAt(next);
    steps.push({ t: next, s: step, rem });
    next += eighth(rem);
    step++;
  }
  return { next, step, steps };
}

// ── Gyrophares

/** Intensité de la lueur au pic d'une pulsation. */
export function glowLevel(rem: number): number {
  const ph = phaseOf(rem);
  return ph === "calm" ? 0.3 : ph === "alarm" ? 0.6 : 1;
}

/** Animations réduites : pas de faisceaux, un bord fixe. */
export function glowStatic(rem: number): number {
  const ph = phaseOf(rem);
  return ph === "calm" ? 0.25 : ph === "alarm" ? 0.5 : 0.8;
}

/** Rotation des faisceaux par temps, en degrés. */
export function beamStep(rem: number): number {
  const ph = phaseOf(rem);
  return ph === "calm" ? 30 : ph === "alarm" ? 60 : 110;
}

/** Au plus 3 pulsations par seconde. */
export const MIN_PULSE_MS = 1000 / 3;

/** Pulsation sur un temps sur deux, chaque temps sous 10 s ; jamais plus de 3 par seconde. */
export function shouldPulse(beat: number, rem: number, now: number, lastPulse: number): boolean {
  if (now - lastPulse < MIN_PULSE_MS) return false;
  return phaseOf(rem) === "critical" || beat % 2 === 0;
}
