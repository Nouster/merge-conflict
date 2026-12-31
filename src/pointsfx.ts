// #449 Les points volent vers la pastille score : icônes Git pour un mot, branches dorées au merge final.
// Calque fixe sur la page : la pastille est dans la barre du haut, collante, même quand la grille défile.
import { fmtMult } from "./scorecore";
import { fmtNumber } from "./runcore";
import { h } from "./dom";
import { octicon, type Octicon } from "./octicons";
import { active } from "./setupkit";
import { wonById } from "./setupcore";
import { flyWon } from "./wonfx";
import { RISE_MS } from "./wonsound";
import { FINALES } from "./mergefx";

const ICONS: [Octicon, string][] = [
  ["git-commit", "#3fb950"], ["git-branch", "#58a6ff"], ["git-commit", "#3fb950"], ["check-circle", "#3fb950"], ["git-pull-request", "#a371f7"],
  ["git-commit", "#58a6ff"], ["tag", "#f0b429"], ["package", "#d29922"], ["git-merge", "#a371f7"], ["rocket", "#f0b429"],
];
const SCALE = [72, 74, 76, 79, 81]; // do pentatonique
const LETTERS = [69, 72, 74, 76, 79, 81, 84, 86, 88];

interface Point {
  x: number;
  y: number;
}

const center = (el: Element): Point => {
  const r = el.getBoundingClientRect();
  return { x: r.left + r.width / 2, y: r.top + r.height / 2 };
};

const at = (el: HTMLElement, p: Point) => {
  el.style.left = `${p.x}px`;
  el.style.top = `${p.y}px`;
  return el;
};

/** Anneau autour de la pastille (vert pour un mot, doré au merge final). */
function ring(layer: HTMLElement, p: Point, gold = false) {
  const el = at(h("span", { class: gold ? "pfx-ring gold" : "pfx-ring" }), p);
  layer.append(el);
  window.setTimeout(() => el.remove(), 550);
}

/** Ce qui vole dans chaque univers : des conteneurs, des feuilles copiées, des bits. */
const SHAPE: Record<string, (i: number) => string> = {
  prod: (i) => { const c = ["#38bdf8", "#f97316", "#34d399", "#fbbf24"][i % 4]; return `<svg viewBox="0 0 30 20"><rect width="30" height="20" rx="1.500" fill="${c}"/><path d="M5 3v14M10 3v14M15 3v14M20 3v14M25 3v14" stroke="#0a1220" stroke-opacity=".45" stroke-width="2"/></svg>`; },
  os98: () => `<svg viewBox="0 0 24 28"><path d="M2 1h14l6 6v20H2z" fill="#fff" stroke="#000" stroke-width="1.500"/><path d="M16 1v6h6" fill="#c0c0c0" stroke="#000" stroke-width="1.500"/><path d="M6 12h12M6 16h12M6 20h8" stroke="#000080" stroke-width="1.500"/></svg>`,
  zero: (i) => `<b>${"0110100101"[i]}</b>`,
  kernel: (i) => `<b>${"{;}=$[#]+/"[i]}</b>`,
};

export interface FlightHooks {
  /** Une note douce (hauteur MIDI), dans `delay` ms. */
  note(midi: number, delay: number): void;
  /** Univers gagnés (#551) : le son de l'arrivée `i`, dans `delay` ms, à la place des notes. */
  point(i: number, delay: number): void;
  /** Une icône arrive : `share` points de plus au score. */
  land(share: number): void;
}

/** « +N » vert au-dessus du mot, puis 10 icônes en arc jusqu'au score, qui ne monte qu'à leur arrivée. */
export function flyPoints(cells: Element[], pill: HTMLElement, pts: number, mult: number, hooks: FlightHooks) {
  const layer = h("div", { class: "pfx", "aria-hidden": "true" });
  document.body.append(layer);
  const from = cells.map(center), to = center(pill);
  const small = window.innerWidth < 700;
  const size = small ? 23 : 28;
  const xs = from.map((p) => p.x), top = Math.min(...from.map((p) => p.y));
  const tag = at(h("span", { class: "pfx-tag" }, `+${pts}`, mult > 1 ? h("span", { class: "fx-mult" }, `×${fmtMult(mult)}`) : ""), {
    x: (Math.min(...xs) + Math.max(...xs)) / 2,
    y: top - (small ? 32 : 45),
  });
  if (pts) layer.append(tag);
  window.setTimeout(() => tag.remove(), 900);
  const world = active("push"), won = wonById(world);

  const n = ICONS.length, step = 75, start = 100, landAt = 820;
  let landed = 0;
  const flyIcon = (i: number, name: Octicon, color: string) => {
    const p = from[i % from.length];
    const dx = to.x - p.x, dy = to.y - p.y;
    const side = (i % 2 ? 1 : -1) * (15 + ((i * 17) % (small ? 40 : 70)));
    const sq = at(h("span", { class: "pfx-sq", html: world === "git" ? octicon(name) : SHAPE[world](i) }), p);
    if (world !== "git") sq.classList.add(`w-${world}`);
    sq.style.cssText += `;width:${size}px;height:${size}px;margin:${-size / 2}px 0 0 ${-size / 2}px;color:${color}`;
    layer.append(sq);
    sq.animate(
      [
        { opacity: 0, transform: "scale(.4)" },
        { opacity: 1, transform: "scale(1.3)", offset: 0.1 },
        { opacity: 1, transform: `translate(${dx * 0.2 + side}px, ${dy * 0.25 - 30}px) rotate(-8deg)`, offset: 0.45 },
        { opacity: 1, offset: 0.96 },
        { opacity: 0, transform: `translate(${dx}px, ${dy}px) scale(.6)` },
      ],
      { duration: 850, delay: start + i * step, easing: "cubic-bezier(.45,0,.75,.6)", fill: "both" },
    );
    return sq;
  };
  if (won) flyWon(layer, won.id, from, to, n, start, step, landAt);
  ICONS.forEach(([name, color], i) => {
    const sq = won ? null : flyIcon(i, name, color);
    if (won) hooks.point(i, start + i * step + landAt);
    else if (i % 2 === 0) hooks.note(SCALE[i / 2], start + i * step + landAt);
    window.setTimeout(() => {
      sq?.remove();
      // Parts entières dont la somme fait exactement `pts`
      const total = Math.round((pts * (i + 1)) / n);
      hooks.land(total - landed);
      landed = total;
      if (i < n - 1) return;
      ring(layer, to);
      hooks.note(88, 80);
      window.setTimeout(() => layer.remove(), 600);
    }, start + i * step + landAt);
  });
}


export interface MergeHooks {
  note(midi: number, delay: number): void;
  /** La note qui monte avec le tronc. */
  rise(delay: number): void;
  /** Le tronc touche la pastille : « merged +N ». */
  hit(): void;
}

const SVG = "http://www.w3.org/2000/svg";
const LETTER_GAP = 110;
const BRANCHES_AT = 1150;
/** Instant du coup « merged +N », depuis le début (ms). */
export const HIT_AT = BRANCHES_AT + 2150;

/** Les lettres tombent dans les cases jaunes, puis une branche dorée par case rejoint un tronc qui monte au score. */
export function mergeFinale(cells: HTMLElement[], pill: HTMLElement, bonus: number, hooks: MergeHooks): HTMLElement {
  const layer = h("div", { class: "pfx", "aria-hidden": "true" });
  document.body.append(layer);
  cells.forEach((el, i) => {
    el.style.setProperty("--pfx-delay", `${i * LETTER_GAP}ms`);
    el.classList.add("pfx-drop");
    hooks.note(LETTERS[i % LETTERS.length], 200 + i * LETTER_GAP);
    window.setTimeout(() => el.classList.remove("pfx-drop"), 700 + i * LETTER_GAP);
  });

  window.setTimeout(() => {
    if (!pill.isConnected) return;
    const world = active("merge");
    if (world !== "git") {
      hooks.rise(wonById(world) ? HIT_AT - BRANCHES_AT - RISE_MS : 1600);
      return FINALES[world](layer, cells, pill, HIT_AT - BRANCHES_AT);
    }
    const to = center(pill), small = window.innerWidth < 700;
    // Point de jonction sous le score, sans sortir de l'écran
    const join = { x: Math.min(window.innerWidth - 24, to.x + (small ? 20 : 80)), y: to.y + (small ? 80 : 100) };
    const svg = document.createElementNS(SVG, "svg");
    layer.append(svg);
    const curve = (a: Point, b: Point) => `M${a.x} ${a.y} C ${a.x} ${a.y - (a.y - b.y) * 0.55}, ${b.x} ${b.y + (a.y - b.y) * 0.55}, ${b.x} ${b.y}`;
    const branch = (d: string, color: string, width: number, drawAt: number, fadeAt: number, dotAt: number, dot: number) => {
      const path = document.createElementNS(SVG, "path");
      path.setAttribute("d", d);
      path.setAttribute("pathLength", "1");
      path.setAttribute("class", "pfx-br");
      path.style.cssText = `stroke:${color};stroke-width:${width};filter:drop-shadow(0 0 6px ${color});animation-delay:${drawAt}ms, ${fadeAt}ms`;
      svg.append(path);
      const el = h("span", { class: "pfx-dot" });
      el.style.cssText = `offset-path:path('${d}');border-color:${color};width:${dot}px;height:${dot}px;animation-delay:${dotAt}ms`;
      layer.append(el);
    };
    cells.forEach((c, i) => branch(curve(center(c), join), "#d29922", 3, 300 + i * 90, 2300, 500 + i * 90, 14));
    branch(curve(join, to), "#f0b429", 9, 1350, 2500, 1600, 24);
    hooks.rise(1600);
  }, BRANCHES_AT);

  window.setTimeout(() => {
    if (pill.isConnected) {
      const to = center(pill), small = window.innerWidth < 700;
      const tag = at(h("span", { class: "pfx-tag gold" }, bonus ? `merged +${fmtNumber(bonus)}` : "merged"), { x: to.x, y: to.y + (small ? 46 : 44) });
      layer.append(tag);
      tag.style.left = `${Math.max(tag.offsetWidth / 2 + 8, to.x)}px`;
      ring(layer, to, true);
      window.setTimeout(() => ring(layer, to, true), 120);
    }
    hooks.hit();
    window.setTimeout(() => layer.remove(), 1750);
  }, HIT_AT);
  return layer;
}
