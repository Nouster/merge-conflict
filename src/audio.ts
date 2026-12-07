// Son du jeu, entièrement généré dans le navigateur (Web Audio) : aucun fichier audio.
// - Ambiance « Lo-fi nocturne » dont le tempo et les instruments suivent le combo.
// - Effets dans l'univers du dev : git push, cloche du terminal, disque dur, modem…
// #203 Activé par défaut ; le bouton 🔊 / 🔇 coupe tout sans toucher aux réglages Ambiance / Effets.
import { IS_DEVELOP } from "./env";
import { goldStep } from "./fx";
import { migrateSound, SOUND_DEFAULTS, type SoundSettings } from "./soundcore";
import { eighth, incidentBpm, incidentCutoff, incidentStep, plan } from "./incidentcore";

export type { SoundSettings } from "./soundcore";

const KEY = IS_DEVELOP ? "merge-conflict:develop:sound:v1" : "merge-conflict:sound:v1";
const MASTER = 0.5;

export type SoundEvent = "type" | "erase" | "pipe" | "ok" | "fail" | "err" | "up" | "brk" | "dbg" | "merge" | "end" | "checks" | "promo"
  // #173 Hotfix : pager, compte à rebours, mot juste ou faux, battement de cœur, flash, victoire, rollback
  | "pager" | "tick" | "go" | "hit" | "miss" | "beat" | "flash" | "win" | "lose"
  // #203 son remis
  | "toggle";

/** Paliers de l'ambiance : tempo croissant avec le combo (×1 → ×3). */
export const MUSIC_LEVELS = [72, 84, 98, 112, 128];

class Sound {
  settings: SoundSettings = this.load();
  /** Journal des derniers sons demandés (utilisé par les tests de bout en bout). */
  readonly log: {
    events: SoundEvent[];
    music: { playing: boolean; level: number; crashes: number; mode: "lofi" | "incident" | null; bpm: number; cutoff: number };
    muted: boolean;
    unlocked: boolean;
  } = {
    events: [],
    music: { playing: false, level: 0, crashes: 0, mode: null, bpm: 0, cutoff: 0 },
    muted: false,
    unlocked: false,
  };

  private ctx: AudioContext | null = null;
  private master!: GainNode;
  private musicBus!: GainNode;
  private musicTone!: BiquadFilterNode;
  private sfxBus!: GainNode;
  private noise!: AudioBuffer;
  private timer = 0;
  private crackle: AudioBufferSourceNode | null = null;
  private next = 0;
  private step = 0;
  private bpm = 72;
  private level = 0;
  private crashing = false;
  private listeners = new Set<() => void>();

  constructor() {
    document.addEventListener("visibilitychange", () => {
      if (!this.ctx) return;
      if (document.hidden) void this.ctx.suspend();
      else if (this.settings.ambiance || this.settings.effets) void this.ctx.resume();
    });
    this.log.muted = this.settings.muted;
  }

  // ── Réglages

  private load(): SoundSettings {
    try {
      const raw = localStorage.getItem(KEY);
      return raw === null ? { ...SOUND_DEFAULTS } : migrateSound(JSON.parse(raw));
    } catch {
      return { ...SOUND_DEFAULTS };
    }
  }

  set(patch: Partial<SoundSettings>) {
    const before = this.settings;
    this.settings = { ...this.settings, ...patch };
    try {
      localStorage.setItem(KEY, JSON.stringify(this.settings));
    } catch {
      /* navigation privée */
    }
    if (this.log.unlocked && (this.settings.ambiance || this.settings.effets)) this.audio();
    if (before.ambiance && !this.settings.ambiance) this.stopMusic();
    if (before.muted !== this.settings.muted) this.applyMute();
    this.log.muted = this.settings.muted;
    this.listeners.forEach((fn) => fn());
  }

  /** Bouton 🔊 / 🔇 : tout couper ou tout remettre, sans toucher à Ambiance / Effets. */
  toggleMute() {
    this.set({ muted: !this.settings.muted });
    if (!this.settings.muted) this.sfx("toggle");
  }

  private applyMute() {
    if (!this.ctx) return;
    this.master.gain.setTargetAtTime(this.settings.muted ? 0 : MASTER, this.ctx.currentTime, 0.03);
  }

  /**
   * Premier geste du joueur (n'importe où, intro comprise) : le navigateur autorise enfin le son.
   * La musique, elle, ne part que sur une grille (startMusic).
   */
  unlock() {
    const first = !this.log.unlocked;
    this.log.unlocked = true;
    if (!this.settings.ambiance && !this.settings.effets) return;
    this.audio();
    if (first && this.wantMusic) this.startMusic();
    // #204 Hotfix repris après un rechargement : la musique d'incident attendait ce geste
    if (first && this.incBeat && !this.incTimer) this.startIncident(this.incRem, this.incBeat);
  }

  /** Une grille est ouverte : la musique doit jouer dès que le son est autorisé. */
  private wantMusic = false;

  onChange(fn: () => void) {
    this.listeners.add(fn);
    return () => this.listeners.delete(fn);
  }

  // ── Moteur

  /** Crée le contexte audio (uniquement après un geste du joueur, sinon le navigateur le bloque). */
  private audio(): AudioContext | null {
    try {
      if (!this.ctx) {
        // Sur iPhone : respecter le bouton silencieux (son « d'ambiance », pas de « lecture »)
        const nav = navigator as Navigator & { audioSession?: { type: string } };
        if (nav.audioSession) nav.audioSession.type = "ambient";
        const AC = window.AudioContext ?? (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
        const c = (this.ctx = new AC());
        const comp = c.createDynamicsCompressor();
        this.master = c.createGain();
        this.master.gain.value = this.settings.muted ? 0 : MASTER;
        this.master.connect(comp);
        comp.connect(c.destination);
        this.musicBus = c.createGain();
        this.musicBus.gain.value = 0.4; // la musique reste sous les effets
        this.musicTone = c.createBiquadFilter();
        this.musicTone.type = "lowpass";
        this.musicTone.frequency.value = 2200;
        this.musicBus.connect(this.musicTone);
        this.musicTone.connect(this.master);
        this.sfxBus = c.createGain();
        this.sfxBus.gain.value = 0.9;
        this.sfxBus.connect(this.master);
        const len = c.sampleRate;
        this.noise = c.createBuffer(1, len, c.sampleRate);
        const d = this.noise.getChannelData(0);
        for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
      }
      if (this.ctx.state === "suspended" && !document.hidden) void this.ctx.resume();
      return this.ctx;
    } catch {
      return null;
    }
  }

  private mf = (m: number) => 440 * Math.pow(2, (m - 69) / 12);

  private note(bus: AudioNode, f: number, t: number, dur: number, type: OscillatorType, g: number, cut = 8000, att = 0.005, f2?: number) {
    const c = this.ctx!, o = c.createOscillator(), v = c.createGain(), lp = c.createBiquadFilter();
    o.type = type;
    o.frequency.setValueAtTime(f, t);
    if (f2) o.frequency.exponentialRampToValueAtTime(f2, t + dur);
    lp.type = "lowpass";
    lp.frequency.value = cut;
    v.gain.setValueAtTime(0.0001, t);
    v.gain.linearRampToValueAtTime(g, t + att);
    v.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(lp).connect(v).connect(bus);
    o.start(t);
    o.stop(t + dur + 0.05);
  }

  /** Son carré à volume constant, comme le petit haut-parleur d'un PC. */
  private beep(f: number, t: number, dur: number, g: number) {
    const c = this.ctx!, o = c.createOscillator(), v = c.createGain(), lp = c.createBiquadFilter();
    o.type = "square";
    o.frequency.value = f;
    lp.type = "lowpass";
    lp.frequency.value = 3500;
    v.gain.setValueAtTime(0.0001, t);
    v.gain.linearRampToValueAtTime(g, t + 0.004);
    v.gain.setValueAtTime(g, t + dur - 0.01);
    v.gain.linearRampToValueAtTime(0.0001, t + dur);
    o.connect(lp).connect(v).connect(this.sfxBus);
    o.start(t);
    o.stop(t + dur + 0.02);
  }

  private hit(bus: AudioNode, t: number, dur: number, g: number, type: BiquadFilterType, f: number, q = 0.8, f2?: number) {
    const c = this.ctx!, s = c.createBufferSource(), fl = c.createBiquadFilter(), v = c.createGain();
    s.buffer = this.noise;
    fl.type = type;
    fl.frequency.setValueAtTime(f, t);
    fl.Q.value = q;
    if (f2) fl.frequency.exponentialRampToValueAtTime(f2, t + dur);
    v.gain.setValueAtTime(g, t);
    v.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    s.connect(fl).connect(v).connect(bus);
    s.start(t, Math.random() * 0.5);
    s.stop(t + dur + 0.02);
  }

  private bell(f: number, t: number, g: number, dur: number) {
    const b = this.sfxBus;
    this.note(b, f, t, dur, "sine", g);
    this.note(b, f * 2.01, t, dur * 0.6, "sine", g * 0.3);
    this.note(b, f * 3.02, t, dur * 0.3, "sine", g * 0.12);
  }

  // ── Effets

  /** Joue un effet dans `delay` ms (pour le caler sur une animation). */
  sfx(ev: SoundEvent, delay = 0, arg = 0) {
    if (!this.settings.effets) return;
    this.log.events.push(ev);
    if (this.log.events.length > 200) this.log.events.shift();
    const c = this.audio();
    if (!c) return;
    const t = c.currentTime + 0.01 + delay / 1000;
    const b = this.sfxBus;
    switch (ev) {
      case "type": // clic doux
        this.note(b, 900 + Math.random() * 60, t, 0.03, "sine", 0.12);
        break;
      case "erase":
        this.hit(b, t, 0.05, 0.3, "lowpass", 700);
        break;
      case "pipe": {
        // disque dur qui travaille : petits grattements + choc de la tête de lecture
        const n = 2 + Math.floor(Math.random() * 3);
        for (let k = 0; k < n; k++) this.hit(b, t + k * 0.018 + Math.random() * 0.01, 0.012, 0.22, "bandpass", 3000 + Math.random() * 1500, 4);
        this.note(b, 90, t, 0.03, "sine", 0.06);
        break;
      }
      case "ok": {
        // git push : souffle qui monte, puis « ding » (plus aigu avec le combo)
        const up = [0, 0, 2, 4, 5, 7][Math.min(arg, 5)];
        this.hit(b, t, 0.32, 0.25, "bandpass", 350, 1.5, 5000);
        this.bell(this.mf(88 + up), t + 0.3, 0.09, 0.7);
        break;
      }
      case "fail": // bips de panne au démarrage d'un PC : un long, deux courts
        this.beep(880, t, 0.5, 0.05);
        this.beep(880, t + 0.62, 0.13, 0.05);
        this.beep(880, t + 0.85, 0.13, 0.05);
        break;
      case "err": // cloche du terminal
        this.beep(750, t, 0.14, 0.06);
        break;
      case "up": {
        // barre de progression : tics qui accélèrent, puis une petite validation
        let d = 0;
        for (let k = 0; k < 10; k++) {
          this.note(b, 2200 + arg * 200, t + d, 0.012, "square", 0.025, 5000);
          d += 0.06 - k * 0.0045;
        }
        this.note(b, this.mf(84 + arg * 2), t + d + 0.02, 0.12, "sine", 0.08);
        break;
      }
      case "brk": // plantage qui grésille
        for (let k = 0; k < 22; k++) {
          this.note(b, 80 + Math.random() * 1800, t + k * 0.022, 0.03, Math.random() < 0.5 ? "square" : "sawtooth", 0.05 * (1 - k / 26), 4000);
          if (k % 3 === 0) this.hit(b, t + k * 0.022, 0.02, 0.1, "bandpass", 1000 + Math.random() * 3000, 3);
        }
        break;
      case "dbg": // point d'arrêt : le son ralentit et se fige
        this.hit(b, t, 0.015, 0.2, "highpass", 4000);
        this.note(b, 660, t + 0.02, 0.5, "triangle", 0.1, 3000, 0.005, 140);
        this.note(b, 990, t + 0.02, 0.45, "sine", 0.04, 3000, 0.005, 210);
        break;
      case "merge": {
        // modem 56k (≈ 1 s) puis jingle
        [[697, 1209], [770, 1336], [852, 1477]].forEach(([a, z], k) => {
          this.note(b, a, t + k * 0.09, 0.07, "sine", 0.05);
          this.note(b, z, t + k * 0.09, 0.07, "sine", 0.05);
        });
        this.note(b, 2100, t + 0.35, 0.25, "sine", 0.04);
        for (let k = 0; k < 6; k++) this.note(b, k % 2 ? 1300 : 2400, t + 0.6 + k * 0.05, 0.05, "square", 0.02, 4000);
        this.hit(b, t + 0.9, 0.35, 0.07, "bandpass", 1800, 1);
        [72, 76, 79, 83, 84].forEach((m, k) => this.note(b, this.mf(m), t + 1.35 + k * 0.08, 0.35, "triangle", 0.08, 4000));
        break;
      }
      case "checks": {
        // « All checks have passed » : accord majeur, puis un tintement par case dorée (arg = nombre de cases)
        [72, 76, 79].forEach((m, k) => this.note(b, this.mf(m), t + k * 0.04, 0.55, "triangle", 0.06, 4000));
        const n = Math.max(1, arg), st = goldStep(n) / 1000;
        for (let k = 0; k < n; k++) this.bell(this.mf(84 + [0, 2, 4, 7, 9, 12][k % 6]), t + 0.5 + k * st, 0.045, 0.4);
        break;
      }
      case "promo": {
        // #170 promotion : petite fanfare montante, puis une cloche
        [67, 72, 76, 79].forEach((m, k) => this.note(b, this.mf(m), t + k * 0.09, 0.3, "triangle", 0.07, 4000));
        this.bell(this.mf(84), t + 0.42, 0.1, 0.9);
        this.bell(this.mf(91), t + 0.6, 0.05, 0.8);
        break;
      }
      case "pager": // bip-bip-bip de pager, deux fois
        [0, 0.16, 0.32, 0.7, 0.86, 1.02].forEach((d) => this.note(b, 1760, t + d, 0.1, "square", 0.05, 6000));
        break;
      case "tick": // compte à rebours
        this.note(b, 880, t, 0.08, "square", 0.05, 5000);
        break;
      case "go": // git checkout -b hotfix
        this.note(b, 1320, t, 0.12, "square", 0.06, 6000);
        this.note(b, 1760, t + 0.1, 0.18, "square", 0.06, 6000);
        break;
      case "hit": // mot juste : +10 s
        this.note(b, 660, t, 0.12, "triangle", 0.12);
        this.note(b, 990, t + 0.07, 0.16, "triangle", 0.1);
        break;
      case "miss": // erreur : −5 s, bourdonnement grave
        this.note(b, 130, t, 0.25, "sawtooth", 0.07, 1200);
        break;
      case "beat": // battement de cœur, sous 30 s
        this.note(b, 62, t, 0.14, "sine", 0.35);
        this.note(b, 55, t + 0.16, 0.12, "sine", 0.25);
        break;
      case "flash":
        this.note(b, 1046, t, 0.1, "triangle", 0.09);
        break;
      case "toggle": // son remis : un petit « tic »
        this.note(b, 1320, t, 0.06, "triangle", 0.05);
        break;
      case "win": // #204 après la coupure nette : un accord Cmaj9 qui se résout
        [60, 64, 67, 71, 74].forEach((m, k) => this.note(b, this.mf(m), t + 0.4 + k * 0.06, 2.6, "triangle", 0.05, 3000, 0.15));
        this.note(b, this.mf(84), t + 0.9, 1.2, "sine", 0.03, 6000, 0.01);
        break;
      case "lose": {
        // #204 rollback : « power down », de 220 à 28 Hz, puis le déclic
        const c2 = this.ctx!, o = c2.createOscillator(), f = c2.createBiquadFilter(), g = c2.createGain(), t0 = t + 0.4;
        o.type = "sawtooth";
        o.frequency.setValueAtTime(220, t0);
        o.frequency.exponentialRampToValueAtTime(28, t0 + 1.4);
        f.type = "lowpass";
        f.frequency.setValueAtTime(3000, t0);
        f.frequency.exponentialRampToValueAtTime(80, t0 + 1.4);
        g.gain.setValueAtTime(0.0001, t0);
        g.gain.linearRampToValueAtTime(0.1, t0 + 0.03);
        g.gain.exponentialRampToValueAtTime(0.0001, t0 + 1.5);
        o.connect(f).connect(g).connect(b);
        o.start(t0);
        o.stop(t0 + 1.6);
        this.hit(b, t0 + 1.5, 0.04, 0.08, "highpass", 600);
        break;
      }
      case "end": {
        // terminal, bip de démarrage réussi, puis une note par étoile
        for (let k = 0; k < 14; k++) this.note(b, 900 + Math.random() * 60, t + k * 0.05, 0.03, "sine", 0.1);
        this.beep(1000, t + 1, 0.16, 0.05);
        const stars = Math.max(1, Math.min(3, arg || 3));
        [76, 79, 84].slice(0, stars).forEach((m, k) => this.bell(this.mf(m), t + 1.45 + k * 0.3, 0.1, 0.7));
        break;
      }
    }
  }

  // ── Ambiance

  startMusic() {
    this.wantMusic = true;
    if (!this.settings.ambiance || this.timer || !this.log.unlocked) return;
    const c = this.audio();
    if (!c) return;
    this.crackle = c.createBufferSource();
    this.crackle.buffer = this.noise;
    this.crackle.loop = true;
    const bp = c.createBiquadFilter();
    bp.type = "bandpass";
    bp.frequency.value = 2500;
    bp.Q.value = 0.5;
    const g = c.createGain();
    g.gain.value = 0.012;
    this.crackle.connect(bp).connect(g).connect(this.musicBus);
    this.crackle.start();
    this.step = 0;
    this.bpm = MUSIC_LEVELS[this.level];
    this.next = c.currentTime + 0.08;
    this.timer = window.setInterval(() => this.schedule(), 40);
    this.log.music.playing = true;
    this.log.music.mode = "lofi";
  }

  /** On quitte la grille : plus de musique, même au prochain geste. */
  leaveMusic() {
    this.wantMusic = false;
    this.stopMusic();
  }

  stopMusic() {
    clearInterval(this.timer);
    this.timer = 0;
    try {
      this.crackle?.stop();
    } catch {
      /* déjà arrêté */
    }
    this.crackle = null;
    this.log.music.playing = false;
    this.log.music.mode = null;
  }

  /** Palier de combo : 0 (×1) à 4 (×3). Le tempo y glisse progressivement. */
  setLevel(level: number) {
    this.level = Math.max(0, Math.min(MUSIC_LEVELS.length - 1, level));
    this.log.music.level = this.level;
  }

  /** Combo cassé : la musique « décroche » (son étouffé, glissando grave) puis repart à ×1. */
  crash() {
    this.level = 0;
    this.log.music.level = 0;
    if (!this.timer || !this.ctx) return;
    this.log.music.crashes++;
    const c = this.ctx, now = c.currentTime;
    this.crashing = true;
    const f = this.musicTone.frequency;
    f.cancelScheduledValues(now);
    f.setValueAtTime(f.value, now);
    f.exponentialRampToValueAtTime(180, now + 0.35);
    f.exponentialRampToValueAtTime(2200, now + 1.6);
    window.setTimeout(() => (this.crashing = false), 1700);
    this.note(this.musicBus, 220, now, 0.5, "sawtooth", 0.08, 8000, 0.005, 55);
    this.bpm = MUSIC_LEVELS[0];
    this.next = now + 0.5;
  }

  // ── #204 Musique d'incident (Hotfix)

  private incTimer = 0;
  private incNext = 0;
  private incStep = 0;
  private incRem: () => number = () => 60;
  private incBeat: ((beat: number, ms: number) => void) | null = null;
  private beatTimers: number[] = [];

  /** La musique d'incident joue (même coupée par le bouton 🔊 : les gyrophares restent sur le temps). */
  get incidentPlaying() {
    return this.incTimer !== 0;
  }

  /**
   * Remplace le lo-fi pendant un Hotfix. `rem` donne le temps restant (lu à chaque croche) ;
   * `onBeat` est appelé sur chaque temps, calé sur le son.
   */
  startIncident(rem: () => number, onBeat: (beat: number, ms: number) => void) {
    this.stopIncident();
    this.stopMusic();
    this.wantMusic = false;
    this.incRem = rem;
    this.incBeat = onBeat;
    if (!this.settings.ambiance || !this.log.unlocked) return;
    const c = this.audio();
    if (!c) return;
    const now = c.currentTime;
    this.musicTone.frequency.cancelScheduledValues(now);
    this.musicTone.frequency.setValueAtTime(incidentCutoff(rem()), now);
    this.musicBus.gain.cancelScheduledValues(now);
    this.musicBus.gain.setValueAtTime(0.5, now);
    this.incNext = now + 0.08;
    this.incStep = 0;
    this.incTimer = window.setInterval(() => this.scheduleIncident(), 25);
    this.log.music.playing = true;
    this.log.music.mode = "incident";
  }

  /** Coupure nette : plus rien sur le bus musique. */
  stopIncident() {
    window.clearInterval(this.incTimer);
    this.incTimer = 0;
    this.beatTimers.forEach((id) => window.clearTimeout(id));
    this.beatTimers = [];
    this.incBeat = null;
    if (this.ctx && this.log.music.mode === "incident") {
      const t = this.ctx.currentTime;
      this.musicBus.gain.cancelScheduledValues(t);
      this.musicBus.gain.setValueAtTime(0, t);
      this.musicBus.gain.setValueAtTime(0.4, t + 0.35); // prêt pour le lo-fi suivant, après la fin des notes en cours
      this.musicTone.frequency.setValueAtTime(2200, t);
      this.log.music.playing = false;
      this.log.music.mode = null;
    }
  }

  private scheduleIncident() {
    const c = this.ctx;
    if (!c) return;
    const rem = this.incRem();
    this.musicTone.frequency.setTargetAtTime(incidentCutoff(rem), c.currentTime, 0.3);
    // Le temps restant à l'instant t (le chrono avance d'une seconde par seconde)
    const remAt = (t: number) => rem - (t - c.currentTime);
    const p = plan(this.incNext, this.incStep, c.currentTime + 0.12, remAt);
    for (const st of p.steps) {
      this.incidentNotes(st.t, st.s, st.rem);
      if (st.s % 2 === 0 && this.incBeat) {
        const beatMs = 60000 / incidentBpm(st.rem);
        const cb = this.incBeat, beat = st.s / 2;
        const id = window.setTimeout(() => {
          this.beatTimers = this.beatTimers.filter((x) => x !== id);
          cb(beat, beatMs);
        }, Math.max(0, (st.t - c.currentTime) * 1000));
        this.beatTimers.push(id);
      }
    }
    this.incNext = p.next;
    this.incStep = p.step;
    this.log.music.bpm = Math.round(incidentBpm(rem));
    this.log.music.cutoff = incidentCutoff(rem);
  }

  private incidentNotes(t: number, s: number, rem: number) {
    const b = this.musicBus, sd = eighth(rem);
    const bass = [28, 28, 28, 31, 28, 28, 26, 28][s % 8];
    for (const v of incidentStep(s, rem)) {
      if (v === "bass") this.note(b, this.mf(bass), t, sd * 0.9, "sawtooth", rem <= 10 ? 0.07 : 0.1, 6000, 0.004);
      if (v === "octave") this.note(b, this.mf(bass + 24), t, sd * 0.5, "square", 0.025, 6000);
      if (v === "click") this.hit(b, t + Math.random() * sd * 0.5, 0.012, 0.09, "highpass", 3500);
      if (v === "ping") {
        this.note(b, 1320, t, 0.3, "sine", 0.03, 5000, 0.005);
        this.note(b, 1320, t + 0.18, 0.25, "sine", 0.01, 5000);
      }
      if (v === "alarm") {
        this.note(b, 880, t, 0.55, "triangle", 0.035, 1500, 0.12);
        this.note(b, 660, t + 0.6, 0.55, "triangle", 0.035, 1500, 0.12);
      }
      if (v === "heart") {
        this.note(b, 62, t, 0.14, "sine", 0.35);
        this.note(b, 55, t + 0.16, 0.12, "sine", 0.25);
      }
    }
  }

  private schedule() {
    const c = this.ctx!;
    const target = MUSIC_LEVELS[this.level];
    while (this.next < c.currentTime + 0.2) {
      this.bpm += Math.sign(target - this.bpm) * Math.min(Math.abs(target - this.bpm), 1.5);
      const sp = 60 / this.bpm / 4;
      this.bar16(this.step, this.next, sp, this.level);
      this.next += sp;
      this.step++;
    }
    if (!this.crashing) this.musicTone.frequency.setTargetAtTime(2200 + this.level * 1500, c.currentTime, 0.3);
  }

  /** Une double-croche du lo-fi ; les instruments s'ajoutent avec le palier L. */
  private bar16(s: number, t: number, sp: number, L: number) {
    const m = this.musicBus;
    const chords = [[57, 60, 64, 67], [50, 53, 57, 60], [55, 59, 62, 65], [48, 52, 55, 59]];
    const bass = [45, 38, 43, 36];
    const bar = Math.floor(s / 16) % 4, i = s % 16, ch = chords[bar];
    if (i === 0) ch.forEach((n, k) => this.note(m, this.mf(n), t + k * 0.02, sp * 15, "triangle", 0.05, 1100 + L * 400, 0.06));
    if (L >= 3 && i === 8) ch.forEach((n) => this.note(m, this.mf(n), t, sp * 7, "triangle", 0.03, 2400, 0.02));
    if (i === 0 || i === 10 || (L >= 3 && i === 8) || (L >= 4 && i === 14)) this.kick(t, 0.5);
    if (i === 4 || i === 12) this.hit(m, t, 0.18, 0.12 + L * 0.02, "bandpass", 1800);
    if (L >= 4 && i >= 13) this.hit(m, t, 0.08, 0.07 + (i - 13) * 0.03, "bandpass", 2200);
    const hat = L >= 3 ? true : L >= 1 ? i % 2 === 0 : i % 4 === 2;
    if (hat) this.hit(m, t, 0.04, L >= 3 ? 0.05 : 0.04, "highpass", 7500);
    if (L >= 2 && (i === 0 || i === 6 || i === 8 || i === 11)) this.note(m, this.mf(bass[bar]), t, sp * 2.5, "sine", 0.22, 600);
    if (L >= 2 && [2, 5, 9, 13].includes(i)) this.note(m, this.mf(ch[[2, 5, 9, 13].indexOf(i)] + 12), t, sp * 2.5, "sine", 0.06, 3000);
    if (L >= 4) this.note(m, this.mf(ch[i % 4] + 24), t, sp * 0.8, "square", 0.018, 3500);
    if (Math.random() < 0.15) this.hit(m, t + Math.random() * sp, 0.01, 0.06, "highpass", 3000);
  }

  private kick(t: number, g: number) {
    const c = this.ctx!, o = c.createOscillator(), v = c.createGain();
    o.frequency.setValueAtTime(140, t);
    o.frequency.exponentialRampToValueAtTime(42, t + 0.18);
    v.gain.setValueAtTime(g, t);
    v.gain.exponentialRampToValueAtTime(0.0001, t + 0.35);
    o.connect(v).connect(this.musicBus);
    o.start(t);
    o.stop(t + 0.4);
  }
}

export const sound = new Sound();
(window as unknown as { __mcSound: Sound["log"] }).__mcSound = sound.log;
