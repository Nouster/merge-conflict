// #551 Les sons des univers gagnés aux examens, repris de la maquette validée. De simples listes de notes, sans navigateur :
// audio.ts les joue dans le bus des effets.
import type { WonUni } from "./setupcore.ts";

export interface Tone {
  /** Fréquence en Hz, et celle d'arrivée si la note glisse. */
  f: number;
  to?: number;
  /** Départ et durée (s). */
  at: number;
  dur: number;
  type: OscillatorType;
  gain: number;
}
const n = (f: number, dur: number, type: OscillatorType, gain: number, at = 0, to?: number): Tone => ({ f, dur, type, gain, at, to });
const semi = (f: number, s: number) => f * 2 ** (s / 12);
const times = (count: number, make: (i: number) => Tone) => Array.from({ length: count }, (_, i) => make(i));

export interface WonSound {
  /** Une touche ; `i` avance à chaque frappe. */
  key(i: number): Tone[];
  /** Un mot trouvé, un palier du combo. */
  word(i: number): Tone[];
  /** Un point arrive au score. */
  point(i: number): Tone[];
  /** Une liaison de la cascade explose. */
  boom(i: number): Tone[];
  /** Merge final : la montée (1,6 s), puis l'arrivée. */
  rise: Tone[];
  hit: Tone[];
  /** L'univers est gagné. */
  won: Tone[];
}
/** Durée de la montée du merge final (ms). */
export const RISE_MS = 1650;

export const WON_SOUNDS: Record<WonUni, WonSound> = {
  silicium: {
    key: () => [n(2600, 0.04, "square", 0.08, 0, 300), n(140, 0.06, "triangle", 0.14, 0.01)],
    word: (k) => times(4, (i) => n(semi(880, i * 3 + k * 2), 0.07, "square", 0.05, i * 0.05)),
    point: (i) => [n(500 + i * 90, 0.07, "square", 0.06, 0, 1400 + i * 90)],
    boom: (i) => [...times(6, (k) => n(300 + ((k * 1370 + i * 710) % 2700), 0.04, "sawtooth", 0.06, k * 0.03)), n(90 + i * 30, 0.25, "square", 0.14, 0, 45)],
    rise: [n(55, 1.6, "sawtooth", 0.14, 0, 440)],
    hit: [0, 4, 7, 12].map((s) => n(semi(523, s), 1.1, "square", 0.04)),
    won: [0, 12, 7, 19, 24].map((s, i) => n(semi(392, s), 0.35, "square", 0.06, i * 0.09)),
  },
  reseau: {
    key: (i) => [n(980 + (i % 6) * 60, 0.07, "sine", 0.12), n(1470 + (i % 6) * 60, 0.09, "sine", 0.09, 0.07)],
    word: (k) => times(3, (i) => n(1200 + k * 140, 0.16, "sine", 0.11 / (i + 1), i * 0.17)),
    point: (i) => [n(1300 + i * 80, 0.09, "sine", 0.1)],
    boom: (i) => times(3, (k) => n(semi(700, i * 4 + k * 3), 0.3, "sine", 0.11, k * 0.1)),
    rise: times(8, (i) => n(600 * 2 ** (i / 6), 0.25, "sine", 0.08, i * 0.2)),
    hit: [n(120, 1.4, "triangle", 0.14, 0, 60), n(1760, 1.6, "sine", 0.09)],
    won: [0, 0.22, 0.44].map((at) => n(1480, 0.4, "sine", 0.11, at)),
  },
  ia: {
    key: (i) => [n(semi(392, [0, 3, 5, 7, 10, 12][i % 6]), 0.35, "triangle", 0.11)],
    word: (k) => [0, 3, 7, 10, 14].map((s, i) => n(semi(330, s + k * 2), 0.28, "triangle", 0.07, i * 0.045)),
    point: (i) => [n(523 * 2 ** (i / 6), 0.18, "triangle", 0.09)],
    boom: (i) => [n(900, 0.3, "triangle", 0.09, 0, 220 * 2 ** (i / 3)), ...[0, 4, 7].map((s) => n(semi(330, s + i * 4), 0.5, "sine", 0.07, 0.2))],
    rise: times(22, (i) => n(200 * 2 ** (i / 8), 0.18, "sine", 0.05, i * 0.07)),
    hit: [0, 4, 7, 11, 14].map((s) => n(semi(392, s), 1.6, "triangle", 0.05)),
    won: [0, 7, 14, 21].map((s, i) => n(semi(294, s), 1, "triangle", 0.08, i * 0.12)),
  },
  quantique: {
    key: (i) => [n(1568 + (i % 6) * 90, 0.5, "sine", 0.08), n(2350 + (i % 6) * 90, 0.35, "sine", 0.04, 0.03)],
    word: (k) => [n(1800, 0.3, "sine", 0.07, 0, 440 + k * 90), n(200, 0.3, "sine", 0.07, 0, 440 + k * 90), n(440 + k * 90, 0.6, "triangle", 0.09, 0.3)],
    point: (i) => [n(2400 - i * 120, 0.2, "sine", 0.07, 0, 600)],
    boom: (i) => [n(120, 0.3, "sine", 0.18, 0, 40), n(1200 * 2 ** (i / 3), 0.6, "sine", 0.09, 0.04)],
    rise: [n(1400, 1.6, "sawtooth", 0.04, 0, 70), n(70, 1.6, "sawtooth", 0.04, 0, 1400)],
    hit: [0, 7, 12, 16, 19, 24].map((s) => n(semi(262, s), 2, "sine", 0.05)),
    won: [n(2000, 0.5, "sine", 0.07, 0, 523), n(100, 0.5, "sine", 0.07, 0, 523), ...[0, 7, 12].map((s) => n(semi(523, s), 1.2, "sine", 0.06, 0.5))],
  },
};
