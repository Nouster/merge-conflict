// #671 La jauge des debugs ◆ : 5 emplacements dans la barre du haut, le vol des ◆ et la bulle accrochée au losange.
import { h } from "./dom";
import { reducedMotion } from "./fx";
import { PLAY } from "./playicon";
import { GOAL, TOKEN_CAP, gemLevel } from "./tokencore";
import "./debuggauge.css";

const PATH = "M6 .9 11.1 6 6 11.1 .9 6Z";
const GEM = `<svg viewBox="0 0 12 12"><path class="e" d="${PATH}"/><path class="f" d="${PATH}"/></svg>`;
const GOLD = "#f0b429";
/** Durée du fondu quand on touche la bulle (ms). */
const BYE_MS = 160;

export const gemIcon = () => h("span", { class: "g", "aria-hidden": "true", html: GEM });
export const playDisc = () => h("span", { class: "pl", "aria-hidden": "true", html: PLAY });

/** Une rangée de 5 losanges. */
export const gemRow = () => h("span", { class: "gems", "aria-hidden": "true" }, ...Array.from({ length: TOKEN_CAP }, () => h("i", { html: GEM })));

/** Remplit `tokens` losanges ; le suivant montre les `words` mots déjà enchaînés. */
export function paintGems(row: Element, tokens: number, words = 0) {
  [...row.children].forEach((el, i) => {
    const slot = el as HTMLElement;
    const next = i === tokens && words > 0;
    slot.classList.toggle("on", i < tokens);
    slot.classList.toggle("next", next);
    slot.classList.toggle("ready", next && words >= GOAL);
    slot.style.setProperty("--p", String(i < tokens ? 1 : next ? gemLevel(words) : 0));
  });
}

const center = (el: Element) => {
  const r = el.getBoundingClientRect();
  return { x: r.left + r.width / 2, y: r.top + r.height / 2 };
};

/** Rejoue une animation CSS courte. */
export function replay(el: Element | undefined, cls: string) {
  if (!el || reducedMotion()) return;
  el.classList.remove(cls);
  void (el as HTMLElement).offsetWidth;
  el.classList.add(cls);
}

/** Anneau et éclats. */
export function burst(at: Element | undefined, shards = 8, color = GOLD) {
  if (!at || reducedMotion()) return;
  const c = center(at);
  const box = h(
    "span",
    { class: "gem-burst", "aria-hidden": "true", style: `left: ${c.x}px; top: ${c.y}px; --c: ${color}` },
    h("u", {}),
    ...Array.from({ length: shards }, (_, i) => h("i", { style: `--a: ${(360 / shards) * i + 12}deg; --d: ${22 + (i % 3) * 9}px` })),
  );
  document.body.append(box);
  window.setTimeout(() => box.remove(), 700);
}

/** « +100 » qui monte et s'efface. */
export function floatText(at: Element, text: string) {
  if (reducedMotion()) return;
  const c = center(at);
  const el = h("span", { class: "gem-float", "aria-hidden": "true", style: `left: ${c.x}px; top: ${c.y}px` }, text);
  document.body.append(el);
  window.setTimeout(() => el.remove(), 900);
}

/** Un ◆ quitte `from`, se soulève, puis plonge vers `to` avec une traînée. */
function fly(from: Element, to: Element, o: { ms: number; big: number; end: number }): Promise<void> {
  const a = center(from);
  const side = a.x < innerWidth / 2 ? 1 : -1;
  const trail = Array.from({ length: 4 }, (_, i) => h("span", { class: `gem-fly t${i}`, "aria-hidden": "true", html: GEM }));
  document.body.append(...trail);
  const at = (t: number, b: { x: number; y: number }) => {
    const k = Math.max(0, Math.min(1, t)), lift = Math.min(1, k / 0.3), go = k < 0.3 ? 0 : ((k - 0.3) / 0.7) ** 2.2;
    const up = (1 - (1 - lift) ** 3) * 26;
    return {
      x: a.x + (b.x - a.x) * go + side * 60 * Math.sin(Math.PI * go),
      y: a.y - up * (1 - go) + (b.y - a.y) * go,
      scale: go ? o.big + (o.end - o.big) * go : 1 + (o.big - 1) * lift,
    };
  };
  const t0 = performance.now();
  return new Promise((done) => {
    const step = () => {
      const t = (performance.now() - t0) / o.ms;
      if (t >= 1 || !to.isConnected) {
        trail.forEach((el) => el.remove());
        return done();
      }
      const b = center(to); // la cible peut bouger : défilement, rotation
      trail.forEach((el, i) => {
        const p = at(t - i * 0.045, b);
        el.style.transform = `translate(${p.x}px, ${p.y}px) translate(-50%, -50%) scale(${p.scale * (1 - i * 0.17)}) rotate(${Math.max(0, t - i * 0.045) * 180}deg)`;
      });
      requestAnimationFrame(step);
    };
    step();
  });
}

const wait = (ms: number) => new Promise((r) => window.setTimeout(r, ms));

export class DebugGauge {
  readonly el = gemRow();
  /** ◆ gagné qui n'est pas encore arrivé dans son emplacement. */
  private held = false;
  private words = 0;

  /** `road` : mots enchaînés vers le ◆ de la grille, null quand il n'y en a plus à gagner. */
  paint(tokens: number, road: number | null) {
    const stock = Math.max(0, tokens - (this.held ? 1 : 0));
    const words = this.held ? GOAL : (road ?? 0);
    const slot = this.el.children[stock];
    paintGems(this.el, stock, words);
    if (words > this.words) replay(slot, "gem-step");
    // Série perdue : le losange tremble et se vide, sans texte
    else if (road === 0 && this.words > 0 && !this.held) {
      replay(slot, "gem-lost");
      burst(slot, 6, "#8b949e");
    }
    this.words = words;
  }

  /** Le ◆ vient d'être gagné : son emplacement reste « plein, pas encore acquis » jusqu'à l'arrivée du vol. */
  hold() {
    this.held = true;
  }

  /** Le ◆ gagné vole du mot à son emplacement ; `landed` met la jauge à jour. */
  async earn(from: Element, tokens: () => number, landed: () => void) {
    const slot = () => this.el.children[Math.max(0, tokens() - 1)];
    if (!reducedMotion()) {
      burst(from, 8);
      await fly(from, slot(), { ms: 900, big: 3.4, end: 1 });
    }
    this.held = false;
    if (!this.el.isConnected) return;
    landed();
    replay(slot(), "gem-pop");
    burst(slot(), 10);
  }

  /** Les ◆ dépensés, sur un stock de `had`, volent vers `to` ; `arrived` applique l'aide (tout de suite en animations réduites). */
  spend(cost: number, had: number, to: Element, arrived: () => void) {
    if (reducedMotion()) return arrived();
    const from = Array.from({ length: cost }, (_, i) => this.el.children[Math.max(0, had - 1 - i)]);
    from.forEach((slot) => replay(slot, "gem-out"));
    void Promise.all(
      from.map(async (slot, i) => {
        await wait(i * 130);
        await fly(slot, to, { ms: 560, big: 2.2, end: 1.6 });
      }),
    ).then(() => {
      if (!this.el.isConnected) return;
      burst(to, 8, "#58a6ff");
      replay(to, "gem-hit");
      arrived();
    });
  }

  /**
   * La bulle du debug, accrochée au losange `slot` : sous la jauge sur téléphone, au-dessus sur ordinateur
   * pour ne jamais couvrir la définition. La toucher la referme, sans sélectionner la case en dessous.
   */
  bubble(slot: number, content: (Node | string)[], ms: number): HTMLElement {
    const hud = this.el.closest<HTMLElement>(".hud")!;
    const note = h("p", { class: "tok-note dbg-bub", role: "status" });
    hud.append(note);
    // le texte arrive après la zone « status », pour être lu par les lecteurs d'écran
    requestAnimationFrame(() => {
      if (!note.isConnected) return;
      note.append(...content);
      const up = !matchMedia("(max-width: 700px), (pointer: coarse)").matches;
      const hr = hud.getBoundingClientRect();
      const x = center(this.el.children[Math.max(0, Math.min(TOKEN_CAP - 1, slot))]).x - hr.left;
      const left = up ? x - 22 : Math.max(8, Math.min(x - note.offsetWidth / 2, hr.width - note.offsetWidth - 8));
      note.classList.toggle("up", up);
      note.style.left = `${Math.round(left)}px`;
      note.style.setProperty("--ax", `${Math.round(x - left)}px`);
      note.style.setProperty("--ms", `${ms}ms`);
      window.setTimeout(() => note.remove(), ms);
    });
    note.addEventListener("pointerdown", (e) => e.preventDefault()); // le curseur reste dans la grille
    note.addEventListener("click", (e) => {
      e.stopPropagation();
      note.classList.add("bye");
      window.setTimeout(() => note.remove(), reducedMotion() ? 0 : BYE_MS);
    });
    return note;
  }
}
