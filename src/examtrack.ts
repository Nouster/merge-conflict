// #800 Musique des examens : le moteur (Web Audio) qui joue la partition de examtrackcore.ts.
// Le chœur enregistré est chargé à l'ouverture d'un examen, dans un fichier à part.
import { BPM, CUTOFF, DIP_CUT, DIP_SEC, ENTRY, VOLUME, cutoffOf, playEntry, playStep, stepSec, type ExamBand } from "./examtrackcore";
import type { Synth } from "./tracks";

/** Où en est l'examen : la couche (0 à 4) et l'urgence du chrono (0 à 1). */
export type ExamState = () => { layer: number; h: number };
type Choir = [note: number, buffer: AudioBuffer][];

let file: Promise<[number, string][]> | null = null;
let decoded: Choir | null = null;

/** Télécharge le chœur ; un échec sera retenté au prochain examen. */
export function fetchChoir() {
  return (file ??= import("./examchoir").then(
    (m) => m.CHOIR,
    (e) => {
      file = null;
      throw e;
    },
  ));
}

export async function loadChoir(c: AudioContext): Promise<Choir> {
  if (decoded) return decoded;
  const list = await fetchChoir();
  return (decoded = await Promise.all(
    // la forme à rappels : les anciens Safari ne rendent pas de promesse
    list.map(([m, b]) => new Promise<[number, AudioBuffer]>((ok, ko) => void c.decodeAudioData(Uint8Array.from(atob(b), (x) => x.charCodeAt(0)).buffer, (a) => ok([m, a]), ko))),
  ));
}

export class ExamTrack {
  private readonly g: GainNode;
  private readonly tone: BiquadFilterNode;
  private readonly wow: OscillatorNode;
  private readonly timer: number;
  private step = 0;
  private next: number;
  private dipUntil = 0;
  /** Ce qui s'entend, pour le journal des sons. */
  readonly now = { level: 0, bpm: BPM, cutoff: CUTOFF };

  constructor(private c: AudioContext, out: AudioNode, private synth: Synth, private choir: Choir, private read: ExamState, private onStep: () => void) {
    const t = c.currentTime;
    const g = (this.g = c.createGain()), tone = (this.tone = c.createBiquadFilter()), d = c.createDelay(0.05), depth = c.createGain();
    // Pleurage de bande léger : la hauteur flotte à peine
    const wow = (this.wow = c.createOscillator());
    g.gain.value = VOLUME;
    tone.type = "lowpass";
    tone.frequency.value = CUTOFF;
    d.delayTime.value = 0.004;
    wow.frequency.value = 0.55;
    depth.gain.value = 0.0007;
    wow.connect(depth).connect(d.delayTime);
    wow.start();
    g.connect(tone).connect(d).connect(out);
    playEntry(this.band, t + 0.05);
    this.next = t + 0.05 + ENTRY;
    this.timer = window.setInterval(() => this.schedule(), 40);
  }

  private band: ExamBand = {
    sing: (n, t, d, g, a, r) => {
      const [z, b] = this.choir.reduce((p, q) => (Math.abs(q[0] - n) < Math.abs(p[0] - n) ? q : p));
      const s = this.c.createBufferSource(), v = this.c.createGain();
      s.buffer = b;
      s.playbackRate.value = 2 ** ((n - z) / 12);
      const fin = Math.max(a + 0.02, Math.min(d, b.duration / s.playbackRate.value - r));
      v.gain.setValueAtTime(0.0001, t);
      v.gain.linearRampToValueAtTime(g, t + a);
      v.gain.setValueAtTime(g, t + fin);
      v.gain.linearRampToValueAtTime(0.0001, t + fin + r);
      s.connect(v).connect(this.g);
      s.start(t);
      s.stop(t + fin + r + 0.02);
    },
    tone: (n, t, d, type, g, cut, att) => this.synth.note(this.g, this.synth.mf(n), t, d, type, g, cut, att),
    hit: (t, d, g, type, f) => this.synth.hit(this.g, t, d, g, type, f),
    thump: (f, t, d, type, g, cut, att) => this.synth.note(this.g, f, t, d, type, g, cut, att),
  };

  private schedule() {
    while (this.next < this.c.currentTime + 0.2) {
      const { layer, h } = this.read();
      const sp = stepSec(layer, h);
      playStep(this.band, this.step, this.next, sp, layer, h);
      this.next += sp;
      this.step++;
      this.now.level = layer;
      this.now.bpm = Math.round(60 / sp / 6);
      this.now.cutoff = Math.round(cutoffOf(layer));
      if (this.c.currentTime > this.dipUntil) this.tone.frequency.setTargetAtTime(cutoffOf(layer), this.c.currentTime, 0.3);
      this.onStep();
    }
  }

  /** Mot faux : le son s'étouffe un instant, puis se rouvre. */
  dip() {
    const t = this.c.currentTime, f = this.tone.frequency;
    this.dipUntil = t + DIP_SEC;
    f.cancelScheduledValues(t);
    f.setTargetAtTime(DIP_CUT, t, 0.08);
    f.setTargetAtTime(cutoffOf(this.now.level), this.dipUntil, 0.3);
  }

  /** S'efface en `sec` secondes, puis se débranche. */
  stop(sec: number) {
    window.clearInterval(this.timer);
    const t = this.c.currentTime;
    this.g.gain.cancelScheduledValues(t);
    this.g.gain.setValueAtTime(this.g.gain.value, t);
    this.g.gain.linearRampToValueAtTime(0, t + sec);
    window.setTimeout(() => {
      this.g.disconnect();
      this.wow.stop();
    }, sec * 1000 + 100);
  }
}
