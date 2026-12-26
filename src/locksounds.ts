// #602 Mot verrouillé : les sons de chaque univers, repris de la maquette validée. Une phrase par univers, faite de la matière
// de son cherry-pick : un geste plus haut ou plus dense à chaque mot clé, la rupture, puis HEAD et main qui se touchent.
// Git garde les sons écrits dans audio.ts.
import type { Cue } from "./depsounds.js";
import type { SkinUni } from "./setupcore.ts";

export interface LockSound {
  /** Un mot clé trouvé : 0 au premier, 2 au dernier, 1 entre les deux. */
  key(rank: number): Cue[];
  free: Cue[];
  join: Cue[];
  /** Réglage de volume : celui du cherry-pick de l'univers. */
  vol: number;
}

const mf = (m: number) => 440 * 2 ** ((m - 69) / 12);
const N = (f: number, at: number, dur: number, type: OscillatorType, g: number, o: Partial<Cue> = {}): Cue => ({ f, at, dur, type, g, ...o });
const B = (at: number, dur: number, g: number, filter: BiquadFilterType, f: number, q = 0.8, to?: number): Cue => ({ noise: 1, at, dur, g, filter, f, q, to });
const many = (n: number, make: (i: number) => Cue | Cue[]) => Array.from({ length: n }, (_, i) => make(i)).flat();
const PENTA = [60, 62, 64, 67, 69, 72, 74, 76, 79, 81, 84, 86];
const drop = (at: number, m: number, g = 0.11) => N(mf(m), at, 0.12, "sine", g, { to: mf(m) * 1.5, att: 0.002 });
const ping = (at: number) => [N(1760, at, 0.3, "sine", 0.13), N(1760, at + 0.14, 0.25, "sine", 0.05), N(1760, at + 0.28, 0.2, "sine", 0.025)];
const voices = (at: number, notes: number[]) => notes.map((m, i) => N(mf(m), at + i * 0.06, 0.75, "triangle", 0.08, { att: 0.09, cut: 2600 }));

export const LOCK_SOUNDS: Record<SkinUni, LockSound> = {
  // Crochet et bips du monitoring qui s'accélèrent, portes qui claquent, « service rétabli »
  prod: {
    vol: 0.6,
    key: (r) => [B(0, 0.06, 0.45, "bandpass", 1900, 5), N(1240, 0, 0.18, "triangle", 0.07), ...many(r + 2, (i) => N(988, 0.12 + i * [0.18, 0.12, 0.085][r], 0.07, "sine", 0.13))],
    free: [N(82, 0, 0.45, "sine", 0.45, { to: 44 }), B(0, 0.16, 0.35, "lowpass", 420), ...many(9, (i) => B(0.06 + i * 0.058, 0.02, 0.18, "bandpass", 2300 - i * 110, 6))],
    join: [N(1319, 0, 0.18, "sine", 0.13), N(1319, 0.24, 0.4, "sine", 0.13)],
  },
  // Erreur de bureau, disque dur qui gratte, fenêtre qui se réduit, « ding »
  os98: {
    vol: 1.16,
    key: (r) => [N(mf(67), 0, 0.22, "square", 0.04, { cut: 1800 }), N(mf(60), 0, 0.35, "triangle", 0.14, { cut: 2000 }), ...many([4, 5, 5][r], (i) => B([0.2, 0.15, 0.1][r] + i * 0.06, 0.022, 0.32 + (i % 3) * 0.08, "bandpass", 620 + ((i * 370) % 700), 5))],
    free: [B(0, 0.014, 0.45, "bandpass", 2600, 2), ...many(8, (i) => N(mf(PENTA[10 - i]), 0.02 + i * 0.045, 0.06, "square", 0.04, { cut: 2400 }))],
    join: [N(mf(76), 0, 0.3, "triangle", 0.16, { cut: 3500 }), N(mf(72), 0.14, 0.5, "triangle", 0.16, { cut: 3500 })],
  },
  // Signal qui se déchire, serrure qui casse, viseur qui verrouille
  zero: {
    vol: 1.7,
    key: (r) => many(3 + r, (i) => [N(1500 + r * 450 - i * 170, i * 0.075, 0.07, "square", 0.05, { to: 240, cut: 4200, att: 0.002 }), B(i * 0.075, 0.05, 0.13, "highpass", 2800)]),
    free: [B(0, 0.07, 0.45, "bandpass", 900, 1.5), N(74, 0, 0.35, "sine", 0.36, { to: 40 }), ...many(9, (i) => N(600 + ((i * 7) % 5) * 260, 0.05 + i * 0.04, 0.03, "square", 0.04, { cut: 4200, att: 0.002 }))],
    join: [N(mf(84), 0, 0.05, "square", 0.05), N(mf(84), 0.08, 0.05, "square", 0.05), N(mf(96), 0.16, 0.25, "square", 0.04, { cut: 3200 })],
  },
  // La commande se tape, une goutte monte ; puis l'averse, et les gouttes remontent
  kernel: {
    vol: 0.9,
    key: (r) => [...many(7 - r, (i) => B(i * 0.048, 0.014, 0.22 + (i % 2) * 0.09, "bandpass", 1500 + ((i * 270) % 800), 3)), ...[[drop(0.38, 60, 0.18)], [drop(0.32, 64, 0.18)], [drop(0.26, 67, 0.18), drop(0.34, 72, 0.18)]][r]],
    free: [N(mf(48), 0, 0.5, "sine", 0.22, { cut: 900 }), ...many(12, (i) => drop(i * 0.045, 144 - PENTA[i % 5] - Math.floor(i / 5) * 5, 0.08))],
    join: many(4, (i) => drop(i * 0.06, PENTA[i * 2] + 12)),
  },
  // Le courant grésille et monte, le verre du fusible éclate, la soudure fige
  silicium: {
    vol: 1.7,
    key: (r) => [N(100 + r * 40, 0, 0.35 + r * 0.035, "sawtooth", 0.13, { to: (100 + r * 40) * 1.5, cut: 1600 }), ...many(7, (i) => B(i * 0.045, 0.012, 0.25, "bandpass", 2600 + ((i * 910) % 2600), 4))],
    free: [B(0, 0.14, 0.5, "highpass", 3500), ...[2093, 2637, 3136, 3951, 4699, 3520].map((f, i) => N(f, 0.02 + i * 0.05, 0.3, "sine", 0.07))],
    join: [N(98, 0, 0.35, "sine", 0.3, { to: 49 }), N(mf(PENTA[8]), 0.02, 0.3, "triangle", 0.11, { to: mf(PENTA[8]) * 0.94 })],
  },
  // La porteuse du modem monte, le ping et son écho ; puis les impulsions qui filent
  reseau: {
    vol: 1.08,
    key: (r) => [N(440 + r * 110, 0, 0.4, "sine", 0.12, { to: (440 + r * 110) * 4, att: 0.04 }), ...(r < 2 ? ping(0.38) : many(6, (i) => N(880 + i * 150, 0.05 + i * 0.06, 0.05, "sine", 0.07)))],
    free: many(4, (i) => N(300 * 2 ** (i / 6), i * 0.11, 0.45, "sine", 0.09, { to: 2100 * 2 ** (i / 6), att: 0.02 })),
    join: ping(0),
  },
  // Des voix qui s'ajoutent, couche après couche ; la glace craque, puis l'accord complet
  ia: {
    vol: 1.16,
    key: (r) => [...voices(0, [57, 64, 67, 71].slice(0, r + 2)), B(r === 2 ? 0.1 : 0, 0.04, 0.3, "highpass", 5000 - r * 400), ...(r ? [B(0.2, 0.03, 0.3, "bandpass", 3800, 12)] : [])],
    free: [B(0, 0.6, 0.2, "bandpass", 5200, 1.2, 900), N(131, 0, 0.9, "triangle", 0.1, { to: 262, att: 0.05, cut: 700 }), ...voices(0, [69, 72, 76, 83])],
    join: voices(0, [81, 88]),
  },
  // Deux voix désaccordées qui battent, puis se croisent et se rejoignent à l'unisson
  quantique: {
    vol: 0.74,
    key: (r) => [0, [7, 10, 13][r]].map((gap) => N([392, 494, 587][r] + gap, 0, 0.6, "sine", 0.11, { att: 0.05 })),
    free: [N(392, 0, 0.9, "sine", 0.11, { to: 784, att: 0.02 }), N(1175, 0, 0.9, "sine", 0.085, { to: 790 }), B(0, 0.16, 0.13, "highpass", 1500, 0.8, 8000), N(65, 0, 0.45, "sine", 0.3, { to: 49 }), ...many(12, (i) => N(mf(PENTA[(i * 7) % 12] + 12), 0.1 + i * 0.04, 0.14, "sine", 0.035))],
    join: [N(784, 0, 0.7, "sine", 0.16, { att: 0.02 })],
  },
};
