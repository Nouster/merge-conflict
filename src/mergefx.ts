// Merge final du Setup : ce qui remplace les branches dorées, entre la chute des lettres et « merged +N ».
// Partout : les lettres du merge final volent en or jusqu'au score et arrivent à `ms`, comme les branches de Git.
import { h } from "./dom";
import { SYMBOLS, type SkinUni, type WonUni } from "./setupcore";
import { finaleWon } from "./wonfx";

const mid = (el: Element) => { const r = el.getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2 }; };

/** Un calque dessiné à chaque image, de 0 à `end` ms ; il s'efface sur les 400 dernières. */
function stage(layer: HTMLElement, end: number, draw: (c: CanvasRenderingContext2D, t: number, W: number, H: number) => void) {
  const el = h("canvas", { class: "mfx" }) as HTMLCanvasElement, d = Math.min(2, devicePixelRatio || 1), W = innerWidth, H = innerHeight;
  el.width = W * d;
  el.height = H * d;
  layer.prepend(el);
  const c = el.getContext("2d")!;
  c.scale(d, d);
  const t0 = performance.now();
  const step = (now: number) => {
    const t = Math.max(0, now - t0);
    if (t > end || !el.isConnected) return el.remove();
    el.style.opacity = String(Math.min(1, (end - t) / 400));
    draw(c, t, W, H);
    requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}

/** Les lettres du merge final, en or, une par case : elles arrivent au score à `ms`. */
function letters(layer: HTMLElement, cells: HTMLElement[], pill: HTMLElement, ms: number) {
  const to = mid(pill);
  cells.forEach((cell, i) => {
    const p = mid(cell), el = h("span", { class: "mfx-l", style: `left:${p.x}px;top:${p.y}px` }, cell.querySelector(".letter")?.textContent ?? "");
    layer.append(el);
    const x = to.x - p.x, y = to.y - p.y, late = (cells.length - 1 - i) * Math.min(90, 600 / cells.length);
    el.animate([{ opacity: 0, transform: "scale(.6)" }, { opacity: 1, transform: "scale(1.5)", offset: 0.25 }, { opacity: 1, transform: "scale(1.5)", offset: 0.4 }, { opacity: 1, offset: 0.95 }, { opacity: 0, transform: `translate(${x}px, ${y}px) scale(.7)` }], { duration: 1100, delay: Math.max(0, ms - 1100 - late), easing: "cubic-bezier(.5,0,.6,1)", fill: "both" });
  });
}

/** #551 Univers gagnés : le dessin prend l'écran, centré sur la grille, et sa bannière tombe avec « merged +N ». */
const won = (id: WonUni) => (layer: HTMLElement, cells: HTMLElement[], pill: HTMLElement, ms: number) => {
  const r = (cells[0].closest(".grid-wrap") ?? cells[0]).getBoundingClientRect(), end = ms / 0.66;
  stage(layer, end, (c, t, W, H) => {
    const s = Math.min(1, W / 480, H / 560);
    c.clearRect(0, 0, W, H);
    finaleWon(id, c, t / end, W, H, r.left + r.width / 2, Math.max(200 * s + 40, Math.min(H - 270 * s, r.top + r.height / 2)), s);
  });
  letters(layer, cells, pill, ms);
};

const RANKS = ["R", "D", "V", "10", "9", "8", "7"], SUITS = "♠♥♣♦";

export const FINALES: Record<SkinUni, (layer: HTMLElement, cells: HTMLElement[], pill: HTMLElement, ms: number) => void> = {
  silicium: won("silicium"),
  reseau: won("reseau"),
  ia: won("ia"),
  quantique: won("quantique"),
  /** Prod : la baie démarre, serveur par serveur, de bas en haut. */
  prod(layer, cells, pill, ms) {
    const r = (cells[0].closest(".grid-wrap") ?? cells[0]).getBoundingClientRect();
    const n = Math.max(4, Math.min(12, Math.round(r.height / 44)));
    const rack = h("div", { class: "mfx-rack", style: `left:${r.left}px;top:${r.top}px;width:${r.width}px;height:${r.height}px` }, ...Array.from({ length: n }, (_, i) => h("p", { style: `animation-delay:${(n - 1 - i) * ((ms - 700) / n)}ms` }, h("i", {}), h("i", {}), h("i", {}), h("b", {}, `pod-${String(n - i).padStart(2, "0")}`), h("u", {}), h("em", {}, "Running"))));
    layer.append(rack);
    letters(layer, cells, pill, ms);
    window.setTimeout(() => rack.classList.add("off"), ms + 150);
  },
  /** Bureau 98 : les cartes rebondissent et laissent leur trace, comme à la fin d'une réussite. */
  os98(layer, cells, pill, ms) {
    const s = innerWidth < 700 ? 40 : 62, tall = s * 1.4;
    let done = 0;
    const cards = Array.from({ length: 12 }, (_, i) => ({ x: innerWidth * (0.12 + ((i * 5) % 12) / 15), y: -tall, vx: (i % 2 ? 1 : -1) * (0.09 + ((i * 7) % 5) * 0.05) * (innerWidth < 700 ? 0.7 : 1.3), vy: 0, at: i * 150, k: i }));
    const card = (c: CanvasRenderingContext2D, o: (typeof cards)[number]) => {
      c.fillStyle = "#fff"; c.strokeStyle = "#000"; c.lineWidth = 1;
      c.fillRect(o.x, o.y, s, tall); c.strokeRect(o.x + 0.5, o.y + 0.5, s, tall);
      c.fillStyle = o.k % 2 ? "#d00000" : "#000";
      c.textAlign = "left"; c.font = `700 ${s * 0.3}px Tahoma, Verdana, sans-serif`; c.fillText(RANKS[o.k % 7], o.x + 4, o.y + s * 0.34);
      c.textAlign = "center"; c.font = `${s * 0.62}px serif`; c.fillText(SUITS[o.k % 4], o.x + s / 2, o.y + tall * 0.74);
    };
    stage(layer, ms + 1100, (c, t, _W, H) => {
      for (; done < t; done += 16) for (const o of cards) {
        if (done < o.at) continue;
        o.vy += 0.0024 * 16; o.x += o.vx * 16; o.y += o.vy * 16;
        if (o.y > H - tall) { o.y = H - tall; o.vy *= -0.78; }
        if (done % 32 === 0) card(c, o);
      }
    });
    letters(layer, cells, pill, ms);
  },
  /** Zero-day : l'écran est piraté par bandes, puis le tampon tombe. */
  zero(layer, cells, pill, ms) {
    const rnd = (n: number) => { const x = Math.sin(n * 127.1) * 43758.5453; return x - Math.floor(x); };
    stage(layer, ms + 700, (c, t, W, H) => {
      const f = Math.floor(t / 110), k = Math.min(1, t / (ms * 0.8)); // 9 images par seconde : des bandes, jamais un flash plein écran
      c.clearRect(0, 0, W, H);
      c.fillStyle = `rgba(11,11,11,${0.78 * k})`; c.fillRect(0, 0, W, H);
      c.font = "700 13px ui-monospace, Menlo, monospace"; c.textAlign = "left";
      for (let i = 0; i < 6 + k * 26; i++) {
        const y = rnd(i + 3) * H, x = rnd(f * 0.37 + i * 9) * W;
        c.fillStyle = i % 3 ? "#c6ff3d" : "#ff4fa0";
        c.globalAlpha = 0.25 + rnd(i) * 0.6;
        if (i % 2) c.fillRect(x - 60, y, 30 + rnd(i + f) * 140, 3 + rnd(i * 3) * 7);
        else c.fillText(Array.from({ length: 6 }, (_, j) => Math.floor(rnd(i * 7 + j + f) * 256).toString(16).toUpperCase().padStart(2, "0")).join(" "), x - 60, y);
      }
      c.globalAlpha = 1;
    });
    const r = (cells[0].closest(".grid-wrap") ?? cells[0]).getBoundingClientRect();
    window.setTimeout(() => layer.append(h("span", { class: "mfx-root", style: `left:${r.left + r.width / 2}px;top:${r.top + r.height * 0.5}px` }, "ACCÈS ROOT")), ms * 0.5);
    letters(layer, cells, pill, ms);
  },
  /** Kernel : la pluie de code tombe sur tout l'écran, les lettres d'or la remontent. */
  kernel(layer, cells, pill, ms) {
    const s = innerWidth < 700 ? 15 : 19;
    stage(layer, ms + 800, (c, t, W, H) => {
      const k = Math.min(1, t / 700);
      c.clearRect(0, 0, W, H);
      c.fillStyle = `rgba(2,10,5,${0.86 * k})`; c.fillRect(0, 0, W, H);
      c.font = `700 ${s}px ui-monospace, Menlo, monospace`; c.textAlign = "center";
      for (let i = 0; i * s < W; i++) {
        const v = 0.022 + ((i * 37) % 11) * 0.0024, late = ((i * 53) % 17) * 55, rows = Math.ceil(H / s) + 20;
        const head = Math.floor((t - late) * v * (19 / s)) % rows;
        if (t < late) continue;
        for (let j = 0; j < 16; j++) {
          const y = head - j;
          if (y < 0) break;
          c.fillStyle = j === 0 ? "#eafff0" : j < 4 ? "#5dff9b" : "#00c853";
          c.globalAlpha = 1 - j / 16;
          // pas de 11 : avec 13, « _ » se pose sur « / » et dessine un 7
          c.fillText(SYMBOLS[(i * 7 + y * 11 + (j === 0 ? Math.floor(t / 60) : 0)) % SYMBOLS.length], i * s + s / 2, y * s);
        }
      }
      c.globalAlpha = 1;
    });
    letters(layer, cells, pill, ms);
  },
};
