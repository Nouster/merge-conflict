// Animations du jeu, toutes inspirées du quotidien d'un développeur :
// pipeline de CI, conflit git, pull request mergée, terminal.
import { h } from "./dom";
import { getPrefs } from "./settings";

/** « Réduire les animations » (réglage du système ou du profil) : on ne garde alors que les changements de couleur. */
export const reducedMotion = () =>
  getPrefs().reducedMotion || (typeof matchMedia === "function" && matchMedia("(prefers-reduced-motion: reduce)").matches);

/** Vibration courte, seulement sur les téléphones qui la gèrent (pas les iPhone). */
export function vibrate(pattern: number | number[]) {
  try {
    if (getPrefs().vibrations && !reducedMotion()) navigator.vibrate?.(pattern);
  } catch {
    /* rien */
  }
}

export interface Box {
  left: number;
  top: number;
  right: number;
  bottom: number;
}

export const STEP = 110; // décalage entre deux étapes de la pipeline (ms)
/** Écart entre deux cases dorées qui s'allument quand la grille est validée (ms) : 1,5 s au plus pour tout le mot. */
export const goldStep = (n: number) => Math.min(300, 1500 / Math.max(1, n));
export const RUN = 420; // durée d'une étape avant son ✓ ou ✗ (ms)

/** Calque d'effets posé sur la grille : il ne capte jamais les clics. */
export class FxLayer {
  readonly el = h("div", { class: "fx-layer", "aria-hidden": "true" });
  private seq = 0;

  constructor(private wrap: HTMLElement) {}

  /** Rectangle d'un élément, en coordonnées du calque. */
  rel(el: Element): Box {
    const a = this.wrap.getBoundingClientRect();
    const b = el.getBoundingClientRect();
    return { left: b.left - a.left, top: b.top - a.top, right: b.right - a.left, bottom: b.bottom - a.top };
  }

  union(els: Element[]): Box {
    const boxes = els.map((e) => this.rel(e));
    return {
      left: Math.min(...boxes.map((b) => b.left)),
      top: Math.min(...boxes.map((b) => b.top)),
      right: Math.max(...boxes.map((b) => b.right)),
      bottom: Math.max(...boxes.map((b) => b.bottom)),
    };
  }

  /** Ajoute un élément au calque et le place près d'un mot sans sortir de la grille. */
  placeNear(el: HTMLElement, box: Box, across: boolean) {
    el.style.visibility = "hidden";
    this.el.append(el);
    const w = el.offsetWidth, ht = el.offsetHeight;
    const W = this.wrap.clientWidth, H = this.wrap.clientHeight;
    const midY = (box.top + box.bottom) / 2 - ht / 2;
    const midX = (box.left + box.right) / 2 - w / 2;
    const tries: [number, number, boolean][] = across
      ? [
          [box.right + 8, midY, box.right + 8 + w <= W],
          [box.right - w, box.top - ht - 6, box.top - ht - 6 >= 0],
          [box.right - w, box.bottom + 6, box.bottom + 6 + ht <= H],
        ]
      : [
          [midX, box.bottom + 6, box.bottom + 6 + ht <= H],
          [midX, box.top - ht - 6, box.top - ht - 6 >= 0],
          [box.right + 8, box.bottom - ht, box.right + 8 + w <= W],
        ];
    const [x, y] = (tries.find((t) => t[2]) ?? [midX, midY]) as [number, number];
    const left = Math.max(0, Math.min(W - w, x));
    el.style.left = `${left}px`;
    el.style.top = `${Math.max(-ht, Math.min(H, y))}px`;
    // Contre un bord : l'animation qui « rebondit » grandit vers l'intérieur, sans dépasser de l'écran
    if (left + w >= W - 12) el.style.transformOrigin = "right center";
    else if (left <= 12) el.style.transformOrigin = "left center";
    el.style.visibility = "";
  }

  /** Un nombre qui s'envole d'un point vers un élément (le score). */
  float(text: string | (Node | string)[], color: string, from: { x: number; y: number }, to: Element, delay = 0) {
    const el = h("div", { class: "fx-float" }, ...(typeof text === "string" ? [text] : text));
    el.style.color = color;
    el.style.left = `${from.x}px`;
    el.style.top = `${from.y}px`;
    el.style.opacity = "0";
    this.el.append(el);
    const t = this.rel(to);
    const dx = (t.left + t.right) / 2 - from.x - el.offsetWidth / 2;
    const dy = (t.top + t.bottom) / 2 - from.y - el.offsetHeight / 2;
    const anim = el.animate(
      [
        { opacity: 0, transform: "translate(0, 8px) scale(.6)" },
        { opacity: 1, transform: "translate(0, -18px) scale(1.15)", offset: 0.22 },
        { opacity: 0.9, transform: "translate(0, -18px) scale(1)", offset: 0.4 },
        { opacity: 0, transform: `translate(${dx}px, ${dy}px) scale(.5)` },
      ],
      { duration: 1100, delay, easing: "ease-in", fill: "both" },
    );
    anim.onfinish = () => el.remove();
  }

  /** Identifiant d'effet : un nettoyage ne touche pas un effet plus récent sur la même case. */
  tag(el: HTMLElement) {
    const id = String(++this.seq);
    el.dataset.fx = id;
    return id;
  }

  later(ms: number, fn: () => void) {
    window.setTimeout(fn, ms);
  }
}
