// #221 Les 10 pistes, famille « électro nocturne » (référence : devops) : nappes en scie désaccordées, basse synthé, kick.
// Chaque fonction joue une double-croche `s` à l'instant `t` (durée `sp`), au palier de combo `L` (0 à 4).
// Portées du moteur de la maquette « Musiques » (canevas de maquettes).
import type { TrackId } from "./musiccore";

/** Les instruments de base, fournis par le moteur audio. */
export interface Synth {
  mf(m: number): number;
  note(bus: AudioNode, f: number, t: number, dur: number, type: OscillatorType, g: number, cut?: number, att?: number, det?: number): void;
  hit(bus: AudioNode, t: number, dur: number, g: number, type: BiquadFilterType, f: number): void;
  kick(bus: AudioNode, t: number, g: number): void;
}

type Track = (y: Synth, m: AudioNode, s: number, t: number, sp: number, L: number) => void;

/** Nappe : deux scies désaccordées par note. */
function pad(y: Synth, bus: AudioNode, ns: number[], t: number, dur: number, g: number, cut: number, att = 0.2) {
  ns.forEach((n) => {
    y.note(bus, y.mf(n), t, dur, "sawtooth", g, cut, att, -7);
    y.note(bus, y.mf(n), t, dur, "sawtooth", g, cut, att, 7);
  });
}

/** Basse synthé : scie filtrée et sous-octave carrée. */
function sb(y: Synth, bus: AudioNode, n: number, t: number, dur: number, g: number, cut = 500) {
  y.note(bus, y.mf(n), t, dur, "sawtooth", g, cut, 0.004);
  y.note(bus, y.mf(n - 12), t, dur, "square", g * 0.5, 300, 0.004);
}

/** Piano électrique : triangle et harmonique douce. */
function piano(y: Synth, bus: AudioNode, m: number, t: number, g: number, dur = 1.4) {
  y.note(bus, y.mf(m), t, dur, "triangle", g, 2600, 0.004);
  y.note(bus, y.mf(m) * 2, t, dur * 0.4, "sine", g * 0.25, 4000, 0.004);
}

/** Accueil (git graph) : nappe très filtrée, pulsation douce, cloches. Pas de paliers. */
const home: Track = (y, m, s, t, sp) => {
  const ch = [[53, 57, 60, 64], [52, 55, 59, 62], [50, 53, 57, 60], [48, 52, 55, 59]], bar = Math.floor(s / 16) % 4, i = s % 16, c = ch[bar];
  if (i === 0) pad(y, m, c, t, sp * 16, 0.016, 650, 0.8);
  if (i % 4 === 0) y.note(m, y.mf(c[0] - 24), t, sp * 3, "sawtooth", 0.05, 260, 0.02);
  if (bar % 2 === 0 && (i === 6 || i === 10)) {
    const n = c[i === 6 ? 3 : 2] + 12;
    y.note(m, y.mf(n), t, 1.6, "sine", 0.035, 5000, 0.003);
    y.note(m, y.mf(n) * 3.01, t, 0.5, "sine", 0.008, 6000);
  }
  if (i === 0 && bar % 2 === 1) y.kick(m, t, 0.16);
};

/** git : lo-fi électro, nappes en scie désaccordées, basse en croches. */
const git: Track = (y, m, s, t, sp, L) => {
  const chords = [[57, 60, 64, 67], [50, 53, 57, 60], [55, 59, 62, 65], [48, 52, 55, 59]], bass = [45, 38, 43, 36];
  const bar = Math.floor(s / 16) % 4, i = s % 16, ch = chords[bar];
  if (i === 0) pad(y, m, ch, t, sp * 15, 0.018, 900 + L * 350, 0.08);
  if (L >= 3 && i === 8) pad(y, m, ch, t, sp * 7, 0.012, 2200, 0.02);
  if (i === 0 || i === 10 || (L >= 3 && i === 8) || (L >= 4 && i === 14)) y.kick(m, t, 0.5);
  if (i === 4 || i === 12) y.hit(m, t, 0.16, 0.12 + L * 0.02, "bandpass", 1900);
  const hat = L >= 3 ? true : L >= 1 ? i % 2 === 0 : i % 4 === 2;
  if (hat) y.hit(m, t, 0.035, 0.045, "highpass", 8000);
  if (i % 2 === 0 && (L >= 1 || i % 4 === 0)) sb(y, m, bass[bar] + (i % 8 === 6 ? 12 : 0), t, sp * 1.5, 0.06, 420 + L * 120);
  if (L >= 2 && [2, 5, 9, 13].includes(i)) y.note(m, y.mf(ch[[2, 5, 9, 13].indexOf(i)] + 12), t, sp * 2, "square", 0.022, 2600);
  if (L >= 4) y.note(m, y.mf(ch[i % 4] + 24), t, sp * 0.8, "square", 0.016, 3500);
};

/** sql : nu-jazz électro, accords jazz, walking bass synthé, ride. */
const sql: Track = (y, m, s, t, sp, L) => {
  const ch = [[48, 51, 55, 58], [53, 57, 60, 63], [46, 50, 53, 57], [55, 58, 62, 65]], roots = [36, 41, 34, 43];
  const bar = Math.floor(s / 16) % 4, i = s % 16, c = ch[bar], sw = i % 4 === 2 ? sp * 0.33 : 0;
  if (i % 4 === 0) {
    const walk = [0, 4, 7, 9][i / 4], nxt = roots[(bar + 1) % 4];
    sb(y, m, i === 12 ? nxt - 1 : roots[bar] + walk, t, sp * 3.4, 0.08, 480 + L * 100);
  }
  if ([0, 6, 8, 14].includes(i)) y.hit(m, t + sw, 0.2, 0.03, "highpass", 6500);
  if (i === 6 || i === 14 || (L >= 2 && i === 3))
    c.forEach((n, k) => {
      y.note(m, y.mf(n + 12), t + sw + k * 0.01, sp * 2.2, "sine", 0.04, 3000, 0.005);
      y.note(m, y.mf(n + 12) * 2, t + sw, sp * 0.6, "sine", 0.008, 4000, 0.003);
    });
  if (L >= 1 && i % 4 === 0) y.kick(m, t, 0.32);
  if (L >= 1 && (i === 4 || i === 12)) y.hit(m, t, 0.12, 0.05, "bandpass", 1300);
  if (L >= 3 && i % 2 === 1) y.hit(m, t + sw, 0.03, 0.025, "highpass", 9000);
  if (L >= 4 && i % 2 === 0 && Math.random() < 0.6)
    y.note(m, y.mf(c[(i / 2) % 4] + 12 + (Math.random() < 0.3 ? 2 : 0)), t + sw, sp * 1.6, "sawtooth", 0.025, 1500, 0.02);
  if (L >= 2 && i === 10) y.note(m, y.mf(c[3] + 24), t + sw, sp * 2, "square", 0.02, 3000);
};

/** poo : piano house chill, basse à contretemps, kick 4/4 dès le palier 3. */
const poo: Track = (y, m, s, t, sp, L) => {
  const ch = [[57, 60, 64, 67, 71], [53, 57, 60, 64, 67], [48, 52, 55, 59, 62], [55, 59, 62, 65, 69]], bass = [45, 41, 36, 43];
  const bar = Math.floor(s / 16) % 4, i = s % 16, c = ch[bar];
  if ([0, 3, 6, 10].includes(i)) c.slice(0, 4).forEach((n, k) => piano(y, m, n, t + k * 0.008, i === 0 ? 0.04 : 0.028, 0.9));
  if (i === 0) pad(y, m, c.slice(0, 3).map((n) => n - 12), t, sp * 16, 0.01, 700, 0.5);
  if (i === 0 || (L >= 2 && i % 4 === 0)) y.kick(m, t, 0.34);
  if (L >= 1 && (i === 4 || i === 12)) y.hit(m, t, 0.12, 0.06, "bandpass", 1700);
  if (L >= 1 && i % 4 === 2) sb(y, m, bass[bar], t, sp * 1.6, 0.07, 450 + L * 120);
  if (L >= 3 && i % 2 === 1) y.hit(m, t, 0.03, 0.03, "highpass", 8500);
  if (L >= 4 && (i === 3 || i === 9 || i === 13)) piano(y, m, c[4] + 12, t, 0.035, 0.8);
};

/** patterns : arpèges synthé en écho (le moteur ajoute le delay), sub, kick dès le palier 2. */
const patterns: Track = (y, m, s, t, sp, L) => {
  const ch = [[62, 66, 69, 73, 76], [59, 62, 66, 69, 73], [55, 59, 62, 66, 69], [57, 61, 64, 67, 71]];
  const bar = Math.floor(s / 16) % 4, i = s % 16, c = ch[bar];
  const seq = [0, 2, 4, 2, 1, 3, 4, 3];
  if (i % (L >= 2 ? 1 : 2) === 0)
    y.note(m, y.mf(c[seq[i % 8]] + (L >= 3 && i >= 8 ? 12 : 0)), t, sp * 1.6, "square", 0.022, 1400 + L * 500 + (s % 64) * 15, 0.003);
  if (i === 0) pad(y, m, c.slice(0, 3).map((n) => n - 12), t, sp * 16, 0.012, 800, 0.6);
  if (i % 4 === 0) y.note(m, y.mf(c[0] - 24), t, sp * 3.5, "sawtooth", 0.06, 280, 0.02);
  if (L >= 1 && (i === 0 || i === 8)) y.kick(m, t, 0.3);
  if (L >= 2 && i % 4 === 0) y.kick(m, t, 0.26);
  if (L >= 2 && i % 4 === 2) y.hit(m, t, 0.05, 0.035, "highpass", 7500);
  if (L >= 4 && (i === 4 || i === 12)) y.hit(m, t, 0.25, 0.05, "bandpass", 1300);
};

/** tests : techno minimale, tic-tac clairsemé au palier 1, basse acid. */
const tests: Track = (y, m, s, t, sp, L) => {
  const bar = Math.floor(s / 16) % 4, i = s % 16, root = [45, 45, 43, 48][bar];
  if (i % (L >= 2 ? 2 : L >= 1 ? 4 : 8) === 0) y.note(m, 2600, t, 0.015, "square", i % 4 === 0 ? 0.02 : 0.01, 9000);
  if (L >= 1 ? i % 4 === 0 : i === 0) y.kick(m, t, 0.45);
  if ([3, 6, 11, 14].includes(i) || (L >= 2 && [1, 9].includes(i)))
    y.note(m, y.mf(root - 12 + (i === 11 ? 12 : 0)), t, sp * 0.9, "sawtooth", 0.07, 450 + L * 300 + (s % 32) * 20, 0.003);
  if (L >= 2 && i % 4 === 2) y.hit(m, t, 0.06, 0.05, "highpass", 7000);
  if (L >= 3 && (i === 4 || i === 12)) y.hit(m, t, 0.12, 0.09, "bandpass", 1500);
  if (L >= 4 && i % 2 === 1) y.note(m, y.mf(root + 12 + [0, 3, 7, 10][(i >> 1) % 4]), t, sp * 0.7, "sawtooth", 0.025, 900 + (s % 64) * 30, 0.002);
  if (i === 0 && bar === 0) pad(y, m, [root + 12, root + 19], t, sp * 14, 0.012, 1000, 0.4);
};

/** devops : synthwave, charleston ouverte dès le palier 2, arpège en doubles-croches dès le palier 3. */
const devops: Track = (y, m, s, t, sp, L) => {
  const ch = [[57, 60, 64], [53, 57, 60], [48, 52, 55], [55, 59, 62]], bass = [33, 29, 36, 31];
  const bar = Math.floor(s / 16) % 4, i = s % 16, c = ch[bar];
  if (i === 0)
    c.forEach((n) => {
      y.note(m, y.mf(n), t, sp * 16, "sawtooth", 0.022, 1200 + L * 300, 0.3, -8);
      y.note(m, y.mf(n), t, sp * 16, "sawtooth", 0.022, 1200 + L * 300, 0.3, 8);
    });
  if (i % 2 === 0) y.note(m, y.mf(bass[bar] + (i % 4 === 2 ? 12 : 0)), t, sp * 1.6, "sawtooth", 0.07, 600, 0.004);
  if (L >= 1 && (i === 0 || i === 8)) y.kick(m, t, 0.42);
  if (L >= 1 && (i === 4 || i === 12)) y.hit(m, t, 0.45, 0.08, "bandpass", 1400);
  if (L >= 2 && i % 2 === 0) y.hit(m, t, 0.03, 0.03, "highpass", 8000);
  if (L >= 1 && i % 4 === 2) y.hit(m, t, 0.09, 0.03, "highpass", 6000);
  if (L >= 2 && i % 2 === 0) y.note(m, y.mf(c[(i / 2) % 3] + 24), t, sp * 1.2, "square", 0.018, 1800 + L * 500, 0.003);
  if (L >= 4 && [0, 3, 6, 10].includes(i)) y.note(m, y.mf(c[[0, 3, 6, 10].indexOf(i) % 3] + 24), t, sp * 2.5, "square", 0.025, 2800, 0.01);
  if (L >= 3 && i === 14) c.forEach((n) => y.note(m, y.mf(n + 12), t, sp * 2, "triangle", 0.03, 3000));
};

/** web (#186) : électro funk / french touch, accords hachés filtrés, basse funky en octaves, kick 4/4 dès le palier 2. */
const web: Track = (y, m, s, t, sp, L) => {
  const ch = [[57, 60, 64, 67], [50, 54, 57, 60], [53, 57, 60, 64], [52, 56, 59, 62]], rt = [33, 38, 41, 40];
  const bar = Math.floor(s / 16) % 4, i = s % 16, c = ch[bar];
  if (L >= 1 ? i % 4 === 0 : i === 0 || i === 8) y.kick(m, t, 0.42);
  if (L >= 1 && i % 4 === 2) y.hit(m, t, 0.12, 0.04, "highpass", 6500);
  if ((L >= 1 ? [0, 3, 6, 8, 10, 14] : [0, 8]).includes(i)) sb(y, m, rt[bar] + (i % 2 ? 12 : 0) + 12, t, sp * 1.3, 0.07, 500 + L * 120);
  if ([2, 7, 10].includes(i)) pad(y, m, c, t, sp * 1.4, 0.016, 800 + L * 350 + (s % 64) * 18, 0.005);
  if (L >= 2 && (i === 4 || i === 12)) y.hit(m, t, 0.14, 0.09, "bandpass", 1500);
  if (L >= 3 && i % 2 === 1) y.hit(m, t, 0.03, 0.025, "highpass", 9000);
  if (L >= 4 && [0, 3, 6, 9, 12].includes(i)) y.note(m, y.mf(c[(i / 3) % 4] + 24), t, sp * 1.5, "square", 0.018, 3000);
};

/** securite (#193) : darksynth en ré mineur, nappe, basse en scie serrée, grosse caisse claire ; calme au palier 1. */
const securite: Track = (y, m, s, t, sp, L) => {
  const ch = [[50, 53, 57], [46, 50, 53], [48, 52, 55], [45, 49, 52]], rt = [26, 22, 24, 21];
  const bar = Math.floor(s / 16) % 4, i = s % 16, c = ch[bar];
  if (i === 0) pad(y, m, c, t, sp * 16, 0.015, 700 + L * 200, 0.4);
  if (i % (L >= 1 ? 1 : 2) === 0) y.note(m, y.mf(rt[bar] + 12), t, sp * 0.9, "sawtooth", 0.06, 300 + L * 150 + (i % 4 === 0 ? 200 : 0), 0.003);
  if (L >= 2 ? i % 4 === 0 : i === 0 || i === 8) y.kick(m, t, 0.48);
  if (L >= 1 && (i === 4 || i === 12)) y.hit(m, t, 0.25, 0.1, "bandpass", 1100);
  if (L >= 3 && i % 2 === 0) y.note(m, y.mf(c[(i / 2) % 3] + 24), t, sp * 1.2, "sawtooth", 0.016, 2000 + L * 300, 0.003);
  if (L >= 4 && i % 2 === 1) y.hit(m, t, 0.03, 0.03, "highpass", 8000);
};

/** iac (#194) : Berlin school, séquenceur en doubles-croches au filtre qui s'ouvre lentement, nappe en écho, kick dès le palier 2. */
const iac: Track = (y, m, s, t, sp, L) => {
  const rt = [45, 45, 41, 43][Math.floor(s / 16) % 4], i = s % 16, seq = [0, 12, 7, 3, 12, 0, 10, 7, 0, 12, 7, 15, 12, 3, 10, 7];
  y.note(m, y.mf(rt + seq[i]), t, sp * 0.9, "sawtooth", 0.065, 700 + 900 * (0.5 + 0.5 * Math.sin(s / 10)) + L * 300, 0.002);
  if (i === 0) pad(y, m, [rt + 12, rt + 19, rt + 24], t, sp * 16, 0.012, 900, 0.6);
  if (L >= 1 && (L >= 2 ? i % 4 === 0 : i === 0 || i === 8)) y.kick(m, t, 0.4);
  if (L >= 2 && i % 4 === 2) y.hit(m, t, 0.04, 0.035, "highpass", 7500);
  if (L >= 3 && i % 2 === 1) y.note(m, y.mf(rt + 24 + seq[(i + 4) % 16]), t, sp * 0.7, "square", 0.015, 2500, 0.002);
  if (L >= 4 && (i === 4 || i === 12)) y.hit(m, t, 0.14, 0.08, "bandpass", 1600);
};

/** spring : « Printemps », arpèges pentatoniques pincés en majeur, basse ronde, nappe aérienne en écho, caisse claire dès le palier 4. */
const spring: Track = (y, m, s, t, sp, L) => {
  const ch = [[55, 59, 62, 67], [52, 55, 59, 64], [48, 52, 55, 60], [50, 54, 57, 62]], root = [43, 40, 36, 38];
  const bar = Math.floor(s / 16) % 4, i = s % 16, c = ch[bar], seq = [0, 2, 1, 3, 2, 3, 1, 2];
  if (i % 2 === 0 || L >= 2) y.note(m, y.mf(c[seq[i % 8]] + (i % 8 >= 4 ? 12 : 0)), t, sp * 2.6, "triangle", i % 2 ? 0.03 : 0.05, 3200, 0.004);
  if (i === 0) pad(y, m, c.slice(0, 3).map((n) => n - 12), t, sp * 16, 0.011, 900, 0.5);
  if (i % 8 === 0) y.note(m, y.mf(root[bar]), t, sp * 3.2, "sine", 0.11, 420, 0.01);
  if (L >= 1 && (i === 6 || i === 14)) y.note(m, y.mf(root[bar] + 12), t, sp * 1.4, "sine", 0.06, 600, 0.01);
  if (L >= 1 && (i === 0 || i === 8)) y.kick(m, t, 0.26);
  if (L >= 2 && i % 4 === 2) y.hit(m, t, 0.05, 0.03, "highpass", 8500);
  if (L >= 3 && i % 2 === 1) y.hit(m, t, 0.025, 0.02, "highpass", 9500);
  if (L >= 3 && (i === 4 || i === 12)) y.hit(m, t, 0.1, 0.06, "bandpass", 1500);
  if (L >= 4 && (i === 0 || i === 6 || i === 10)) {
    y.note(m, y.mf(c[3] + 24), t, sp * 3, "sine", 0.03, 6000, 0.003);
    y.note(m, y.mf(c[3] + 24) * 3.01, t, sp * 1.2, "sine", 0.007, 7000, 0.003);
  }
};

export const TRACK_FNS: Record<TrackId, Track> = { home, git, sql, poo, patterns, tests, devops, web, securite, iac, spring, data: git };

/** Écho (delay) des pistes qui en ont un : durée en secondes. */
export const ECHO: Partial<Record<TrackId, number>> = { home: 0.48, patterns: 0.36, iac: 0.36, spring: 0.36 };
