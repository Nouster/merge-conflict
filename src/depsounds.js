// #585 Les sons, avec le même synthétiseur que le jeu. N : une note (Hz, départ et durée en s) ; B : un souffle filtré.
const mf = (m) => 440 * 2 ** ((m - 69) / 12);
const N = (f, at, dur, type, g, o = {}) => ({ f, at, dur, type, g, ...o }), B = (at, dur, g, filter, f, q = 0.8, to) => ({ noise: 1, at, dur, g, filter, f, q, to });
const many = (n, make) => Array.from({ length: n }, (_, i) => make(i)).flat();
// Signature commune, au timbre de l'univers : la lettre posée monte de deux notes
// « end » : la signature d'arrivée, seule jouée avec les animations réduites
const posed = (at, type, g, o = {}) => [N(mf(79), at, 0.16, type, g, { ...o, end: 1 }), N(mf(84), at + 0.09, 0.45, type, g, { ...o, end: 1 })];
const PENTA = [60, 62, 64, 67, 69, 72, 74, 76, 79, 81, 84, 86];
export const SOUNDS = {
  git: {
    cherry: [N(mf(76), 0.05, 0.12, 'sine', 0.1), B(0.35, 1.05, 0.34, 'bandpass', 420, 1.6, 2600), N(330, 0.4, 1, 'sine', 0.09, { to: 880 }), ...posed(1.45, 'sine', 0.16)],
  },
  prod: { // moteur du pont, crochet, câble qui se dévide, choc sourd ; puis le bip régulier du monitoring
    cherry: [N(72, 0.03, 0.36, 'sawtooth', 0.12, { to: 96, cut: 900, att: 0.05 }), B(0.42, 0.05, 0.4, 'bandpass', 1900, 5), N(1240, 0.42, 0.18, 'triangle', 0.07), N(90, 0.46, 0.55, 'sawtooth', 0.12, { to: 118, cut: 900, att: 0.05 }), N(118, 1.05, 0.55, 'sawtooth', 0.12, { to: 66, cut: 900, att: 0.03 }), ...many(9, (i) => B(1.06 + i * 0.058, 0.02, 0.15, 'bandpass', 2300 - i * 110, 6)), N(82, 1.6, 0.28, 'sine', 0.42, { to: 44 }), B(1.6, 0.12, 0.22, 'lowpass', 420), ...posed(1.68, 'triangle', 0.13)],
  },
  os98: { // clic de souris, disque dur qui gratte, « ding » de bureau
    cherry: [B(0.46, 0.014, 0.42, 'bandpass', 2600, 2), B(0.5, 0.01, 0.22, 'bandpass', 1500, 2), ...many(13, (i) => [B(0.56 + i * 0.075, 0.022, 0.32 + (i % 3) * 0.08, 'bandpass', 620 + (i * 370) % 700, 5), N(mf(PENTA[i % 5] + 12), 0.56 + i * 0.075, 0.05, 'square', 0.03, { cut: 2600 })]), B(1.56, 0.014, 0.42, 'bandpass', 1900, 2), ...posed(1.6, 'triangle', 0.15, { cut: 3500 })],
  },
  zero: { // chaque saut se déchire, puis le signal se recale ; le viseur bipe et verrouille
    cherry: [...many(5, (i) => [N(1900 - i * 170, 0.38 + i * 0.185, 0.07, 'square', 0.045, { to: 240, cut: 4200, att: 0.002 }), B(0.38 + i * 0.185, 0.06, 0.11, 'highpass', 2800), N([330, 392, 294, 440, 349][i], 0.46 + i * 0.185, 0.06, 'square', 0.03, { cut: 2600 })]), ...many(6, (i) => N(600 + ((i * 7) % 5) * 260, 1.31 + i * 0.036, 0.03, 'square', 0.035, { cut: 4200, att: 0.002 })), ...posed(1.55, 'square', 0.045, { cut: 3200 })],
  },
  kernel: { // touches du terminal, averse de gouttes qui descend, puis l'or remonte en gouttes
    cherry: [...many(10, (i) => B(0.08 + i * 0.048, 0.014, 0.2 + (i % 2) * 0.08, 'bandpass', 1500 + (i * 270) % 800, 3)), ...many(15, (i) => N(mf(96 - PENTA[i % 5] + 60 - Math.floor(i / 5) * 5 - 12), 0.6 + i * 0.057, 0.11, 'sine', 0.075, { to: mf(96 - PENTA[i % 5] + 60 - Math.floor(i / 5) * 5 - 12) * 1.5, att: 0.002 })), N(mf(48), 1.45, 0.4, 'sine', 0.2, { cut: 900 }), ...posed(1.6, 'sine', 0.14)],
  },
  silicium: { // balayage, bits en rafale, imprimante ligne par ligne ; puis l'or qui grésille et se fige
    cherry: [N(220, 0.3, 0.65, 'triangle', 0.09, { to: 1320 }), ...many(20, (i) => N(mf([84, 91, 88, 96, 86][i % 5]), 0.42 + i * 0.042, 0.03, 'square', 0.03, { cut: 5200, att: 0.002 })), ...many(8, (i) => N(mf(PENTA[i + 2]), 0.96 + i * 0.0825, 0.07, 'triangle', 0.09)), ...posed(1.62, 'square', 0.042, { cut: 4200 })],
  },
  reseau: { // la porteuse monte au satellite, le ping revient ; puis quatre impulsions qui filent
    cherry: [N(440, 0.38, 0.52, 'sine', 0.1, { to: 1760, att: 0.04 }), ...many(6, (i) => N(880 + i * 150, 0.42 + i * 0.08, 0.05, 'sine', 0.05)), N(1760, 0.92, 0.5, 'sine', 0.13), N(1760, 1.06, 0.4, 'sine', 0.05), N(1760, 1.2, 0.35, 'sine', 0.025), N(1568, 1.06, 0.5, 'sine', 0.09, { to: 523, att: 0.04 }), ...posed(1.56, 'sine', 0.16), N(mf(84), 1.87, 0.35, 'sine', 0.05), N(mf(84), 2.07, 0.3, 'sine', 0.02)],
  },
  ia: { // les six lettres chantent, la bonne reste ; puis un accord s'ajoute à chaque couche
    cherry: [...many(6, (i) => N(mf([60, 64, 79, 67, 57, 62][i]), 0.25 + i * 0.06, i === 2 ? 1.3 : 0.75, 'triangle', i === 2 ? 0.09 : 0.055, { att: 0.09, cut: 2600 })), B(0.85, 0.72, 0.13, 'bandpass', 5200, 1.2, 900), ...many(6, (i) => N(mf(PENTA[(i * 5) % 7] + 12), 0.9 + i * 0.11, 0.09, 'triangle', 0.045)), ...posed(1.6, 'triangle', 0.15)],
  },
  quantique: { // deux voix qui se croisent et battent, puis l'unisson ; puis un essaim qui se condense
    cherry: [N(392, 0.38, 1.17, 'sine', 0.1, { to: 784, att: 0.06 }), N(1175, 0.38, 1.17, 'sine', 0.075, { to: 790, att: 0.06 }), ...many(8, (i) => N(mf([91, 86, 88, 84][i % 4]), 0.5 + i * 0.13, 0.08, 'sine', 0.035)), B(1.42, 0.13, 0.12, 'highpass', 1800, 0.8, 7000), N(mf(48), 1.55, 0.5, 'sine', 0.22, { cut: 900 }), ...posed(1.55, 'sine', 0.15)],
  },
};
/** Réglage de volume, mesuré : tous les sons à la même force que « git push » dans le jeu. */
export const VOL = { git: { cherry: 1.04 }, prod: { cherry: 0.6 }, os98: { cherry: 1.16 }, zero: { cherry: 1.7 }, kernel: { cherry: 0.9 }, silicium: { cherry: 1.7 }, reseau: { cherry: 1.08 }, ia: { cherry: 1.16 }, quantique: { cherry: 0.74 } };
