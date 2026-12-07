// #204 Gyrophares du Hotfix : deux faisceaux rouges tournent depuis les coins du haut, sur le temps de la musique.
// Une couche derrière le contenu, masquée au centre : jamais par-dessus la grille, la définition ou le clavier.
import { h } from "./dom";
import { reducedMotion } from "./fx";
import { beamStep, glowLevel, glowStatic, MIN_PULSE_MS, phaseOf, shouldPulse } from "./incidentcore";

/** Journal pour les tests de bout en bout : instants des pulsations, niveau courant. */
export const beaconLog = { pulses: [] as number[], level: 0, mode: "" as "" | "beams" | "static" | "win" | "lose" };
(window as unknown as { __mcBeacon: typeof beaconLog }).__mcBeacon = beaconLog;

export class Beacon {
  readonly el: HTMLElement;
  private beams: HTMLElement[];
  private ang = 0;
  private lastPulse = -Infinity;
  private easeUntil = 0;
  private done = false;

  constructor(private rem: () => number) {
    this.beams = [h("i", { class: "hf-beam l" }), h("i", { class: "hf-beam r" })];
    this.el = h("div", { class: "hf-glow", "aria-hidden": "true" }, ...this.beams);
    beaconLog.pulses = [];
    beaconLog.mode = "";
    this.idle();
  }

  /** Avant le chrono (compte à rebours) : une lueur à peine visible. */
  idle() {
    this.el.style.opacity = reducedMotion() ? String(glowStatic(this.rem())) : "0.1";
  }

  private get still() {
    return reducedMotion();
  }

  /** Animations réduites : pas de faisceaux, un bord fixe qui monte par paliers. */
  private paintStatic(rem: number) {
    this.el.classList.add("static");
    this.el.getAnimations().forEach((a) => a.cancel());
    const v = glowStatic(rem);
    this.el.style.opacity = String(v);
    beaconLog.level = v;
    beaconLog.mode = "static";
  }

  /** Un temps de la musique (ou une seconde du chrono quand il n'y a pas de musique). */
  beat(beat: number, ms: number) {
    if (this.done) return;
    const rem = this.rem();
    if (this.still) return this.paintStatic(rem);
    this.el.classList.remove("static");
    beaconLog.mode = "beams";
    const now = performance.now();
    const easing = now < this.easeUntil;
    const peak = glowLevel(rem) * (easing ? 0.25 : 1);
    const rest = peak * 0.35;
    beaconLog.level = glowLevel(rem);
    if (shouldPulse(beat, rem, now, this.lastPulse)) {
      this.pulse(now);
      this.el.animate([{ opacity: rest }, { opacity: peak, offset: 0.12 }, { opacity: rest }], {
        duration: Math.max(MIN_PULSE_MS, ms * (phaseOf(rem) === "critical" ? 0.95 : 1.8)),
        easing: "ease-out",
      });
    }
    this.el.style.opacity = String(rest);
    const step = beamStep(rem) * (easing ? 0.3 : 1);
    const a0 = this.ang;
    this.ang = (a0 + step) % 360;
    for (const b of this.beams) {
      const flip = b.classList.contains("r") ? " scaleX(-1)" : "";
      b.animate([{ transform: `rotate(${a0}deg)${flip}` }, { transform: `rotate(${a0 + step}deg)${flip}` }], { duration: ms, easing: "linear", fill: "forwards" });
    }
  }

  private pulse(now: number) {
    this.lastPulse = now;
    beaconLog.pulses.push(Math.round(now));
    if (beaconLog.pulses.length > 200) beaconLog.pulses.shift();
  }

  /** Le chrono change de palier : en animations réduites, le bord suit tout de suite. */
  tick() {
    if (!this.done && this.still) this.paintStatic(this.rem());
  }

  /** Mot trouvé : 1 s plus calme (pic à 25 %, rotation à 30 %). */
  hit() {
    if (this.done || this.still) return;
    this.easeUntil = performance.now() + 1000;
    this.el.animate([{ opacity: this.el.style.opacity || 0.3 }, { opacity: 0.08 }], { duration: 300, easing: "ease-out" });
  }

  /** Erreur : une pulsation sèche de 260 ms. */
  miss() {
    if (this.done || this.still) return;
    const now = performance.now();
    if (now - this.lastPulse < MIN_PULSE_MS) return;
    this.pulse(now);
    const pk = Math.min(1, glowLevel(this.rem()) + 0.35);
    this.el.animate([{ opacity: pk }, { opacity: this.el.style.opacity || 0.3 }], { duration: 260, easing: "ease-out" });
  }

  /** Victoire : la lueur vire au vert et s'écoule en 1,8 s. Rollback : elle se fige, puis s'éteint avec le « power down ». */
  end(win: boolean) {
    if (this.done) return;
    this.done = true;
    const cur = getComputedStyle(this.el).opacity;
    this.el.getAnimations().forEach((a) => a.cancel());
    this.beams.forEach((b) => b.getAnimations().forEach((a) => a.pause()));
    const ms = this.still ? 600 : 1800;
    beaconLog.mode = win ? "win" : "lose";
    if (win) {
      this.el.classList.add("calm");
      this.el.animate([{ opacity: 0.5 }, { opacity: 0 }], { duration: ms, easing: "ease-in", fill: "forwards" });
    } else {
      this.el.animate([{ opacity: cur }, { opacity: cur, offset: 0.3 }, { opacity: 0 }], { duration: ms, easing: "ease-in", fill: "forwards" });
    }
    this.el.style.opacity = "0";
  }

  destroy() {
    this.done = true;
    this.el.remove();
  }
}
