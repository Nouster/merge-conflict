export interface Cue {
  at: number;
  dur: number;
  g: number;
  f: number;
  to?: number;
  type?: OscillatorType;
  cut?: number;
  att?: number;
  noise?: 1;
  filter?: BiquadFilterType;
  q?: number;
  /** Signature d'arrivée. */
  end?: 1;
}
export const SOUNDS: Record<string, { cherry: Cue[]; gold: Cue[] }>;
export const VOL: Record<string, { cherry: number; gold: number }>;
