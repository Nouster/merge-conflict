// #481 Cascade : un mot qui croise des mots déjà trouvés les « merge ». Chaque case partagée explose à son tour et
// rapporte sa part du bonus. Tout s'ajoute par-dessus les animations du mot (« composite: add »), sans les modifier.
import { h } from "./dom";
import { octicon } from "./octicons";
import { reducedMotion, vibrate, type Box, type FxLayer } from "./fx";
import { cascadePoints, linkShares, linksOf } from "./scorecore";
import { sound } from "./audio";
import { active } from "./setupkit";
import { CASCADES, WAVE } from "./cascadefx";
import { cascadeTier } from "./pipecore";

interface CascadeCell {
  r: number;
  c: number;
  el: HTMLElement;
}
interface CascadeWord {
  index: number;
  cells: string[];
  solved: boolean;
}
export interface Link {
  cell: string;
  other: CascadeWord;
}
export interface CascadeHost {
  root: HTMLElement;
  /** #550 Examen : les effets, sans annoncer de points. */
  quiet?: boolean;
  /** #742 Grilles normales : la cascade grandit avec les étapes de la barre. */
  tiers?: boolean;
  fx: FxLayer;
  cells: Map<string, CascadeCell>;
  words: CascadeWord[];
  /** #601 Mot hors cascade : il n'en déclenche pas. */
  skip?(w: CascadeWord): boolean;
  /** Le score affiché, où volent les points. */
  score: HTMLElement;
  /** Le clavier fixé en bas de l'écran (téléphone), sinon null. */
  typing(): HTMLElement | null;
  /** `share` points arrivent au score. */
  land(share: number): void;
  /** #497 Combo que le mot aurait s'il était validé maintenant : la pastille montre le bonus déjà multiplié. */
  mult(w: CascadeWord): number;
}

/** À partir de 3 liaisons : « octopus merge » ; de 5 : « cthulhu merge » (le mot de Linus Torvalds pour un merge démesuré). */
const OCTOPUS = 3, CTHULHU = 5;

// Déroulé (ms)
const REST = 1000; // après la pipeline : « build passing » est posé et les points du mot volent déjà
const GAP = 230; // entre deux explosions
const ARM = 260; // la case s'embrase juste avant la première explosion
const LAND = 1000; // vol d'une part du bonus jusqu'au score
const OCTOPUS_AT = 520; // tampon, après la dernière explosion
const VEIL_AT = 260, CTHULHU_AT = 760; // l'écran s'assombrit une demi-seconde, puis la grille se soulève
const FADE = 350;
const STAMP_MS = 1500, CTHULHU_STAMP_MS = 2300;

// #742 Ce que chaque palier ajoute : hauteur du saut et portée (en cases), force de l'explosion, secousse (px)
const TIERS = [
  { up: 0, reach: 0, force: 0, shake: 0 },
  { up: 0.75, reach: 3.5, force: 0.8, shake: 2 },
  { up: 1.15, reach: 7, force: 1.7, shake: 5 },
  { up: 1.5, reach: Infinity, force: 2.8, shake: 9 },
];
const HOP_STEP = 24; // ms par case de distance
const hopMs = (tier: number) => 380 + 70 * tier;

const NOTES = [72, 76, 79, 84, 88, 91];
const EMBERS: [string, string][] = [["<", "#3fb950"], ["=", "#f0b429"], [">", "#f85149"], ["", "#f0883e"], ["", "#ffd58a"]];
const GOLD_GLYPHS = ["<", "=", ">", "◆", "", ""];
const GOLD_COLORS = ["#ffd866", "#3ddbb0", "#fff3c4", "#f0b429"];

const commits = (n: number) => `${n} commit${n > 1 ? "s" : ""}`;
const mergeIcon = () => h("span", { class: "cx-ico", html: octicon("git-merge") });

/** Joue une animation puis retire l'élément. */
function burn(el: HTMLElement, frames: Keyframe[], options: KeyframeAnimationOptions) {
  el.animate(frames, { fill: "both", ...options }).onfinish = () => el.remove();
}

/** S'ajoute aux animations en cours de l'élément, sans les remplacer. */
const nudge = (el: Element, frames: Keyframe[], duration: number, delay = 0) => el.animate(frames, { duration, delay, easing: "ease-out", composite: "add" });

/** Secousse du plateau, amortie. */
const shake = (el: Element, swings: number[], amp: number, duration: number) =>
  nudge(el, swings.map((v, i) => ({ transform: `translate(${v * amp}px, ${(i % 2 ? -1 : 1) * v * amp * 0.6}px)` })), duration);

/** Surface de la grille cachée par un élément `w` × `ht` posé en (x, y). */
const covered = (x: number, y: number, w: number, ht: number, boxes: Box[]) =>
  boxes.reduce((sum, b) => sum + Math.max(0, Math.min(x + w, b.right) - Math.max(x, b.left)) * Math.max(0, Math.min(y + ht, b.bottom) - Math.max(y, b.top)), 0);

export class Cascade {
  private tag: { el: HTMLElement; word: CascadeWord; id: string } | null = null;
  private selected: CascadeWord | null = null;
  /** #675 Mot dont la pastille a été écartée : elle revient quand on quitte ce mot puis qu'on y revient. */
  private dismissed: number | null = null;
  /** Pas de pastille avant cet instant : une cascade (ou la pipeline du mot) se joue. */
  private quietUntil = 0;
  private quietTimer = 0;
  private playing = 0;
  private layers = new Set<HTMLElement>();
  private timers: number[] = [];

  constructor(private g: CascadeHost) {}

  /** Cases du mot partagées avec un mot déjà trouvé. */
  links(w: CascadeWord): Link[] {
    if (this.g.skip?.(w)) return [];
    return linksOf(w, this.g.words, (other) => other.solved);
  }

  /** Temps avant la fin de la cascade en cours (ms). */
  wait() {
    return Math.max(0, this.quietUntil - performance.now());
  }

  /** Coupe tout net : la partie se ferme, ou l'aperçu du Setup passe à autre chose. */
  destroy() {
    window.clearTimeout(this.quietTimer);
    this.timers.forEach((t) => window.clearTimeout(t));
    this.timers = [];
    for (const layer of this.layers) layer.remove();
    this.layers.clear();
    this.g.root.querySelectorAll(".cx-arm").forEach((el) => el.remove());
    this.g.root.classList.remove("cx-clip");
    this.playing = this.quietUntil = 0;
  }

  // ───────────────────────────── pastille

  /** Mot sélectionné (null : aucun à annoncer) : le bonus s'affiche à côté du mot, les cases gardent leurs couleurs. */
  select(w: CascadeWord | null) {
    this.selected = w;
    if (w && w.index !== this.dismissed) this.dismissed = null;
    window.clearTimeout(this.quietTimer);
    const wait = this.quietUntil - performance.now();
    if (wait > 0) {
      this.hideTag();
      this.quietTimer = window.setTimeout(() => this.select(this.selected), wait);
      return;
    }
    const n = w ? this.links(w).length : 0;
    if (!w || !n || w.index === this.dismissed || !this.g.root.isConnected) return this.hideTag();
    const m = this.g.mult(w);
    const id = `${w.index}:${n}:${m}`;
    if (this.tag?.id !== id) {
      this.hideTag();
      const el = h(
        "div",
        { class: `cx-tag t${Math.min(n, 6)}`, "aria-hidden": "true" },
        mergeIcon(),
        `merge ${commits(n)} `,
        this.g.quiet ? null : h("b", {}, `+${cascadePoints(n, m)}`),
        h("span", { class: "dots" }, ...Array.from({ length: n }, () => h("i"))),
      );
      // #675 Toucher la pastille l'écarte, sans sélectionner la case qu'elle couvre
      el.addEventListener("pointerdown", (e) => { e.preventDefault(); e.stopPropagation(); });
      el.addEventListener("click", (e) => {
        e.stopPropagation();
        this.dismiss(el, w);
      });
      this.g.fx.el.append(el);
      this.tag = { el, word: w, id };
    } else if (!this.outOfView(this.tag.el)) return; // une lettre tapée ne déplace pas la pastille
    this.layout();
  }

  private dismiss(el: HTMLElement, w: CascadeWord) {
    this.dismissed = w.index;
    if (reducedMotion()) return this.hideTag();
    el.classList.add("bye");
    window.setTimeout(() => { if (this.tag?.el === el) this.hideTag(); }, 160);
  }

  private hideTag() {
    this.tag?.el.remove();
    this.tag = null;
  }

  /** Partie visible de la zone de grille : sur téléphone, entre la barre du haut et le clavier. */
  private zone(): Box {
    const { fx, root, typing } = this.g;
    const zone = fx.rel(fx.el.closest(".grid-wrap") ?? fx.el);
    const keyboard = typing();
    if (keyboard) {
      zone.top = Math.max(zone.top, fx.rel(root.querySelector(".topbar")!).bottom);
      zone.bottom = Math.min(zone.bottom, fx.rel(keyboard).top);
    }
    return zone;
  }

  private outOfView(el: HTMLElement) {
    const zone = this.zone(), top = el.offsetTop;
    return top < zone.top || top + el.offsetHeight > zone.bottom;
  }

  /** Place la pastille près du mot, là où elle cache le moins de cases, et jamais sur son propre mot. */
  layout() {
    if (!this.tag) return;
    const { el, word } = this.tag;
    const { fx, cells } = this.g;
    const w = el.offsetWidth, ht = el.offsetHeight, margin = 4, step = 6;
    const zone = this.zone();
    const all = [...cells.values()].map((c) => fx.rel(c.el));
    const own = word.cells.map((k) => fx.rel(cells.get(k)!.el));
    const box = fx.union(word.cells.map((k) => cells.get(k)!.el));
    const minX = zone.left + margin, maxX = Math.max(minX, zone.right - w - margin);
    const minY = zone.top + margin, maxY = Math.max(minY, zone.bottom - ht - margin);
    let best = { cost: Infinity, x: minX, y: minY };
    for (let x = minX; x <= maxX; x += step)
      for (let y = minY; y <= maxY; y += step) {
        const gapX = Math.max(0, box.left - (x + w), x - box.right), gapY = Math.max(0, box.top - (y + ht), y - box.bottom);
        const far = Math.hypot(gapX, gapY) * 14 + Math.abs(x + w / 2 - (box.left + box.right) / 2) * 0.4;
        if (far >= best.cost) continue;
        const cost = far + covered(x, y, w, ht, all) + covered(x, y, w, ht, own) * 30;
        if (cost < best.cost) best = { cost, x, y };
      }
    el.style.left = `${best.x}px`;
    el.style.top = `${best.y}px`;
  }

  // ───────────────────────────── cascade

  /**
   * Après un mot juste : sa pipeline (`end` ms) va à son terme, puis les liaisons explosent une à une.
   * Renvoie le temps à attendre (ms) avant que l'écran soit de nouveau libre.
   */
  play(w: CascadeWord, links: Link[], end: number, mult = 1): number {
    const n = links.length, still = reducedMotion();
    const last = end + REST + (n - 1) * GAP;
    let total = end + 500; // sans liaison : le temps de lire « build passing »
    if (still) total = n ? STAMP_MS + FADE : 0;
    else if (n >= CTHULHU) total = last + CTHULHU_AT + CTHULHU_STAMP_MS + FADE;
    else if (n >= OCTOPUS) total = last + OCTOPUS_AT + STAMP_MS + FADE;
    else if (n) total = last + LAND;
    // Le mot validé compte (déjà « trouvé » ici), comme sur la barre
    const words = this.g.words;
    const tier = this.g.tiers && n && !still ? cascadeTier(words.filter((x) => x.solved).length, words.length) : 0;
    // Grande grille : les derniers sauts finissent avant la suite (le merge final)
    if (tier) total = Math.max(total, last + this.farthest(links[n - 1].cell, TIERS[tier].reach) * HOP_STEP + hopMs(tier));
    this.quietUntil = Math.max(this.quietUntil, performance.now() + total);
    this.hideTag();
    if (!n) return total;
    if (still) {
      this.stamp(w, links, true, mult);
      return total;
    }

    const { root, cells } = this.g, skin = `cxw-${active("cascade")}`;
    const layer = h("div", { class: `cx-layer ${skin}`, "aria-hidden": "true" });
    this.layers.add(layer);
    document.body.append(layer);
    const later = (ms: number, fn: () => void) => void this.timers.push(window.setTimeout(() => root.isConnected && fn(), ms));

    later(end + REST - ARM, () => {
      this.playing++;
      root.classList.add("cx-clip"); // rien ne dépasse de l'écran pendant les secousses
      for (const l of links) cells.get(l.cell)!.el.append(h("span", { class: `cx-arm ${skin}`, "aria-hidden": "true" }));
    });
    linkShares(n, mult).forEach((pts, i) => later(end + REST + i * GAP, () => this.explode(layer, links[i], i, pts, tier, n, links[i - 1])));
    if (n >= CTHULHU) {
      const veil = h("span", { class: "cx-veil" });
      later(last + VEIL_AT, () => layer.prepend(veil));
      later(last + CTHULHU_AT, () => {
        veil.classList.add("out");
        this.goldenWave(layer, w);
        this.stamp(w, links, false, mult);
      });
    } else if (n >= OCTOPUS) later(last + OCTOPUS_AT, () => this.stamp(w, links, false, mult));
    later(Math.max(total, last + LAND) + 300, () => {
      layer.remove();
      this.layers.delete(layer);
      if (!--this.playing) root.classList.remove("cx-clip");
    });
    return total;
  }

  /** Distance (en cases) de la case la plus lointaine qui saute. */
  private farthest(key: string, reach: number) {
    const from = this.g.cells.get(key)!;
    return Math.max(...[...this.g.cells.values()].map((c) => Math.hypot(c.c - from.c, c.r - from.r)).filter((d) => d <= reach));
  }

  /** #742 Les cases sautent en cercles depuis l'explosion, et tout le mot relié avec elles. */
  private hop(from: CascadeCell, other: CascadeWord, size: number, tier: number, n: number) {
    const T = TIERS[tier];
    for (const [k, c] of this.g.cells) {
      const d = Math.hypot(c.c - from.c, c.r - from.r);
      if (d > T.reach && !other.cells.includes(k)) continue;
      const up = ((size * T.up) / (1 + 0.35 * (n - 1))) * Math.max(0.45, 1 - d / 22);
      nudge(c.el, [
        { transform: "translateY(0) scale(1)", easing: "cubic-bezier(.2,.7,.4,1)" },
        { transform: `translateY(${-up}px) scale(${1 + 0.06 * tier})`, offset: 0.36, easing: "cubic-bezier(.6,0,.8,.4)" },
        { transform: "translateY(0) scale(1)", offset: 0.74 },
        { transform: `translateY(${-up * 0.18}px) scale(1)`, offset: 0.87 },
        { transform: "translateY(0) scale(1)" },
      ], hopMs(tier), d * HOP_STEP).id = "cx-hop";
    }
  }

  /** Une liaison explose ; `i` est son rang : chacune est plus forte que la précédente. */
  private explode(layer: HTMLElement, { cell: key, other }: Link, i: number, pts: number, tier: number, n: number, prev?: Link) {
    const { fx, cells, score } = this.g;
    const cell = cells.get(key)!;
    const swell = 1 + i * 0.45, force = swell + TIERS[tier].force;
    cell.el.querySelector(".cx-arm")?.remove();
    const r = cell.el.getBoundingClientRect(), size = r.width;
    const at = { x: r.left + size / 2, y: r.top + size / 2 };
    const p = prev && cells.get(prev.cell)!.el.getBoundingClientRect();

    const world = active("cascade"), from = other.cells.indexOf(key);
    if (world !== "git") {
      const path = other.cells
        .map((k, j) => ({ k, far: Math.abs(j - from) }))
        .filter((c) => c.far)
        .sort((a, b) => a.far - b.far)
        .map((c) => {
          const b = cells.get(c.k)!.el.getBoundingClientRect();
          return { x: b.left + b.width / 2, y: b.top + b.height / 2 };
        });
      CASCADES[world]({ layer, at, from: p && { x: p.left + p.width / 2, y: p.top + p.height / 2 }, size, force, rank: i, path });
    } else {
      burn(this.disc(layer, "cx-flash", at, size * (2 + force)), [{ opacity: 0.95, transform: "scale(.3)" }, { opacity: 0, transform: "scale(1)" }], { duration: 320, easing: "ease-out" });
      burn(this.disc(layer, "cx-ring", at, size * (2.2 + 1.5 * force)), [{ opacity: 1, transform: "scale(.12)" }, { opacity: 0.8, offset: 0.5 }, { opacity: 0, transform: "scale(1)" }], { duration: 520, easing: "cubic-bezier(.1,.7,.3,1)" });
      this.embers(layer, at, size, force, 10 + 4 * i);
    }

    // La case enfle, ses voisines sont poussées
    nudge(cell.el, [{ transform: "scale(1)", zIndex: 3 }, { transform: `scale(${1.25 + i * 0.07 + tier * 0.2})`, zIndex: 3, offset: 0.25 }, { transform: "scale(1)", zIndex: 3 }], 380);
    const reach = 1.6 + force;
    for (const c of cells.values()) {
      const dx = c.c - cell.c, dy = c.r - cell.r, d = Math.hypot(dx, dy);
      if (!d || d > reach) continue;
      const push = (size * 0.17 * swell * (1 - d / (reach + 0.6))) / d;
      nudge(c.el, [{ transform: "translate(0, 0)" }, { transform: `translate(${dx * push}px, ${dy * push}px)`, offset: 0.3 }, { transform: "translate(0, 0)" }], 340, d * 22);
    }
    if (tier) this.hop(cell, other, size, tier, n);
    // L'onde court le long du mot relié : on voit ce que la liaison connecte
    other.cells.forEach((k, j) => this.glow(cells.get(k)!.el, `cx-glow cxw-${world}`, 1, 460, Math.abs(j - from) * 45));
    shake(fx.el.parentElement!, [0, 1, -0.8, 0.5, 0], 1.5 + i * 1.3 + TIERS[tier].shake, 260 + 60 * tier);

    if (pts && !this.g.quiet) {
      const b = fx.rel(cell.el);
      fx.float(`+${pts}`, "#ffb454", { x: b.left - 4, y: b.top - 14 }, score);
      window.setTimeout(() => this.g.land(pts), LAND);
    }
    sound.sfx("boom", 0, i + tier);
    sound.sfx("pt", 30, NOTES[Math.min(i, NOTES.length - 1)]);
    vibrate(12 + i * 10 + tier * 12);
  }

  /** Disque centré sur un point de l'écran. */
  private disc(layer: HTMLElement, cls: string, at: { x: number; y: number }, px: number) {
    const el = h("span", { class: cls });
    el.style.cssText = `left:${at.x - px / 2}px;top:${at.y - px / 2}px;width:${px}px;height:${px}px`;
    layer.append(el);
    return el;
  }

  private shard(layer: HTMLElement, at: { x: number; y: number }, glyph: string, color: string, px: number) {
    const el = h("span", { class: glyph ? "cx-shard" : "cx-shard dot" }, glyph);
    el.style.cssText = `left:${at.x}px;top:${at.y}px;color:${color};font-size:${px}px`;
    layer.append(el);
    return el;
  }

  /** Une lueur passe sur une case. */
  private glow(cell: HTMLElement, cls: string, opacity: number, duration: number, delay: number) {
    const el = h("span", { class: cls, "aria-hidden": "true" });
    cell.append(el);
    burn(el, [{ opacity: 0 }, { opacity, offset: 0.3 }, { opacity: 0 }], { duration, delay });
  }

  /** Le conflit vole en éclats : ses marqueurs partent dans tous les sens. */
  private embers(layer: HTMLElement, at: { x: number; y: number }, size: number, force: number, count: number) {
    for (let k = 0; k < count; k++) {
      const [glyph, color] = EMBERS[k % EMBERS.length];
      // Dispersion fixe, sans hasard : la même explosion à chaque fois
      const angle = (k / count) * Math.PI * 2 + ((k * 37) % 10) / 14;
      const far = size * (1.1 + ((k * 53) % 10) / 9) * (0.8 + force * 0.4);
      const dx = Math.cos(angle) * far, dy = Math.sin(angle) * far, turn = k % 2 ? 1 : -1;
      burn(
        this.shard(layer, at, glyph, color, size * 0.42),
        [
          { opacity: 1, transform: "translate(-50%, -50%) scale(1.3)" },
          { opacity: 1, transform: `translate(calc(-50% + ${dx * 0.85}px), calc(-50% + ${dy * 0.85}px)) rotate(${turn * 140}deg)`, offset: 0.5 },
          { opacity: 0, transform: `translate(calc(-50% + ${dx}px), calc(-50% + ${dy + size * 0.9}px)) rotate(${turn * 260}deg) scale(.5)` },
        ],
        { duration: 620 + (k % 4) * 60, easing: "cubic-bezier(.15,.75,.4,1)" },
      );
    }
  }

  /** « cthulhu merge » : toute la grille se soulève en vague dorée depuis le mot, sous une pluie de marqueurs. */
  private goldenWave(layer: HTMLElement, w: CascadeWord) {
    const { fx, cells } = this.g;
    const mine = w.cells.map((k) => cells.get(k)!);
    const centers = mine.map((m) => {
      const r = m.el.getBoundingClientRect();
      return { x: r.left + r.width / 2, y: r.top + r.height / 2 };
    });
    const world = active("cascade"), glyphs = world === "git" ? GOLD_GLYPHS : WAVE[world];
    const size = mine[0].el.getBoundingClientRect().width;
    for (const c of cells.values()) {
      const delay = Math.min(...mine.map((m) => Math.hypot(c.c - m.c, c.r - m.r))) * 60;
      nudge(c.el, [{ transform: "translateY(0) scale(1)" }, { transform: `translateY(${-size * 0.32}px) scale(1.1)`, offset: 0.4 }, { transform: "translateY(0) scale(1)" }], 480, delay);
      this.glow(c.el, "cx-glow gold", 0.9, 620, delay);
    }
    const middle = centers[Math.floor(centers.length / 2)];
    [1, 0.72].forEach((scale, k) =>
      burn(this.disc(layer, "cx-ring rare", middle, Math.max(window.innerWidth, 700) * 1.2 * scale), [{ opacity: 1, transform: "scale(.04)" }, { opacity: 0, transform: "scale(1)" }], { duration: 900, delay: k * 130, easing: "cubic-bezier(.1,.7,.3,1)" }),
    );
    for (let k = 0; k < 56; k++) {
      const el = this.shard(layer, centers[k % centers.length], glyphs[k % glyphs.length], GOLD_COLORS[k % GOLD_COLORS.length], size * (0.4 + (k % 3) * 0.14));
      const angle = -Math.PI / 2 + (((k * 61) % 100) / 100 - 0.5) * 2.6, speed = size * (3 + ((k * 37) % 10) / 2.6);
      const dx = Math.cos(angle) * speed, dy = Math.sin(angle) * speed, turn = k % 2 ? 1 : -1;
      burn(
        el,
        [
          { opacity: 1, transform: "translate(-50%, -50%) scale(1.3)", easing: "cubic-bezier(.1,.7,.4,1)" },
          { opacity: 1, transform: `translate(${dx}px, ${dy}px) rotate(${turn * 200}deg)`, offset: 0.38, easing: "cubic-bezier(.5,0,.9,.6)" },
          { opacity: 0, transform: `translate(${dx * 1.35}px, ${dy + size * 9}px) rotate(${turn * 620}deg)` },
        ],
        { duration: 1500 + (k % 5) * 120, delay: (k % 7) * 22 },
      );
    }
    shake(fx.el.parentElement!, [0, 1, -0.9, 0.7, -0.45, 0.2, 0], 7, 480);
    sound.sfx("cthulhu");
  }

  /** Tampon sur le mot, avec un tentacule vers chaque mot relié ; `still` : sans animation, juste le total (× combo `mult`, #497). */
  private stamp(w: CascadeWord, links: Link[], still: boolean, mult: number) {
    const { fx, cells } = this.g;
    const n = links.length, rare = n >= CTHULHU;
    const box = fx.union(w.cells.map((k) => cells.get(k)!.el));
    const el = h(
      "div",
      { class: `cx-stamp${still ? " still" : ""}${rare ? " rare" : ""}` },
      n >= OCTOPUS ? h("span", { class: "cx-name" }, mergeIcon(), rare ? "cthulhu merge" : "octopus merge") : null,
      h("span", { class: "cx-sub" }, `${commits(n)} `, this.g.quiet ? null : h("b", {}, `+${cascadePoints(n, mult)}`)),
    );
    fx.el.append(el);
    const place = (mid: number, size: number, room: number) => Math.max(0, Math.min(room - size, mid - size / 2));
    const left = place((box.left + box.right) / 2, el.offsetWidth, fx.el.clientWidth);
    const top = place((box.top + box.bottom) / 2, el.offsetHeight, fx.el.clientHeight);
    el.style.left = `${left}px`;
    el.style.top = `${top}px`;
    if (!still) {
      const arms = this.tentacles(links, { x: left + el.offsetWidth / 2, y: top + el.offsetHeight / 2 }, rare);
      el.before(arms);
      const leave = (rare ? CTHULHU_STAMP_MS : STAMP_MS) - 550; // ils se retirent avant le tampon
      fx.later(leave, () => arms.classList.add("fx-out"));
      fx.later(leave + FADE, () => arms.remove());
      if (!rare) sound.sfx("octopus", 0, n);
      vibrate(rare ? [50, 40, 50, 40, 140] : [30, 40, 60]);
    }
    const stay = rare && !still ? CTHULHU_STAMP_MS : STAMP_MS;
    fx.later(stay, () => el.classList.add("fx-out"));
    fx.later(stay + FADE, () => el.remove());
  }

  private tentacles(links: Link[], to: { x: number; y: number }, rare: boolean) {
    const { fx, cells } = this.g;
    const paths = links.map(({ cell, other }, i) => {
      // Le tentacule va chercher le bout le plus loin du mot relié
      const ends = other.cells, far = ends.indexOf(cell) * 2 >= ends.length - 1 ? ends[0] : ends[ends.length - 1];
      const b = fx.rel(cells.get(far)!.el);
      const x = (b.left + b.right) / 2, y = (b.top + b.bottom) / 2;
      const bend = i % 2 ? 26 : -26, steep = Math.abs(y - to.y) > Math.abs(x - to.x);
      const mid = { x: (x + to.x) / 2 + (steep ? bend : 0), y: (y + to.y) / 2 + (steep ? 0 : bend) };
      return `<path pathLength="1" d="M${x} ${y}Q${mid.x} ${mid.y} ${to.x} ${to.y}"/><circle cx="${x}" cy="${y}" r="5"/>`;
    });
    return h("span", { class: rare ? "cx-arms rare" : "cx-arms", html: `<svg width="${fx.el.clientWidth}" height="${fx.el.clientHeight}">${paths.join("")}</svg>` });
  }
}
