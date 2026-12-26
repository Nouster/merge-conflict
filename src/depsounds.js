// #585 Les sons, avec le même synthétiseur que le jeu. N : une note (Hz, départ et durée en s) ; B : un souffle filtré.
const mf = (m) => 440 * 2 ** ((m - 69) / 12);
const N = (f, at, dur, type, g, o = {}) => ({ f, at, dur, type, g, ...o }), B = (at, dur, g, filter, f, q = 0.8, to) => ({ noise: 1, at, dur, g, filter, f, q, to });
const many = (n, make) => Array.from({ length: n }, (_, i) => make(i)).flat();
// Deux signatures communes, au timbre de l'univers : la lettre posée monte de deux notes, l'or arrivé sonne un accord
// « end » : la signature d'arrivée, seule jouée avec les animations réduites
const posed = (at, type, g, o = {}) => [N(mf(79), at, 0.16, type, g, { ...o, end: 1 }), N(mf(84), at + 0.09, 0.45, type, g, { ...o, end: 1 })];
const rich = (at, type, g, o = {}) => [72, 76, 79, 84].map((m, i) => N(mf(m), at + i * 0.028, 0.95, type, g, { ...o, end: 1 }));
const PENTA = [60, 62, 64, 67, 69, 72, 74, 76, 79, 81, 84, 86];
export const SOUNDS = {
  git: {
    cherry: [N(mf(76), 0.05, 0.12, 'sine', 0.1), B(0.35, 1.05, 0.34, 'bandpass', 420, 1.6, 2600), N(330, 0.4, 1, 'sine', 0.09, { to: 880 }), ...posed(1.45, 'sine', 0.16)],
    gold: [N(mf(72), 0, 0.2, 'sine', 0.1), N(110, 0.3, 1.2, 'sawtooth', 0.075, { to: 440, cut: 900, att: 0.12 }), B(0.3, 1.2, 0.11, 'bandpass', 500, 2, 4200), ...rich(1.5, 'sine', 0.085)],
  },
  prod: { // moteur du pont, crochet, câble qui se dévide, choc sourd ; puis le bip régulier du monitoring
    cherry: [N(72, 0.03, 0.36, 'sawtooth', 0.12, { to: 96, cut: 900, att: 0.05 }), B(0.42, 0.05, 0.4, 'bandpass', 1900, 5), N(1240, 0.42, 0.18, 'triangle', 0.07), N(90, 0.46, 0.55, 'sawtooth', 0.12, { to: 118, cut: 900, att: 0.05 }), N(118, 1.05, 0.55, 'sawtooth', 0.12, { to: 66, cut: 900, att: 0.03 }), ...many(9, (i) => B(1.06 + i * 0.058, 0.02, 0.15, 'bandpass', 2300 - i * 110, 6)), N(82, 1.6, 0.28, 'sine', 0.42, { to: 44 }), B(1.6, 0.12, 0.22, 'lowpass', 420), ...posed(1.68, 'triangle', 0.13)],
    gold: [N(988, 0, 0.09, 'sine', 0.1), ...many(10, (i) => [N(988, 0.37 + i * 0.122, 0.07, 'sine', 0.09 + i * 0.006), N(62, 0.37 + i * 0.122, 0.1, 'sine', 0.16, { to: 45 })]), ...rich(1.6, 'triangle', 0.08)],
  },
  os98: { // clic de souris, disque dur qui gratte, « ding » de bureau
    cherry: [B(0.46, 0.014, 0.42, 'bandpass', 2600, 2), B(0.5, 0.01, 0.22, 'bandpass', 1500, 2), ...many(13, (i) => [B(0.56 + i * 0.075, 0.022, 0.32 + (i % 3) * 0.08, 'bandpass', 620 + (i * 370) % 700, 5), N(mf(PENTA[i % 5] + 12), 0.56 + i * 0.075, 0.05, 'square', 0.03, { cut: 2600 })]), B(1.56, 0.014, 0.42, 'bandpass', 1900, 2), ...posed(1.6, 'triangle', 0.15, { cut: 3500 })],
    gold: [B(0.02, 0.014, 0.35, 'bandpass', 2300, 2), ...many(14, (i) => [N(mf(PENTA[Math.min(i, 11)]), 0.3 + i * 0.093, 0.07, 'square', 0.034, { cut: 2400 }), B(0.3 + i * 0.093, 0.02, 0.14, 'bandpass', 700 + (i * 330) % 600, 5)]), ...rich(1.62, 'triangle', 0.09, { cut: 3500 })],
  },
  zero: { // chaque saut se déchire, puis le signal se recale ; le viseur bipe et verrouille
    cherry: [...many(5, (i) => [N(1900 - i * 170, 0.38 + i * 0.185, 0.07, 'square', 0.045, { to: 240, cut: 4200, att: 0.002 }), B(0.38 + i * 0.185, 0.06, 0.11, 'highpass', 2800), N([330, 392, 294, 440, 349][i], 0.46 + i * 0.185, 0.06, 'square', 0.03, { cut: 2600 })]), ...many(6, (i) => N(600 + ((i * 7) % 5) * 260, 1.31 + i * 0.036, 0.03, 'square', 0.035, { cut: 4200, att: 0.002 })), ...posed(1.55, 'square', 0.045, { cut: 3200 })],
    gold: [...many(7, (i) => [N(mf(72 + i * 2), 0.33 + i * 0.165, 0.045, 'square', 0.04, { cut: 3800, att: 0.002 }), N(mf(72 + i * 2), 0.39 + i * 0.165, 0.045, 'square', 0.026, { cut: 3800, att: 0.002 })]), B(1.66, 0.06, 0.4, 'bandpass', 900, 1.5), N(74, 1.66, 0.3, 'sine', 0.34, { to: 40 }), ...rich(1.68, 'square', 0.026, { cut: 3000 })],
  },
  kernel: { // touches du terminal, averse de gouttes qui descend, puis l'or remonte en gouttes
    cherry: [...many(10, (i) => B(0.08 + i * 0.048, 0.014, 0.2 + (i % 2) * 0.08, 'bandpass', 1500 + (i * 270) % 800, 3)), ...many(15, (i) => N(mf(96 - PENTA[i % 5] + 60 - Math.floor(i / 5) * 5 - 12), 0.6 + i * 0.057, 0.11, 'sine', 0.075, { to: mf(96 - PENTA[i % 5] + 60 - Math.floor(i / 5) * 5 - 12) * 1.5, att: 0.002 })), N(mf(48), 1.45, 0.4, 'sine', 0.2, { cut: 900 }), ...posed(1.6, 'sine', 0.14)],
    gold: [...many(17, (i) => [N(mf(PENTA[i % 12] + (i > 11 ? 12 : 0)), 0.3 + i * 0.052, 0.12, 'sine', 0.085, { to: mf(PENTA[i % 12] + (i > 11 ? 12 : 0)) * 1.5, att: 0.002 })]), N(mf(48), 1.18, 0.6, 'sine', 0.2, { cut: 900 }), ...rich(1.19, 'sine', 0.085)],
  },
  silicium: { // balayage, bits en rafale, imprimante ligne par ligne ; puis l'or qui grésille et se fige
    cherry: [N(220, 0.3, 0.65, 'triangle', 0.09, { to: 1320 }), ...many(20, (i) => N(mf([84, 91, 88, 96, 86][i % 5]), 0.42 + i * 0.042, 0.03, 'square', 0.03, { cut: 5200, att: 0.002 })), ...many(8, (i) => N(mf(PENTA[i + 2]), 0.96 + i * 0.0825, 0.07, 'triangle', 0.09)), ...posed(1.62, 'square', 0.042, { cut: 4200 })],
    gold: [B(0.3, 1.3, 0.085, 'highpass', 3600, 0.7, 5600), ...many(26, (i) => B(0.32 + i * 0.048 + (i % 3) * 0.009, 0.012, 0.13 + (i % 4) * 0.05, 'bandpass', 2600 + (i * 910) % 2600, 4)), ...[0.59, 0.71, 0.8, 0.88, 0.95, 1.02, 1.1, 1.19, 1.31].map((at, i) => N(mf(PENTA[i]), at, 0.16, 'triangle', 0.1, { to: mf(PENTA[i]) * 0.94 })), N(98, 1.6, 0.35, 'sine', 0.3, { to: 49 }), ...rich(1.6, 'triangle', 0.09)],
  },
  reseau: { // la porteuse monte au satellite, le ping revient ; puis quatre impulsions qui filent
    cherry: [N(440, 0.38, 0.52, 'sine', 0.1, { to: 1760, att: 0.04 }), ...many(6, (i) => N(880 + i * 150, 0.42 + i * 0.08, 0.05, 'sine', 0.05)), N(1760, 0.92, 0.5, 'sine', 0.13), N(1760, 1.06, 0.4, 'sine', 0.05), N(1760, 1.2, 0.35, 'sine', 0.025), N(1568, 1.06, 0.5, 'sine', 0.09, { to: 523, att: 0.04 }), ...posed(1.56, 'sine', 0.16), N(mf(84), 1.87, 0.35, 'sine', 0.05), N(mf(84), 2.07, 0.3, 'sine', 0.02)],
    gold: [N(mf(60), 0.15, 0.5, 'triangle', 0.09, { cut: 1200, att: 0.08 }), ...many(4, (i) => [N(300 * 2 ** (i / 6), 0.6 + i * 0.17, 0.5, 'sine', 0.08, { to: 2100 * 2 ** (i / 6), att: 0.02 }), N(mf([79, 81, 84, 88][i]), 1.12 + i * 0.17, 0.3, 'sine', 0.1)]), ...rich(1.66, 'sine', 0.08)],
  },
  ia: { // les six lettres chantent, la bonne reste ; puis un accord s'ajoute à chaque couche
    cherry: [...many(6, (i) => N(mf([60, 64, 79, 67, 57, 62][i]), 0.25 + i * 0.06, i === 2 ? 1.3 : 0.75, 'triangle', i === 2 ? 0.09 : 0.055, { att: 0.09, cut: 2600 })), B(0.85, 0.72, 0.13, 'bandpass', 5200, 1.2, 900), ...many(6, (i) => N(mf(PENTA[(i * 5) % 7] + 12), 0.9 + i * 0.11, 0.09, 'triangle', 0.045)), ...posed(1.6, 'triangle', 0.15)],
    gold: [...many(5, (l) => many([3, 4, 4, 4, 3][l], (i) => N(mf([[60, 64, 67], [62, 65, 69, 72], [64, 67, 71, 76], [65, 69, 72, 79], [67, 74, 83]][l][i]), 0.28 + l * 0.215 + i * 0.022, 0.42, 'triangle', 0.052))), N(131, 0.28, 1.08, 'triangle', 0.09, { to: 262, att: 0.2, cut: 700 }), ...rich(1.355, 'triangle', 0.09)],
  },
  quantique: { // deux voix qui se croisent et battent, puis l'unisson ; puis un essaim qui se condense
    cherry: [N(392, 0.38, 1.17, 'sine', 0.1, { to: 784, att: 0.06 }), N(1175, 0.38, 1.17, 'sine', 0.075, { to: 790, att: 0.06 }), ...many(8, (i) => N(mf([91, 86, 88, 84][i % 4]), 0.5 + i * 0.13, 0.08, 'sine', 0.035)), B(1.42, 0.13, 0.12, 'highpass', 1800, 0.8, 7000), N(mf(48), 1.55, 0.5, 'sine', 0.22, { cut: 900 }), ...posed(1.55, 'sine', 0.15)],
    gold: [...many(22, (i) => N(mf(PENTA[(i * 7) % 12] + 12 + (i % 2 ? 0 : 7)), 0.28 + i * 0.045, 0.14, 'sine', 0.036 + i * 0.0012, { att: 0.01 })), N(196, 0.28, 1.02, 'sine', 0.08, { to: 392, att: 0.25 }), B(1.24, 0.16, 0.11, 'highpass', 1500, 0.8, 8000), N(65, 1.42, 0.45, 'sine', 0.32, { to: 49 }), ...rich(1.42, 'sine', 0.095)],
  },
};
/** Réglage de volume, mesuré : tous les sons à la même force que « git push » dans le jeu. */
export const VOL = { git: { cherry: 1.04, gold: 0.92 }, prod: { cherry: 0.6, gold: 1.22 }, os98: { cherry: 1.16, gold: 0.98 }, zero: { cherry: 1.7, gold: 0.75 }, kernel: { cherry: 0.9, gold: 0.6 }, silicium: { cherry: 1.7, gold: 0.6 }, reseau: { cherry: 1.08, gold: 0.88 }, ia: { cherry: 1.16, gold: 0.95 }, quantique: { cherry: 0.74, gold: 0.6 } };
