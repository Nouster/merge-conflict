// Mot verrouillé (docs/mot-verrouille.md, partie 5) : l'objet qui couvre le mot, son avancée et sa rupture.
// Le rythme et l'explosion, communs à tous les univers ; le dessin de chacun est dans lockworlds.ts, les règles et le
// déroulé dans lockedword.ts.
import { h } from "./dom";
import type { Box } from "./fx";
import { MONO, Pen, type LockState, type LockWorld } from "./lockworlds";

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

/** Durées (ms) : avancée, montée à 100 %, arrêt complet, puis fin de l'effacement réduit. */
export const ADVANCE_MS = 460;
const RISE_MS = 370, HOLD_MS = 110;
export const FILL_MS = RISE_MS + HOLD_MS;
export const FADE_MS = 250;

/** Marge du canevas autour du mot, en cases : la place de ce qui dépasse. */
const MARGIN = 1;
/** Le souffle s'arrête aux cases proches, sauf dans une grille 5. */
const NEAR = 2.2;

const clamp = (x: number) => Math.max(0, Math.min(1, x));
const easeOut = (x: number) => 1 - (1 - clamp(x)) ** 3;
/** Hasard fixe, entre -1 et 1 : la même animation à chaque fois. */
const jitter = (n: number) => {
  const x = Math.sin(n * 127.1 + 11.7) * 43758.5453;
  return (x - Math.floor(x)) * 2 - 1;
};
const pixelRatio = () => Math.min(2, devicePixelRatio || 1);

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
  constructor(private root: HTMLElement, private total: number, private wide: boolean, private world: LockWorld) {}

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
    if (!this.moving && this.boxes.length && this.slots.length) this.draw({ level: this.done, rise: 0 });
  }

  /** Le pinceau de l'univers, centré sur le mot et couché le long de lui. */
  private pen(g: CanvasRenderingContext2D, slots: Slot[], at?: [number, number]) {
    const { w, ht, across } = this, length = across ? w : ht;
    if (!across) g.rotate(Math.PI / 2);
    g.textAlign = "center";
    g.textBaseline = "middle";
    const cells = this.boxes.map((b, i) => ({ from: (across ? b.left : b.top) - length / 2, to: (across ? b.right : b.bottom) - length / 2, free: !slots[i].letter, gold: slots[i].gold }));
    return new Pen(g, { unit: this.unit, length, thick: across ? ht : w, across, cells, at });
  }

  private draw(s: Omit<LockState, "total">, shake = 0, seed = 0) {
    const g = this.plate.getContext("2d")!, d = pixelRatio(), u = this.unit, m = u * MARGIN;
    g.setTransform(1, 0, 0, 1, 0, 0);
    g.clearRect(0, 0, this.plate.width, this.plate.height);
    g.setTransform(d, 0, 0, d, m * d, m * d);
    g.save();
    g.translate(this.w / 2 + jitter(seed) * shake * u * 0.08, this.ht / 2 + jitter(seed + 3) * shake * u * 0.05);
    this.world.draw(this.pen(g, this.slots), { ...s, total: this.total });
    g.restore();
    this.letters(g);
  }

  /** Contours dorés, lettres déjà là (croisements) et numéros, par-dessus l'objet, au style des cases du jeu. */
  private letters(g: CanvasRenderingContext2D) {
    const u = this.unit;
    g.textAlign = "center";
    g.textBaseline = "middle";
    this.boxes.forEach((b, i) => {
      const s = this.slots[i], solid = !!s.letter || s.on, w = b.right - b.left, ht = b.bottom - b.top;
      g.beginPath();
      if (solid) {
        g.fillStyle = s.on ? "#58a6ff" : s.ok ? "#dafbe1" : "#f6f8fa";
        g.roundRect(b.left, b.top, w, ht, 3);
        g.fill();
      } else if (s.gold) {
        g.strokeStyle = "#f0b429";
        g.lineWidth = Math.max(2, u * 0.055);
        g.roundRect(b.left + u * 0.09, b.top + u * 0.09, w - u * 0.18, ht - u * 0.18, 3);
        g.stroke();
      }
      if (s.letter) {
        g.font = `700 ${u * 0.54}px ${MONO}`;
        g.fillStyle = s.on ? "#fff" : s.ok ? "#1a7f37" : "#0d1117";
        g.fillText(s.letter, b.left + w / 2, b.top + ht / 2 + u * 0.03);
      }
      if (!s.num) return;
      g.save();
      g.font = `600 ${Math.max(7, u * 0.22)}px sans-serif`;
      g.fillStyle = solid ? "#57606a" : (this.world.num ?? "#c9d1d9");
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

  /** Un mot bref sous le mot, à la façon du terminal. */
  note(text: string, layer: HTMLElement) {
    const el = h("span", { class: "lw-note" }, text);
    this.extras.forEach((x) => x.classList.contains("lw-note") && this.drop(x));
    layer.append(el);
    this.extras.add(el);
    const m = this.unit * MARGIN, left = parseFloat(this.plate.style.left) + m, bottom = parseFloat(this.plate.style.top) + m + this.ht;
    el.style.left = `${Math.max(0, Math.min(left, layer.clientWidth - el.offsetWidth))}px`;
    el.style.top = `${Math.min(bottom + this.unit * 0.5, layer.clientHeight - el.offsetHeight)}px`;
    this.animate(el, [{ opacity: 0 }, { opacity: 1, offset: 0.1 }, { opacity: 1, offset: 0.8 }, { opacity: 0 }], { duration: 1200, fill: "both" }, () => this.drop(el));
  }

  /** À l'ouverture de la grille, la barre et le cadre se posent. */
  appear(marks: HTMLElement[]) {
    for (const el of [this.plate, ...marks])
      this.animate(el, [{ opacity: 0, transform: "scale(1.08)" }, { opacity: 1, transform: "none" }], { duration: 220, delay: 380, easing: "cubic-bezier(.3,0,.2,1)", fill: "backwards" });
  }

  /** Le mot résiste. */
  shiver(marks: HTMLElement[]) {
    for (const el of [this.plate, ...marks]) this.animate(el, [0, -4, 4, -3, 2, 0].map((x) => ({ transform: `translateX(${x}px)` })), { duration: 280, composite: "add" });
  }

  /** Un mot clé, pas le dernier : l'objet encaisse, le cadre tremble. */
  advance(marks: HTMLElement[]) {
    const from = this.done++;
    this.moving = true;
    this.run(
      ADVANCE_MS,
      (t) => {
        const k = t / ADVANCE_MS;
        const part = !this.world.overshoot ? easeOut(k) : k < 0.5 ? 1.14 * easeOut(k * 2) : 1.14 - 0.14 * easeOut(k * 2 - 1);
        this.draw({ level: from + part, rise: 0 }, (1 - k) ** 2, 1 + Math.floor(t / 45));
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

  /** Dernier mot clé : l'objet cède (la barre monte à 100 %), puis plus rien ne bouge jusqu'à la rupture (FILL_MS). */
  fill() {
    const level = this.done;
    this.done = this.total;
    this.moving = true;
    this.run(FILL_MS, (t) => {
      const rise = clamp(t / RISE_MS);
      this.draw({ level, rise }, rise < 1 ? rise * 0.3 : 0, Math.floor(t / 40));
    });
  }

  /** Animations réduites : l'objet et le cadre s'effacent en fondu. */
  fade(marks: HTMLElement[]) {
    for (const el of [this.plate, ...marks]) this.animate(el, [{ opacity: 1 }, { opacity: 0 }], { duration: FADE_MS, fill: "both" });
  }

  /** L'objet se rompt, le mot libéré s'illumine et les cases voisines sautent sans changer de couleur. */
  burst(marks: { frame: HTMLElement; ours: HTMLElement; theirs: HTMLElement }, cells: HTMLElement[], others: HTMLElement[]) {
    const { unit: u, w, ht } = this;
    const r = this.plate.getBoundingClientRect(), mx = r.left + r.width / 2, my = r.top + r.height / 2;
    const left = mx - w / 2, top = my - ht / 2;
    // L'objet part sans les lettres : elles sont déjà dans les cases, dessous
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
    document.body.append(layer);
    this.extras.add(layer);
    this.run(
      this.world.freeMs,
      (t) => {
        g.setTransform(d, 0, 0, d, 0, 0);
        g.clearRect(0, 0, innerWidth, innerHeight);
        g.translate(mx, my);
        g.save();
        this.world.free(this.pen(g, bare, [mx, my]), t, { level: this.total, total: this.total, rise: 1 });
        g.restore();
      },
      () => this.drop(layer),
    );
  }
}
