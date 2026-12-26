// #638 Son d'une case dorée trouvée : la même mélodie dans tous les univers, seul le timbre change.
// Sans DOM : testé par node --test.
import type { Cue } from "./depsounds.js";

const mf = (m: number) => 440 * 2 ** ((m - 69) / 12);
/** Une note par lettre dorée trouvée dans la grille, puis l'accord de la dernière. */
export const GOLD_NOTES = [72, 74, 76, 79, 81, 84, 86, 88, 91, 93];
export const GOLD_CHORD = [72, 76, 79, 84];

interface Timbre {
  type: OscillatorType;
  /** Force de la note (les ondes riches sonnent plus fort à gain égal). */
  g: number;
  cut?: number;
  /** La note glisse vers `glide` fois sa hauteur (goutte, porteuse). */
  glide?: number;
  /** Une seconde voix, à `ratio` fois la hauteur. */
  over?: { ratio: number; g: number };
  /** Le bruit de la touche enfoncée. */
  click: { f: number; q: number; dur: number; g: number; filter?: BiquadFilterType };
}

export const GOLD_TIMBRES: Record<string, Timbre> = {
  git: { type: "triangle", g: 0.2, click: { f: 2600, q: 2, dur: 0.02, g: 0.45 } },
  prod: { type: "sine", g: 0.17, over: { ratio: 2.76, g: 0.04 }, click: { f: 1900, q: 5, dur: 0.05, g: 0.5 } }, // métal
  os98: { type: "triangle", g: 0.2, cut: 3500, over: { ratio: 2, g: 0.04 }, click: { f: 1500, q: 2, dur: 0.012, g: 0.4 } }, // souris
  zero: { type: "square", g: 0.1, cut: 3600, click: { f: 2800, q: 0.8, dur: 0.05, g: 0.16, filter: "highpass" } },
  kernel: { type: "sine", g: 0.17, glide: 1.5, click: { f: 1800, q: 3, dur: 0.014, g: 0.3 } }, // goutte
  silicium: { type: "triangle", g: 0.2, glide: 0.94, click: { f: 4200, q: 4, dur: 0.012, g: 0.4 } }, // grésillement
  reseau: { type: "sine", g: 0.16, over: { ratio: 2, g: 0.05 }, click: { f: 3200, q: 6, dur: 0.02, g: 0.2 } }, // ping
  ia: { type: "triangle", g: 0.13, cut: 2600, over: { ratio: 1.005, g: 0.075 }, click: { f: 5200, q: 1.2, dur: 0.04, g: 0.16 } }, // voix doublée
  quantique: { type: "sine", g: 0.105, over: { ratio: 1.012, g: 0.09 }, click: { f: 1800, q: 0.8, dur: 0.04, g: 0.14, filter: "highpass" } }, // battement
};

/** `rank` : combientième lettre dorée de la grille (dès 1) ; `last` ajoute l'accord. Temps en secondes. */
export function goldCues(world: string, rank: number, last: boolean, at = 0): Cue[] {
  const t = GOLD_TIMBRES[world] ?? GOLD_TIMBRES.git!;
  const note = (m: number, start: number, dur: number, g: number): Cue[] => {
    const f = mf(m);
    const voice = (ratio: number, gain: number): Cue => ({
      f: f * ratio, at: start, dur, type: t.type, g: gain,
      ...(t.cut ? { cut: t.cut } : {}),
      ...(t.glide ? { to: f * ratio * t.glide } : {}),
    });
    return t.over ? [voice(1, g), voice(t.over.ratio, (g * t.over.g) / t.g)] : [voice(1, g)];
  };
  const c = t.click;
  return [
    { noise: 1, at, dur: c.dur, g: c.g, filter: c.filter ?? "bandpass", f: c.f, q: c.q },
    ...note(GOLD_NOTES[Math.max(0, Math.min(rank, GOLD_NOTES.length) - 1)]!, at, 0.35, t.g),
    ...(last ? GOLD_CHORD.flatMap((m, i) => note(m, at + 0.28 + i * 0.05, 0.9, t.g * 0.55)) : []),
  ];
}
