// Mot verrouillé (docs/mot-verrouille.md, partie 5) : la barre de chargement qui couvre le mot, son avancée et son explosion.
// Dessin et animations seulement ; les règles et le déroulé sont dans lockedword.ts.
import { h } from "./dom";
import type { Box } from "./fx";

/** Une case du mot, telle que la barre la montre. */
export interface Slot {
  letter: string;
  num: string;
  /** Lettre acquise (verte), et non simplement tapée. */
  ok: boolean;
  /** Case active, sélectionnée depuis un mot clé. */
  on: boolean;
  gold: boolean;
}

type Ctx = CanvasRenderingContext2D;
interface Look {
  /** Remplissage, de 0 à 1. */
  fill: number;
  /** Force du tremblement, et rang de sa secousse. */
  shake?: number;
  seed?: number;
}

/** Durées (ms) : avancée, montée à 100 %, arrêt complet, puis explosion. */
export const ADVANCE_MS = 460;
const RISE_MS = 370, HOLD_MS = 110;
export const FILL_MS = RISE_MS + HOLD_MS;
export const BURST_MS = 700;
export const FADE_MS = 250;

/** Marge du canevas autour du mot, en cases : la place du tremblement et de l'ombre. */
const MARGIN = 0.4;
/** Le souffle s'arrête aux cases proches, sauf dans une grille 5. */
const NEAR = 2.2;
const MONO = 'ui-monospace, "SF Mono", "JetBrains Mono", Menlo, Consolas, monospace';

const clamp = (x: number) => Math.max(0, Math.min(1, x));
const easeOut = (x: number) => 1 - (1 - clamp(x)) ** 3;
/** Hasard fixe, entre -1 et 1 : la même animation à chaque fois. */
const jitter = (n: number) => {
  const x = Math.sin(n * 127.1 + 11.7) * 43758.5453;
  return (x - Math.floor(x)) * 2 - 1;
};
const pixelRatio = () => Math.min(2, devicePixelRatio || 1);

function round(g: Ctx, x: number, y: number, w: number, ht: number, r: number) {
  g.beginPath();
  g.roundRect(x, y, w, ht, r);
}

export class LockFx {
  readonly plate = h("canvas", { class: "lw-plate", "aria-hidden": "true" }) as HTMLCanvasElement;
  private slots: Slot[] = [];
  private boxes: Box[] = [];
  private w = 0;
  private ht = 0;
  /** Côté d'une case. */
  private unit = 40;
  private across = true;
  private done = 0;
  /** Une avancée se joue : elle dessine elle-même la barre. */
  private moving = false;
  private frames = new Set<number>();
  private anims = new Set<Animation>();
  private extras = new Set<HTMLElement>();

  /** `total` : nombre de mots clés. `wide` : le souffle traverse toute la grille. */
  constructor(private root: HTMLElement, private total: number, private wide: boolean) {}

  /** Place la barre sur `box` ; `cells` : ses cases, dans le même repère. */
  layout(box: Box, cells: Box[]) {
    this.w = box.right - box.left;
    this.ht = box.bottom - box.top;
    this.unit = cells[0].right - cells[0].left;
    this.across = this.w > this.ht;
    this.boxes = cells.map((c) => ({ left: c.left - box.left, top: c.top - box.top, right: c.right - box.left, bottom: c.bottom - box.top }));
    const m = this.unit * MARGIN, d = pixelRatio();
    Object.assign(this.plate.style, { left: `${box.left - m}px`, top: `${box.top - m}px`, width: `${this.w + 2 * m}px`, height: `${this.ht + 2 * m}px` });
    this.plate.width = Math.round((this.w + 2 * m) * d);
    this.plate.height = Math.round((this.ht + 2 * m) * d);
    this.rest();
  }

  paint(slots: Slot[]) {
    this.slots = slots;
    this.rest();
  }

  /** Avancement repris ou changé sans animation. */
  set(done: number) {
    this.done = done;
    this.rest();
  }

  // ───────────────────────────── dessin

  private rest() {
    if (!this.moving && this.boxes.length && this.slots.length) this.draw({ fill: this.done / this.total });
  }

  private draw(look: Look) {
    const g = this.plate.getContext("2d")!, d = pixelRatio(), m = this.unit * MARGIN;
    g.setTransform(1, 0, 0, 1, 0, 0);
    g.clearRect(0, 0, this.plate.width, this.plate.height);
    g.setTransform(d, 0, 0, d, m * d, m * d);
    g.textAlign = "center";
    g.textBaseline = "middle";
    g.save();
    this.bar(g, look, this.slots);
    g.restore();
    this.letters(g);
  }

  private bar(g: Ctx, { fill, shake = 0, seed = 0 }: Look, slots: Slot[]) {
    const { w, ht, unit: u, across, boxes } = this;
    g.translate(jitter(seed) * shake * u * 0.08, jitter(seed + 3) * shake * u * 0.05);
    g.save();
    g.shadowColor = "#0009";
    g.shadowBlur = 8 * pixelRatio();
    g.shadowOffsetY = 3 * pixelRatio();
    g.fillStyle = "#161b22";
    round(g, 0, 0, w, ht, 6);
    g.fill();
    g.restore();

    // Une graduation par case
    g.strokeStyle = "#ffffff14";
    g.lineWidth = 1;
    for (const b of boxes.slice(1)) {
      g.beginPath();
      if (across) {
        g.moveTo(b.left - 1, u * 0.15);
        g.lineTo(b.left - 1, ht - u * 0.15);
      } else {
        g.moveTo(u * 0.15, b.top - 1);
        g.lineTo(w - u * 0.15, b.top - 1);
      }
      g.stroke();
    }
    if (fill > 0) this.stripes(g, fill);

    // Le contour d'une case dorée reste visible
    g.strokeStyle = "#f0b429";
    g.lineWidth = Math.max(2, u * 0.055);
    boxes.forEach((b, i) => {
      if (!slots[i].gold || slots[i].letter) return;
      round(g, b.left + u * 0.09, b.top + u * 0.09, b.right - b.left - u * 0.18, b.bottom - b.top - u * 0.18, 3);
      g.stroke();
    });
    this.percent(g, fill, slots);
  }

  private stripes(g: Ctx, fill: number) {
    const { w, ht, unit: u, across } = this;
    const pad = u * 0.09, len = Math.max(0, ((across ? w : ht) - 2 * pad) * fill);
    g.save();
    round(g, pad, pad, across ? len : w - 2 * pad, across ? ht - 2 * pad : len, 4);
    g.clip();
    g.fillStyle = "#2ea043";
    g.fillRect(0, 0, w, ht);
    g.fillStyle = "#46c25a";
    const slant = across ? Math.min(w, ht) : ht;
    for (let x = -ht - w; x < w + ht; x += u * 0.62) {
      g.beginPath();
      g.moveTo(x, 0);
      g.lineTo(x + u * 0.31, 0);
      g.lineTo(x + u * 0.31 + slant, ht);
      g.lineTo(x + slant, ht);
      g.fill();
    }
    g.fillStyle = "#ffffff40";
    if (across) g.fillRect(0, pad, w, ht * 0.2);
    else g.fillRect(pad, 0, w * 0.2, ht);
    g.restore();
    if (fill >= 1) return;
    g.fillStyle = "#b6f5c0";
    if (across) g.fillRect(pad + len - 2.5, pad, 2.5, ht - 2 * pad);
    else g.fillRect(pad, pad + len - 2.5, w - 2 * pad, 2.5);
  }

  /** Le pourcentage, dans la case libre la plus proche du milieu (une case dorée seulement à défaut). */
  private percent(g: Ctx, fill: number, slots: Slot[]) {
    const { unit: u, across } = this, middle = (across ? this.w : this.ht) / 2;
    let best: Box | undefined, near = Infinity;
    this.boxes.forEach((b, i) => {
      if (slots[i].letter) return;
      const far = Math.abs((across ? b.left + b.right : b.top + b.bottom) / 2 - middle) + (slots[i].gold ? u * 0.6 : 0);
      if (far < near) [best, near] = [b, far];
    });
    if (!best) return;
    const x = (best.left + best.right) / 2, y = (best.top + best.bottom) / 2 + 1, text = `${Math.floor(fill * 100 + 0.01)}%`;
    g.font = `800 ${u * 0.34}px ${MONO}`;
    g.lineJoin = "round";
    g.lineWidth = u * 0.14;
    g.strokeStyle = "#0d1117cc";
    g.strokeText(text, x, y);
    g.fillStyle = "#fff";
    g.fillText(text, x, y);
  }

  /** Lettres déjà là (croisements) et numéros, par-dessus la barre, au style des cases du jeu. */
  private letters(g: Ctx) {
    const u = this.unit;
    this.boxes.forEach((b, i) => {
      const s = this.slots[i], solid = !!s.letter || s.on;
      if (solid) {
        g.fillStyle = s.on ? "#58a6ff" : s.ok ? "#dafbe1" : "#f6f8fa";
        round(g, b.left, b.top, b.right - b.left, b.bottom - b.top, 3);
        g.fill();
      }
      if (s.letter) {
        g.font = `700 ${u * 0.54}px ${MONO}`;
        g.fillStyle = s.on ? "#fff" : s.ok ? "#1a7f37" : "#0d1117";
        g.fillText(s.letter, (b.left + b.right) / 2, (b.top + b.bottom) / 2 + u * 0.03);
      }
      if (!s.num) return;
      g.save();
      g.font = `600 ${Math.max(7, u * 0.22)}px sans-serif`;
      g.fillStyle = solid ? "#57606a" : "#c9d1d9";
      g.textBaseline = "top";
      g.textAlign = "left";
      g.fillText(s.num, b.left + 2, b.top + 2);
      g.restore();
    });
  }

  // ───────────────────────────── moteur

  private run(ms: number, frame: (t: number) => void, end?: () => void) {
    const start = performance.now();
    let id = 0;
    const tick = () => {
      this.frames.delete(id);
      const t = performance.now() - start;
      frame(Math.min(t, ms));
      if (t >= ms) return end?.();
      id = requestAnimationFrame(tick);
      this.frames.add(id);
    };
    tick();
  }

  private animate(el: Element, frames: Keyframe[], options: KeyframeAnimationOptions, end?: () => void) {
    const a = el.animate(frames, options);
    this.anims.add(a);
    a.onfinish = () => {
      this.anims.delete(a);
      end?.();
    };
  }

  private drop(el: HTMLElement) {
    el.remove();
    this.extras.delete(el);
  }

  /** Coupe tout net et retire la barre : le mot est trouvé avant la fin de l'explosion, ou la partie se ferme. */
  stop() {
    this.frames.forEach((id) => cancelAnimationFrame(id));
    this.frames.clear();
    this.anims.forEach((a) => a.cancel());
    this.anims.clear();
    this.extras.forEach((el) => el.remove());
    this.extras.clear();
    this.root.classList.remove("lw-clip");
    this.plate.remove();
  }

  // ───────────────────────────── animations

  /** À l'ouverture de la grille, la barre et le cadre se posent. */
  appear(marks: HTMLElement[]) {
    for (const el of [this.plate, ...marks])
      this.animate(el, [{ opacity: 0, transform: "scale(1.08)" }, { opacity: 1, transform: "none" }], { duration: 220, delay: 380, easing: "cubic-bezier(.3,0,.2,1)", fill: "backwards" });
  }

  /** Le mot résiste. */
  shiver(marks: HTMLElement[]) {
    for (const el of [this.plate, ...marks]) this.animate(el, [0, -4, 4, -3, 2, 0].map((x) => ({ transform: `translateX(${x}px)` })), { duration: 280, composite: "add" });
  }

  /** Un mot clé, pas le dernier : la barre avance en dépassant un peu sa valeur, le cadre tremble. */
  advance(marks: HTMLElement[]) {
    const from = this.done / this.total, to = ++this.done / this.total;
    this.moving = true;
    this.run(
      ADVANCE_MS,
      (t) => {
        const k = t / ADVANCE_MS;
        const part = k < 0.5 ? 1.14 * easeOut(k * 2) : 1.14 - 0.14 * easeOut(k * 2 - 1);
        this.draw({ fill: from + (to - from) * part, shake: (1 - k) ** 2, seed: 1 + Math.floor(t / 45) });
      },
      () => {
        this.moving = false;
        this.rest();
      },
    );
    const amp = this.unit * 0.1, side = this.across ? 0.4 : 1;
    const swings = [0, 1, -0.8, 0.6, -0.4, 0.2, 0].map((v, i) => ({ transform: `translate(${v * amp * side}px, ${(this.across ? 1 : i % 2 ? 0.3 : -0.3) * v * amp}px)` }));
    for (const el of [this.plate, ...marks]) this.animate(el, swings, { duration: 420, composite: "add" });
  }

  /** Dernier mot clé : la barre monte à 100 %, puis plus rien ne bouge jusqu'à l'explosion (FILL_MS). */
  fill() {
    const from = this.done / this.total;
    this.done = this.total;
    this.moving = true;
    this.run(FILL_MS, (t) => {
      const k = clamp(t / RISE_MS);
      this.draw(k < 1 ? { fill: from + (1 - from) * k ** 2.2, shake: k * 0.3, seed: Math.floor(t / 40) } : { fill: 1 });
    });
  }

  /** Animations réduites : la barre et le cadre s'effacent en fondu. */
  fade(marks: HTMLElement[]) {
    for (const el of [this.plate, ...marks]) this.animate(el, [{ opacity: 1 }, { opacity: 0 }], { duration: FADE_MS, fill: "both" });
  }

  /** La barre se referme, le mot libéré s'illumine et les cases voisines sautent sans changer de couleur. */
  burst(marks: { frame: HTMLElement; ours: HTMLElement; theirs: HTMLElement }, cells: HTMLElement[], others: HTMLElement[]) {
    const { unit: u, w, ht, across } = this;
    const r = this.plate.getBoundingClientRect(), mx = r.left + r.width / 2, my = r.top + r.height / 2;
    const left = mx - w / 2, top = my - ht / 2;
    // La barre entière se referme : ses lettres sont déjà dans les cases, dessous
    const bare = this.slots.map((s) => ({ ...s, letter: "" }));
    this.plate.remove();
    this.root.classList.add("lw-clip");

    [marks.ours, marks.theirs].forEach((el, i) => {
      const y = i ? u : -u;
      this.animate(el, [{ opacity: 1, transform: "none" }, { opacity: 1, transform: `translateY(${y * 0.3}px) scale(1.2)`, offset: 0.4 }, { opacity: 0, transform: `translateY(${y * 0.8}px) scale(.8)` }], { duration: 380, fill: "both" });
    });
    this.animate(marks.frame, [{ opacity: 1, transform: "none", borderColor: "#f85149" }, { opacity: 0, transform: "scale(1.08, 1.5)", borderColor: "#3fb950" }], { duration: 300, fill: "both" });

    for (const el of cells) {
      const light = h("span", { class: "lw-free", "aria-hidden": "true" });
      el.append(light);
      this.extras.add(light);
      this.animate(light, [{ opacity: 0 }, { opacity: 1, offset: 0.08 }, { opacity: 1, offset: 0.35 }, { opacity: 0 }], { duration: 620, delay: 90, fill: "both" }, () => this.drop(light));
      this.animate(el, [{ transform: "scale(.8)" }, { transform: "scale(1.12)", offset: 0.5 }, { transform: "none" }], { duration: 300, delay: 90 });
    }
    for (const el of others) {
      const c = el.getBoundingClientRect();
      const far = Math.hypot(Math.max(left - c.right, 0, c.left - left - w), Math.max(top - c.bottom, 0, c.top - top - ht)) / u;
      if (!this.wide && far >= NEAR) continue;
      const force = 0.2 * (this.wide ? Math.max(0.3, 1 - far / 12) : 1 - far / 3.2);
      this.animate(el, [{ transform: "none" }, { transform: `scale(${1 + force})`, offset: 0.4 }, { transform: "none" }], { duration: 320, delay: 110 + far * 55, composite: "add" });
    }

    const layer = h("canvas", { class: "lw-layer", "aria-hidden": "true" }) as HTMLCanvasElement, d = pixelRatio(), g = layer.getContext("2d")!;
    layer.width = innerWidth * d;
    layer.height = innerHeight * d;
    g.scale(d, d);
    g.textAlign = "center";
    g.textBaseline = "middle";
    document.body.append(layer);
    this.extras.add(layer);
    this.run(
      BURST_MS,
      (t) => {
        g.clearRect(0, 0, innerWidth, innerHeight);
        const k = clamp(t / 260);
        if (k < 1) {
          const thin = 1.12 * (1 - k ** 2), long = 1 + k * 0.12;
          g.save();
          g.translate(mx, my);
          g.scale(across ? long : thin, across ? thin : long);
          g.translate(-w / 2, -ht / 2);
          this.bar(g, { fill: 1 }, bare);
          g.fillStyle = `rgba(255, 255, 255, ${k * 0.9})`;
          g.fillRect(0, 0, w, ht);
          g.restore();
        }
        // Un trait de lumière file le long du mot
        const q = clamp((t - 180) / 480);
        if (q <= 0 || q >= 1) return;
        const len = (across ? w : ht) * (1.1 + 2 * easeOut(q)), thick = u * 0.12 * (1 - q);
        g.globalAlpha = 1 - q;
        g.fillStyle = "#fff";
        if (across) g.fillRect(mx - len / 2, my - thick / 2, len, thick);
        else g.fillRect(mx - thick / 2, my - len / 2, thick, len);
        g.globalAlpha = 1;
      },
      () => this.drop(layer),
    );
  }
}
