// Son du jeu, entièrement généré dans le navigateur (Web Audio) : aucun fichier audio.
// - #221 Une piste électro par branche (et une pour l'accueil) dont le tempo et les instruments suivent le combo.
// - Effets dans l'univers du dev : git push, cloche du terminal, disque dur, modem…
// #203 Activé par défaut ; le bouton 🔊 / 🔇 coupe tout sans toucher aux réglages Ambiance / Effets.
import type { Cue } from "./depsounds.js";
import { IS_DEVELOP } from "./env";
import { goldStep } from "./fx";
import { migrateSound, SOUND_DEFAULTS, type SoundSettings } from "./soundcore";
import { eighth, incidentBpm, incidentCutoff, incidentStep, plan } from "./incidentcore";
import { BURST, CROSSFADE, DIP, MOODS, NOTIONS_BELLS, STING, TEMPO, gainOf, glide, targetTempo, tempoOf, toneOf, type Mood, type TrackId } from "./musiccore";
import { active } from "./setupkit";
import { WON, wonById, type Slot } from "./setupcore";
import { ECHO, TRACK_FNS, type Synth } from "./tracks";
import { LOCK_SOUNDS } from "./locksounds";
import { WON_SOUNDS, type Tone, type WonSound } from "./wonsound";

export type { SoundSettings } from "./soundcore";

const KEY = IS_DEVELOP ? "merge-conflict:develop:sound:v1" : "merge-conflict:sound:v1";
const MASTER = 0.5;

export type SoundEvent = "type" | "erase" | "pipe" | "ok" | "fail" | "err" | "up" | "brk" | "dbg" | "lint" | "merge" | "pt" | "rise" | "end" | "checks" | "promo" | "lvmerge" | "tagline" | "cherry" | "gold" | "drop"
  // #173 Hotfix : pager, compte à rebours, mot juste ou faux, battement de cœur, flash, victoire, rollback
  | "pager" | "tick" | "go" | "hit" | "miss" | "beat" | "flash" | "win" | "lose"
  // #203 son remis
  | "toggle" | "keyenter" | "plug"
  // #748 Grille du jour : la case s'allume (arg = rang dans la semaine, 0 à 4), puis l'accord d'une semaine complète
  | "day" | "week"
  // #551 un point arrive au score (univers gagnés), un univers est gagné (arg = son rang)
  | "point" | "universe"
  // #481 cascade : une liaison explose, « octopus merge », « cthulhu merge »
  | "boom" | "octopus" | "cthulhu"
  // #601 mot verrouillé : un mot clé trouvé (arg = motif 0 à 2), le mot est libre, HEAD et main se touchent
  | "lktear" | "lkblow" | "lkjoin"
  // #214 +1 ◆ gagnée avec 5 fiches testées
  | "token"
  // #247 sting d'ouverture (clochettes de l'accueil sur « Jouer → »)
  | "sting"
  // #255 branche des notions voisines mergée dans la fiche
  | "ngmerge"
  // #257 titre de fiche animé : clics de clavier (niveau 1), pop (2), bips et note claire (3)
  | "title1" | "title2" | "title3"
  // #482 page Notions : changement de niveau, de branche, lancement du pipeline, +1 ◆
  | "tab" | "branch" | "launch" | "gem";

/** Paliers de l'ambiance de git : tempo croissant avec le combo (×1 → ×3). */
export const MUSIC_LEVELS = TEMPO.git;

/** Une piste qui joue (ou qui s'efface pendant un fondu). */
interface Playing {
  id: TrackId;
  /** Volume de la piste (fondus). */
  g: GainNode;
  /** Passe-bas de la piste : s'ouvre avec le palier, plonge quand le combo casse. */
  tone: BiquadFilterNode;
  crackle: AudioBufferSourceNode;
  timer: number;
  step: number;
  next: number;
  bpm: number;
  crashUntil: number;
}

class Sound {
  settings: SoundSettings = this.load();
  /** Journal des derniers sons demandés (utilisé par les tests de bout en bout). */
  readonly log: {
    events: SoundEvent[];
    music: { playing: boolean; level: number; crashes: number; mode: "track" | "incident" | null; track: TrackId | null; bpm: number; cutoff: number; mood: Mood };
    muted: boolean;
    unlocked: boolean;
    /** #247 Sting d'ouverture joué : instants (s, relatifs au tap) des clochettes et du départ de la piste. */
    sting: { bells: number[]; trackAt: number } | null;
  } = {
    events: [],
    music: { playing: false, level: 0, crashes: 0, mode: null, track: null, bpm: 0, cutoff: 0, mood: "home" },
    muted: false,
    unlocked: false,
    sting: null,
  };

  private ctx: AudioContext | null = null;
  private master!: GainNode;
  private musicBus!: GainNode;
  private musicTone!: BiquadFilterNode;
  private sfxBus!: GainNode;
  /** #482 La piste de l'accueil passe par ces réglages (graves, volume, réverbération), neutres hors de Notions. */
  private roomLow!: BiquadFilterNode;
  private roomVol!: GainNode;
  private roomAir!: GainNode;
  private noise!: AudioBuffer;
  /** #221 La piste en cours ; celles qui s'effacent finissent seules. */
  private cur: Playing | null = null;
  private fading = new Set<Playing>();
  private level = 0;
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
    if (!before.ambiance && this.settings.ambiance && this.wantMusic) this.startMusic(this.wantMusic);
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
    if (first && this.wantMusic) this.startMusic(this.wantMusic);
    // #204 Hotfix repris après un rechargement : la musique d'incident attendait ce geste
    if (first && this.incBeat && !this.incTimer) this.startIncident(this.incRem, this.incBeat);
  }

  /** La piste de l'écran (accueil ou branche) : elle doit jouer dès que le son est autorisé. */
  private wantMusic: TrackId | null = null;

  /** #247 Pendant l'intro, la musique attend sa fin : sting sur « Jouer → », fondu sinon. */
  private held = false;

  /** L'intro commence (`true`) : la musique attend. Elle finit sans « Jouer → » (`false`) : la piste monte en fondu. */
  holdMusic(on: boolean) {
    this.held = on;
    if (!on && this.wantMusic) this.startMusic(this.wantMusic);
  }

  /**
   * #247 « Jouer → » : trois clochettes de l'accueil, puis la piste de l'accueil sur son premier temps, sans fondu
   * ni coupure (même bus, même écho). Muet ou Ambiance coupée : rien ne joue, l'animation reste.
   */
  introSting() {
    this.held = false;
    const id = this.wantMusic ?? "home";
    this.wantMusic = id;
    if (!this.settings.ambiance || !this.log.unlocked || this.incTimer || this.cur?.id === id) return void this.startMusic(id);
    const c = this.audio();
    if (!c) return;
    // Une seule origine de temps pour les clochettes et la piste : relire currentTime après startMusic
    // décalait la piste de quelques ms sous charge (#247, test instable en CI)
    const t = c.currentTime + 0.02;
    this.startMusic(id, { at: STING.trackAt, fadeIn: 0, t0: t });
    const tr = this.cur as Playing | null;
    if (!tr) return;
    this.note(tr.g, 1320, t, 0.05, "triangle", 0.03, 5000);
    for (const [m, dt] of STING.bells) {
      const g = m === 81 ? 0.08 : 0.07;
      this.note(tr.g, this.mf(m), t + dt, 1.6, "sine", g, 5000, 0.003);
      this.note(tr.g, this.mf(m) * 3.01, t + dt, 0.5, "sine", g * 0.23, 6000);
    }
    if (!this.settings.muted) {
      this.log.events.push("sting");
      this.log.sting = { bells: STING.bells.map(([, dt]) => dt), trackAt: Math.round((tr.next - t) * 100) / 100 };
    }
  }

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
        this.buildRoom(c);
        const len = c.sampleRate;
        this.noise = c.createBuffer(1, len, c.sampleRate);
        const d = this.noise.getChannelData(0);
        for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
      }
      // « suspended » avant le premier geste ; « interrupted » sur iPhone après un appel ou un passage en arrière-plan
      if (this.ctx.state !== "running" && !document.hidden) void this.ctx.resume().catch(() => {});
      return this.ctx;
    } catch {
      return null;
    }
  }

  private buildRoom(c: AudioContext) {
    this.roomLow = c.createBiquadFilter();
    this.roomLow.type = "lowshelf";
    this.roomLow.frequency.value = 220;
    this.roomVol = c.createGain();
    // réverbération courte et douce (1,6 s) : un bruit filtré qui s'éteint
    const n = Math.floor(c.sampleRate * 1.6), ir = c.createBuffer(2, n, c.sampleRate);
    for (let ch = 0; ch < 2; ch++) {
      const d = ir.getChannelData(ch);
      let y = 0;
      for (let i = 0; i < n; i++) {
        y += (Math.random() * 2 - 1 - y) * 0.25;
        d[i] = y * Math.min(1, i / 900) * (1 - i / n) ** 3;
      }
    }
    const room = c.createConvolver();
    room.buffer = ir;
    this.roomAir = c.createGain();
    this.roomAir.gain.value = 0;
    this.roomLow.connect(this.roomVol).connect(this.master);
    this.roomVol.connect(room).connect(this.roomAir).connect(this.master);
  }

  /** Vrai si l'audio est déjà débloqué (sans le créer ni le relancer). */
  unlocked(): boolean {
    return this.ctx?.state === "running";
  }

  private mf = (m: number) => 440 * Math.pow(2, (m - 69) / 12);

  private note(bus: AudioNode, f: number, t: number, dur: number, type: OscillatorType, g: number, cut = 8000, att = 0.005, f2?: number, det = 0) {
    const c = this.ctx!, o = c.createOscillator(), v = c.createGain(), lp = c.createBiquadFilter();
    o.type = type;
    o.frequency.setValueAtTime(f, t);
    if (det) o.detune.value = det;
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

  /** #551 Les notes d'un univers gagné, calées sur le volume des autres effets. */
  private tones(list: Tone[], t: number, p = 1, v = 1) {
    for (const x of list) this.note(this.sfxBus, x.f * p, t + x.at, x.dur, x.type, x.gain * 1.6 * v, 12000, 0.003, x.to && x.to * p);
  }

  /** Les sons de l'univers gagné branché dans cet emplacement, s'il y en a un. */
  private won(slot: Slot): WonSound | null {
    const u = wonById(active(slot));
    return u ? WON_SOUNDS[u.id] : null;
  }
  private keys = 0;

  /** #493 Une touche, selon la puce Clavier du Setup (`p` hauteur, `v` force). */
  private keyTone(t: number, p = 1, v = 1) {
    const b = this.sfxBus, r = (0.95 + Math.random() * 0.1) * p;
    const won = this.won("frappe");
    if (won) return this.tones(won.key(this.keys++), t, p, v);
    if (active("frappe") === "prod") { // relais qui bascule dans une baie
      this.hit(b, t, 0.014, 0.4 * v, "bandpass", 1500 * r, 3);
      this.note(b, 120 * p, t, 0.05, "square", 0.05 * v, 500);
      return;
    }
    if (active("frappe") === "os98") { // clavier beige : creux, plastique
      this.hit(b, t, 0.02, 0.34 * v, "bandpass", 1050 * r, 1.4);
      this.hit(b, t + 0.045, 0.012, 0.16 * v, "bandpass", 1700 * r, 2);
      return;
    }
    if (active("frappe") === "zero") { // trois blips de décodage
      for (let k = 0; k < 3; k++) this.note(b, (700 + ((Math.random() * 5) | 0) * 260) * p, t + k * 0.034, 0.028, "square", 0.035 * v, 4200, 0.002);
      return;
    }
    if (active("frappe") === "kernel") { // une goutte : la note glisse vers le haut, puis son écho
      const f = (620 + ((Math.random() * 4) | 0) * 90) * p;
      this.note(b, f, t, 0.07, "sine", 0.16 * v, 5000, 0.002, f * 1.7);
      this.note(b, f * 1.5, t + 0.08, 0.06, "sine", 0.05 * v, 5000, 0.002, f * 2.3);
      return;
    }
    this.note(b, (900 + Math.random() * 60) * p, t, 0.03, "sine", 0.12 * v);
  }

  private bell(f: number, t: number, g: number, dur: number) {
    const b = this.sfxBus;
    this.note(b, f, t, dur, "sine", g);
    this.note(b, f * 2.01, t, dur * 0.6, "sine", g * 0.3);
    this.note(b, f * 3.02, t, dur * 0.3, "sine", g * 0.12);
  }

  // ── Effets

  /** Joue un effet dans `delay` ms (pour le caler sur une animation). */
  /** #585 Une liste de notes et de souffles sur le bus des effets ; renvoie de quoi la couper. */
  cues(list: Cue[], vol: number): () => void {
    const c = this.settings.effets ? this.audio() : null;
    if (!c) return () => {};
    const bus = c.createGain(), t = c.currentTime + 0.02;
    bus.connect(this.sfxBus);
    for (const x of list) {
      if (x.noise) this.hit(bus, t + x.at, x.dur, x.g * vol, x.filter!, x.f, x.q, x.to);
      else this.note(bus, x.f, t + x.at, x.dur, x.type!, x.g * vol, x.cut ?? 8000, x.att ?? 0.004, x.to);
    }
    return () => {
      bus.gain.setTargetAtTime(0, c.currentTime, 0.02);
      window.setTimeout(() => bus.disconnect(), 150);
    };
  }

  sfx(ev: SoundEvent, delay = 0, arg = 0) {
    if (!this.settings.effets) return;
    this.log.events.push(ev);
    if (this.log.events.length > 200) this.log.events.shift();
    const c = this.audio();
    if (!c) return;
    const t = c.currentTime + 0.01 + delay / 1000;
    const b = this.sfxBus;
    const chip = active("cascade"), lock = chip === "git" ? null : LOCK_SOUNDS[chip]; // #602 mot verrouillé de l'univers
    switch (ev) {
      case "tab": // #482 clochettes de l'accueil (même recette qu'introSting)
      case "branch":
      case "launch":
        for (const [m, dt, g] of NOTIONS_BELLS[ev](arg)) {
          this.note(b, this.mf(m), t + dt, 1.1, "sine", g, 6000, 0.003);
          this.note(b, this.mf(m) * 3.01, t + dt, 0.34, "sine", g * 0.23, 6000, 0.003);
        }
        break;
      case "gem":
        for (const [m, dt, g] of NOTIONS_BELLS.gem()) this.bell(this.mf(m), t + dt, g, 1.2);
        break;
      case "type": // clic doux
        this.keyTone(t);
        break;
      case "keyenter": // la touche commit : la même frappe, plus lourde
        this.keyTone(t, 0.8, 1.25);
        break;
      case "day":
      case "week": {
        const bells = ev === "day" ? [[[72, 74, 76, 79, 81][arg] ?? 72, 0.3, 0.9]] : [72, 76, 79, 84].map((m) => [m, 0.2, 1.8]);
        for (const [m, g, dur] of bells) {
          this.note(b, this.mf(m), t, dur, "sine", g, 6000, 0.003);
          this.note(b, this.mf(m) * 3.01, t, dur / 3, "sine", g * 0.22, 6000, 0.003);
        }
        break;
      }
      case "plug": // une puce se branche : claquement de connecteur
        this.hit(b, t, 0.018, 0.4, "bandpass", 2400, 2);
        this.note(b, 170, t + 0.012, 0.11, "sine", 0.4, 900, 0.002, 80);
        this.hit(b, t + 0.05, 0.012, 0.22, "highpass", 3800);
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
      case "point":
        this.tones(this.won("push")?.point(arg) ?? [], t);
        break;
      case "universe":
        this.tones(WON_SOUNDS[WON[arg].id].won, t);
        break;
      case "ok": {
        const won = this.won("push");
        if (won) { this.tones(won.word(Math.min(arg, 5)), t + 0.1); break; }
        if (active("push") === "prod") { // la machine démarre : ventilation qui monte, deux bips
          this.hit(b, t, 0.45, 0.16, "lowpass", 180, 0.8, 900);
          this.note(b, 988, t + 0.26, 0.09, "sine", 0.11);
          this.note(b, 1319, t + 0.38, 0.16, "sine", 0.11);
          break;
        }
        if (active("push") === "os98") { // petit accord de bureau
          [60, 67, 72, 76].forEach((m, i) => this.note(b, this.mf(m), t + 0.1 + i * 0.055, 0.7, "triangle", 0.075, 3500, 0.004));
          break;
        }
        if (active("push") === "zero") { // verrou : gamme montante, puis claquement
          [72, 75, 79, 82, 87].forEach((m, i) => this.note(b, this.mf(m), t + i * 0.045, 0.06, "square", 0.035, 3800, 0.002));
          this.hit(b, t + 0.27, 0.05, 0.4, "bandpass", 900, 1.5);
          break;
        }
        if (active("push") === "kernel") { // une averse de gouttes, puis une note grave et ronde
          [91, 87, 84, 79, 75, 72].forEach((m, i) => this.note(b, this.mf(m), t + i * 0.05, 0.12, "sine", 0.07, 5000, 0.002));
          this.note(b, this.mf(48), t + 0.3, 0.6, "sine", 0.16, 900);
          break;
        }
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
        const won = this.won("combo");
        if (won) { this.tones(won.word(arg), t); break; }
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
      case "lktear": // #601 le même motif, plus aigu à chaque mot clé, qui reste en suspens
        if (lock) { this.cues(lock.key(arg), lock.vol); break; }
        [[70, 74, 77], [74, 77, 80], [77, 80, 86]][arg].forEach((m, k) => {
          this.note(b, this.mf(m), t + k * 0.1, 0.15, "triangle", 0.2, 5000, 0.004);
          this.note(b, this.mf(m - 12), t + k * 0.1, 0.12, "square", 0.05, 1800, 0.004);
        });
        break;
      case "lkblow": // #601 le motif se résout : accord de mi bémol, propre au mot verrouillé
        if (lock) { this.cues(lock.free, lock.vol); break; }
        this.note(b, this.mf(39), t, 0.7, "sine", 0.7, 2000, 0.003, this.mf(27));
        this.hit(b, t + 0.02, 0.5, 0.2, "bandpass", 500, 0.8, 5200);
        [63, 70, 75, 79, 82].forEach((m, k) => {
          this.note(b, this.mf(m), t + k * 0.012, 0.9, "triangle", 0.11, 5000, 0.004);
          this.note(b, this.mf(m), t, 0.35, "square", 0.025, 2400, 0.004);
        });
        break;
      case "lkjoin": // #601 HEAD et main se touchent
        if (lock) { this.cues(lock.join, lock.vol); break; }
        [75, 82].forEach((m, k) => this.note(b, this.mf(m), t + k * 0.07, 0.22, "triangle", 0.16, 5000, 0.003));
        break;
      case "drop": // #655 « plus qu'une lettre » : la case retombe, un coup de bois sec
        this.note(b, 200, t + 0.46, 0.1, "triangle", 0.45, 8000, 0.002, 110);
        this.hit(b, t + 0.46, 0.02, 0.22, "bandpass", 2600, 1);
        break;
      case "dbg": // point d'arrêt : le son ralentit et se fige
        this.hit(b, t, 0.015, 0.2, "highpass", 4000);
        this.note(b, 660, t + 0.02, 0.5, "triangle", 0.1, 3000, 0.005, 140);
        this.note(b, 990, t + 0.02, 0.45, "sine", 0.04, 3000, 0.005, 210);
        break;
      case "lint": // scanner du linter : un tic par lettre, de plus en plus aigu si elle est juste, sourd si elle est fausse
        this.note(b, arg < 0 ? 160 : 660 + arg * 60, t, 0.09, "square", 0.05, 4000);
        break;
      case "boom": // #481 une liaison explose, plus lourde à chaque fois (arg = son rang)
        arg = Math.min(arg, 6); // #742 le palier monte le rang : au-delà, les sons deviennent stridents ou trop graves
        if (this.won("cascade")) { this.tones(this.won("cascade")!.boom(arg), t); break; }
        if (active("cascade") === "prod") { // tôle : les conteneurs s'entrechoquent
          for (let k = 0; k < 3 + arg; k++) this.hit(b, t + k * 0.05, 0.05, Math.min(0.4, 0.18 + arg * 0.04), "bandpass", 700 + ((k * 370) % 900), 7);
          this.note(b, 95 - arg * 5, t + 0.05, 0.3, "sine", 0.4, 700, 0.003, 45);
          break;
        }
        if (active("cascade") === "zero") { // arc électrique
          this.note(b, 1400 + arg * 160, t, 0.16, "square", 0.05, 5000, 0.002, 160);
          this.hit(b, t, 0.2, 0.2 + arg * 0.04, "highpass", 2600);
          break;
        }
        if (active("cascade") === "kernel") { // éclat de gouttes sur une basse ronde
          [0, 1, 2, 3].forEach((k) => this.note(b, this.mf(88 - k * 5 + arg * 2), t + k * 0.04, 0.09, "sine", 0.08, 6000, 0.002));
          this.note(b, 110 - arg * 7, t, 0.35, "sine", Math.min(0.6, 0.35 + arg * 0.07), 900, 0.003, 45);
          break;
        }
        this.note(b, 150 - arg * 8, t, 0.28 + arg * 0.05, "sine", Math.min(0.75, 0.4 + arg * 0.09), 8000, 0.003, 42);
        this.hit(b, t, 0.12 + arg * 0.03, Math.min(0.5, 0.22 + arg * 0.06), "lowpass", 1400 + arg * 500);
        break;
      case "octopus": // #481 3 ou 4 liaisons : accord, puis une clochette par mot relié (arg)
        this.note(b, this.mf(36), t, 0.6, "sine", 0.7, 8000, 0.005, 40);
        [60, 64, 67, 71].forEach((m) => this.note(b, this.mf(m), t, 0.9, "triangle", 0.09, 4000));
        [79, 84, 88, 91].slice(0, arg).forEach((m, k) => this.bell(this.mf(m), t + 0.08 + k * 0.07, 0.11, 0.9));
        break;
      case "cthulhu": // #481 5 ou 6 liaisons : grosse caisse, accord large et montée de clochettes
        this.note(b, this.mf(33), t, 1.1, "sine", 0.9, 8000, 0.004, 30);
        this.hit(b, t, 0.35, 0.45, "lowpass", 2600);
        [48, 60, 64, 67, 72, 76].forEach((m) => this.note(b, this.mf(m), t, 1.9, "triangle", 0.09, 4500));
        [79, 84, 88, 91, 96, 100, 103].forEach((m, k) => this.bell(this.mf(m), t + 0.1 + k * 0.08, 0.13, 1.3));
        break;
      case "pt": // #449 note douce : une icône ou une lettre (arg = hauteur MIDI)
        this.bell(this.mf(arg), t, 0.075, 0.4);
        break;
      case "rise": // #449 le tronc doré monte vers le score (arg = 1 au merge final d'une grille)
        if (arg && this.won("merge")) { this.tones(this.won("merge")!.rise, t); break; }
        this.note(b, this.mf(45), t, 0.6, "sine", 0.25, 8000, 0.006, 330);
        break;
      case "merge": // #449 merge final : un coup franc (grosse caisse, accord, clochettes)
        if (arg && this.won("merge")) this.tones(this.won("merge")!.hit, t);
        this.note(b, this.mf(36), t, 0.5, "sine", 0.9, 8000, 0.006, 40);
        if (arg && this.won("merge")) break; // l'accord de l'univers remplace celui de Git
        [60, 64, 67, 72].forEach((m) => this.note(b, this.mf(m), t, 1.6, "triangle", 0.13, 4000));
        [79, 84, 88, 91].forEach((m, k) => this.bell(this.mf(m), t + 0.08 + k * 0.07, 0.16, 1.2));
        break;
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
      case "tagline": // #337 clochette de l'accroche : sol 5, do 6, puis une queue de do 6 (variante C)
        [[79, 0, 0.07], [84, 0.1, 0.09], [84, 0.5, 0.03]].forEach(([m, d, g]) => {
          this.note(b, this.mf(m), t + d, 1.3, "sine", g, 8000, 0.003);
          this.note(b, this.mf(m) * 3.01, t + d, 0.4, "sine", g * 0.23, 8000, 0.003);
        });
        break;
      case "lvmerge": {
        // #262 niveau mergé : petit arpège montant (sol, si, ré, sol)
        [[392, 0], [494, 0.08], [587, 0.16]].forEach(([f, d]) => this.note(b, f, t + d, 0.25, "triangle", 0.07, 4000));
        this.note(b, 784, t + 0.3, 0.6, "sine", 0.08, 5000);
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
      case "hit": { // mot juste : +10 s ; #562 arg = série au QCM des Notions, un ton plus haut à chaque fois
        const up = 2 ** ((Math.min(Math.max(arg - 1, 0), 4) * 2) / 12);
        this.note(b, 660 * up, t, 0.12, "triangle", 0.12);
        this.note(b, 990 * up, t + 0.07, 0.16, "triangle", 0.1);
        break;
      }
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
      case "token": // #214 carillon montant : +1 ◆
        [784, 988, 1175, 1568, 1976].forEach((f, k) => {
          this.note(b, f, t + k * 0.07, 0.5, "triangle", 0.07);
          this.note(b, f * 2.01, t + k * 0.07, 0.25, "sine", 0.02);
        });
        break;
      case "ngmerge": // #255 deux clochettes (sol 5, do 6) et leur écho
        [[79, 0, 0.08], [84, 0.09, 0.1]].forEach(([m, dt, g]) =>
          [0, 0.48, 0.96].forEach((e, k) => this.note(b, this.mf(m), t + dt + e, 1.4, "sine", g * 0.3 ** k, 8000, 0.004)),
        );
        break;
      case "title1": // #257 touches de clavier, une par caractère
        for (let k = 0; k < Math.min(60, Math.max(1, arg)); k++) this.hit(b, t + (k * Math.min(0.035, 0.56 / Math.max(1, arg))), 0.025, 0.18, "bandpass", 3800 + Math.random() * 1200, 2.5);
        break;
      case "title2": // un « pop »
        this.note(b, 660, t, 0.12, "triangle", 0.08);
        this.note(b, 1320, t + 0.01, 0.08, "sine", 0.02);
        break;
      case "title3": // bips de décodage, puis une note claire
        for (let k = 0; k < 10; k++) this.note(b, 1200 + ((k * 7) % 9) * 140, t + k * 0.045, 0.03, "square", 0.025, 6000);
        this.note(b, 1568, t + 0.5, 0.4, "sine", 0.05);
        this.note(b, 2093, t + 0.55, 0.4, "sine", 0.035);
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

  // ── #221 Ambiance : une piste par branche, une pour l'accueil

  /** La piste qui joue (null si aucune). */
  get track(): TrackId | null {
    return this.cur?.id ?? null;
  }

  /** Joue la piste `id`, en fondu enchaîné avec celle d'avant (jamais de coupure nette). */
  startMusic(id: TrackId = "git", opts: { at?: number; fadeIn?: number; t0?: number } = {}) {
    this.wantMusic = id;
    if (!this.settings.ambiance || !this.log.unlocked || this.incTimer || this.held) return;
    if (this.cur?.id === id) return;
    const c = this.audio();
    if (!c) return;
    const now = c.currentTime;
    this.fadeOut(CROSSFADE);
    const g = c.createGain();
    const fade = opts.fadeIn ?? CROSSFADE;
    if (fade > 0) {
      g.gain.setValueAtTime(0.0001, now);
      g.gain.linearRampToValueAtTime(gainOf(id), now + fade);
    } else g.gain.setValueAtTime(gainOf(id), now);
    const tone = c.createBiquadFilter();
    tone.type = "lowpass";
    tone.frequency.value = toneOf(id, this.level);
    g.connect(tone).connect(id === "home" ? this.roomLow : this.master);
    const echo = ECHO[id];
    if (echo) {
      const dl = c.createDelay(1), fb = c.createGain(), wet = c.createGain();
      dl.delayTime.value = echo;
      fb.gain.value = 0.38;
      wet.gain.value = 0.45;
      g.connect(dl);
      dl.connect(fb).connect(dl);
      dl.connect(wet).connect(tone);
    }
    // Léger craquement de vinyle
    const crackle = c.createBufferSource();
    crackle.buffer = this.noise;
    crackle.loop = true;
    const bp = c.createBiquadFilter();
    bp.type = "bandpass";
    bp.frequency.value = 2500;
    bp.Q.value = 0.5;
    const cg = c.createGain();
    cg.gain.value = 0.01;
    crackle.connect(bp).connect(cg).connect(g);
    crackle.start();
    const tr: Playing = { id, g, tone, crackle, timer: 0, step: 0, next: (opts.t0 ?? now + 0.02) + (opts.at ?? 0.08), bpm: tempoOf(id, 0), crashUntil: 0 };
    tr.timer = window.setInterval(() => this.schedule(tr), 40);
    this.cur = tr;
    if (id === "home") this.applyMood(0);
    this.log.music.playing = true;
    this.log.music.mode = "track";
    this.log.music.track = id;
    this.log.music.bpm = tr.bpm;
  }

  /** #482 La piste de l'accueil glisse vers le moment `name` en `sec` secondes (ou le prendra en démarrant). */
  mood(name: Mood, sec = 0.5) {
    this.log.music.mood = name;
    this.applyMood(sec);
  }

  /** #482 Mauvaise réponse : la musique baisse la tête un instant, puis revient. */
  dip() {
    const tr = this.cur, c = this.ctx;
    if (tr?.id !== "home" || !c) return;
    const t = c.currentTime;
    this.slide(tr.tone.frequency, DIP.cut, 0.36);
    tr.tone.frequency.setTargetAtTime(MOODS[this.log.music.mood].cut, t + DIP.sec, 0.35);
  }

  /** Glisse depuis la valeur entendue ; `sec` = 0 : tout de suite. */
  private slide(p: AudioParam, v: number, sec: number) {
    const t = this.ctx!.currentTime, from = p.value;
    p.cancelScheduledValues(t);
    if (!sec) return void p.setValueAtTime(v, t);
    p.setValueAtTime(from, t);
    p.setTargetAtTime(v, t, sec / 3);
  }

  private applyMood(sec: number) {
    const tr = this.cur;
    if (tr?.id !== "home") return;
    const m = MOODS[this.log.music.mood];
    this.slide(tr.tone.frequency, m.cut, sec);
    this.slide(this.roomLow.gain, m.low, sec);
    this.slide(this.roomVol.gain, m.vol, sec);
    this.slide(this.roomAir.gain, m.air, sec);
    this.log.music.cutoff = m.cut;
  }

  /** On quitte l'écran : la piste s'efface, et rien ne repart au prochain geste. */
  leaveMusic() {
    this.wantMusic = null;
    this.fadeOut(CROSSFADE);
  }

  /** La piste en cours s'efface en `sec` secondes, puis s'arrête. */
  private fadeOut(sec: number) {
    const old = this.cur;
    this.cur = null;
    this.log.music.playing = false;
    this.log.music.mode = this.incTimer ? "incident" : null;
    this.log.music.track = null;
    if (!old || !this.ctx) return;
    const t = this.ctx.currentTime;
    old.g.gain.cancelScheduledValues(t);
    old.g.gain.setValueAtTime(old.g.gain.value, t);
    old.g.gain.linearRampToValueAtTime(0.0001, t + sec);
    this.fading.add(old);
    window.setTimeout(() => this.kill(old), sec * 1000 + 200);
  }

  private kill(tr: Playing) {
    window.clearInterval(tr.timer);
    try {
      tr.crackle.stop();
    } catch {
      /* déjà arrêté */
    }
    try {
      tr.g.disconnect();
    } catch {
      /* déjà débranché */
    }
    this.fading.delete(tr);
  }

  /** Coupure immédiate de toutes les pistes (Ambiance coupée, Hotfix). */
  stopMusic() {
    if (this.cur) this.kill(this.cur);
    this.fading.forEach((tr) => this.kill(tr));
    this.cur = null;
    this.log.music.playing = false;
    this.log.music.mode = this.incTimer ? "incident" : null;
    this.log.music.track = null;
  }

  /** Fin de la montée de tempo en cours (horloge audio). */
  private burstUntil = 0;

  /** Palier de combo : 0 (×1) à 4 (×3). Les instruments le suivent ; le tempo monte un instant à chaque nouveau palier. */
  setLevel(level: number) {
    const next = Math.max(0, Math.min(MUSIC_LEVELS.length - 1, level));
    // le même palier redemandé (mots enchaînés) garde la montée en cours
    if (next > this.level && this.ctx) this.burstUntil = this.ctx.currentTime + BURST;
    else if (next < this.level) this.burstUntil = 0;
    this.level = next;
    this.log.music.level = this.level;
  }

  /** Combo cassé : la musique « décroche » (son étouffé, glissando grave) puis repart à ×1. */
  crash() {
    this.level = 0;
    this.burstUntil = 0;
    this.log.music.level = 0;
    const tr = this.cur;
    if (!tr || !this.ctx) return;
    this.log.music.crashes++;
    const c = this.ctx, now = c.currentTime;
    const f = tr.tone.frequency;
    f.cancelScheduledValues(now);
    f.setValueAtTime(f.value, now);
    f.exponentialRampToValueAtTime(180, now + 0.35);
    f.exponentialRampToValueAtTime(toneOf(tr.id, 0), now + 1.6);
    tr.crashUntil = now + 1.7;
    this.note(tr.g, 220, now, 0.5, "sawtooth", 0.08, 8000, 0.005, 55);
    tr.bpm = tempoOf(tr.id, 0);
    tr.next = now + 0.5;
  }

  /** Les instruments de base, pour les pistes (tracks.ts). */
  private synth: Synth = {
    mf: (m) => this.mf(m),
    note: (bus, f, t, dur, type, g, cut = 8000, att = 0.005, det = 0) => this.note(bus, f, t, dur, type, g, cut, att, undefined, det),
    hit: (bus, t, dur, g, type, f) => this.hit(bus, t, dur, g, type, f, 1),
    kick: (bus, t, g) => this.kick(bus, t, g),
  };

  private schedule(tr: Playing) {
    const c = this.ctx;
    if (!c) return;
    const L = tr.id === "home" ? 0 : this.level;
    while (tr.next < c.currentTime + 0.2) {
      tr.bpm = glide(tr.bpm, targetTempo(tr.id, L, tr.next, this.burstUntil));
      const sp = 60 / tr.bpm / 4;
      TRACK_FNS[tr.id](this.synth, tr.g, tr.step, tr.next, sp, L);
      tr.next += sp;
      tr.step++;
    }
    // le filtre de l'accueil appartient aux moments de la page Notions (#482)
    if (tr.id !== "home" && !(tr.crashUntil > c.currentTime)) tr.tone.frequency.setTargetAtTime(toneOf(tr.id, L), c.currentTime, 0.3);
    if (tr === this.cur) {
      this.log.music.bpm = Math.round(tr.bpm);
      this.log.music.cutoff = tr.id === "home" ? MOODS[this.log.music.mood].cut : toneOf(tr.id, L);
    }
  }

  private kick(bus: AudioNode, t: number, g: number) {
    const c = this.ctx!, o = c.createOscillator(), v = c.createGain();
    o.frequency.setValueAtTime(110, t);
    o.frequency.exponentialRampToValueAtTime(42, t + 0.18);
    v.gain.setValueAtTime(g, t);
    v.gain.exponentialRampToValueAtTime(0.0001, t + 0.32);
    o.connect(v).connect(bus);
    o.start(t);
    o.stop(t + 0.35);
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
    this.wantMusic = null;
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
      this.musicBus.gain.setValueAtTime(0.4, t + 0.35); // bus d'incident prêt pour le prochain Hotfix, après la fin des notes en cours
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
}

export const sound = new Sound();
(window as unknown as { __mcSound: Sound["log"] }).__mcSound = sound.log;
