// #800 Musique des examens « Chœur de minuit » : la partition et ses règles, sans navigateur (testées par node --test).
// 6/8, des voix qui fredonnent, des claquements de doigts ; notes de do majeur seulement (gamme des récompenses).

/** Les instruments que la partition demande (examtrack.ts les joue). Les hauteurs sont des notes MIDI. */
export interface ExamBand {
  /** Une note du chœur enregistré : tenue `d` s, attaque `a`, extinction `r`. */
  sing(note: number, t: number, d: number, g: number, a: number, r: number): void;
  /** Une note de synthèse. */
  tone(note: number, t: number, d: number, type: "sine" | "triangle", g: number, cut: number, att: number): void;
  /** Un souffle bref filtré (claquement de doigts, cliquetis). */
  hit(t: number, d: number, g: number, type: "bandpass" | "highpass", f: number): void;
  /** Le pouls des dernières secondes : fréquences fixes, ce n'est pas une note. */
  thump(f: number, t: number, d: number, type: "sine" | "triangle", g: number, cut: number, att: number): void;
}

export const BPM = 58;
/** Pas par temps. */
const STEPS = 6;
export const VOLUME = 0.5;
export const CUTOFF = 3600;
/** Filtre pendant un mot faux, et sa durée (s). */
export const DIP_CUT = 420;
export const DIP_SEC = 0.7;
/** La signature seule, sur le silence, puis la piste (s). */
export const ENTRY = 2.6;
/** La signature de l'examen : la, do, ré, sol. Elle ouvre l'examen et revient au dernier mot. */
export const SIGNATURE = [69, 72, 74, 79];
/** Le dernier mot : percussions coupées, la signature en notes longues. */
export const LAST = 4;

/** La couche : part des mots trouvés (sous 25 %, 50 %, 75 %, au-delà), puis le dernier mot. */
export const layerOf = (found: number, total: number) => (found >= total - 1 ? LAST : Math.min(3, Math.floor((found / total) * 4)));
/** « Un seul commit » : part des cases remplies, justes ou non ; jamais de « dernier mot ». */
export const fillLayer = (filled: number, cells: number) => Math.min(3, Math.floor((filled / cells) * 4));

/** Urgence du chrono (0 à 1) : à partir de `from` secondes, entière à `full`. */
export function urgency(rem: number | null, from = 30, full = 10): number {
  if (rem === null || rem > from) return 0;
  return Math.max(0.05, Math.min(1, (from - rem) / (from - full)));
}

/** Durée d'un pas (s) : +2 % par couche, jusqu'à +18 % quand le chrono presse. */
export const stepSec = (layer: number, h: number) => 60 / (BPM * (1 + Math.min(layer, 3) * 0.02 + h * 0.18)) / STEPS;

/** Le passe-bas s'ouvre avec la couche. */
export const cutoffOf = (layer: number) => CUTOFF * (1 + Math.min(layer, 3) * 0.15);

const snap = (y: ExamBand, t: number, g: number) => {
  y.hit(t, 0.05, g, "bandpass", 2100);
  y.hit(t + 0.012, 0.07, g * 0.6, "bandpass", 1300);
};
/** Sous 30 s : le pouls, doux mais audible sur un téléphone. */
function pulse(y: ExamBand, t: number, h: number) {
  for (const [dt, g] of [[0, 0.34], [0.17, 0.2]]) {
    y.thump(66, t + dt, 0.15, "sine", g * (0.5 + h / 2), 8000, 0.005);
    y.thump(200, t + dt, 0.08, "triangle", g * 0.45 * (0.5 + h / 2), 1000, 0.003);
  }
}

const CHORDS = [[57, 64, 69], [57, 60, 65], [55, 60, 64], [55, 62, 67]];
const ROOTS = [45, 41, 48, 43];
const MELODY: Record<number, number>[] = [{ 0: 76, 6: 74, 10: 72 }, { 0: 72, 6: 69 }, { 0: 67, 4: 72, 6: 76 }, { 0: 74 }, { 0: 76, 6: 79, 10: 76 }, { 0: 77, 6: 72 }, { 0: 76, 4: 74, 6: 72 }, { 0: 71, 6: 74 }];

/** Un pas de la piste : `s` compte depuis le début, `sp` est la durée d'un pas, `h` l'urgence. */
export function playStep(y: ExamBand, s: number, t: number, sp: number, layer: number, h: number) {
  const i = s % 12, bar = Math.floor(s / 12), c = CHORDS[bar % 4], r = ROOTS[bar % 4], T = sp * 12;
  if (h && i % 6 === 0) pulse(y, t, h);
  if (i === 0) {
    c.forEach((n) => y.sing(n, t, T * 0.97, layer >= LAST ? 0.11 : 0.15, 0.12, 0.3));
    y.tone(r, t, sp * 9, "sine", 0.1, 900, 0.03);
    y.tone(r + 12, t, sp * 6, "triangle", 0.035, 900, 0.03);
  }
  if (layer >= LAST) {
    if (i % 6 === 0) y.sing(SIGNATURE[(bar % 2) * 2 + i / 6], t, sp * 9, 0.3, 0.05, 0.4);
    return;
  }
  if (i === 6) snap(y, t, 0.16);
  if (layer >= 1) {
    const n = MELODY[bar % 8][i];
    if (n) y.sing(n, t, sp * 6, 0.24, 0.04, 0.25);
  }
  if (layer >= 2 && i % 2 === 0) y.hit(t, 0.035, i % 6 === 0 ? 0.04 : 0.022, "highpass", 6500);
  if (layer >= 2 && (i === 4 || i === 10)) y.tone(r + 12, t, sp * 2, "sine", 0.08, 900, 0.01);
  if (layer >= 3) {
    if (i === 10) snap(y, t, 0.09);
    if (i % 4 === 2) y.sing(c[(i >> 2) % 3] + 12, t, sp * 2.4, 0.14, 0.03, 0.12);
  }
}

/** L'entrée : la signature, puis un accord sur sa dernière note. */
export function playEntry(y: ExamBand, t: number) {
  SIGNATURE.forEach((n, k) => y.sing(n, t + k * 0.38, k === 3 ? 1.3 : 0.5, 0.38, 0.03, 0.35));
  [50, 57, 62].forEach((n) => y.sing(n, t + 1.14, 1.3, 0.16, 0.08, 0.35));
}
