// #551 Les effets des univers gagnés aux examens, dessinés sur un canvas et repris de la maquette validée :
// une touche, les points qui filent au score, une liaison de cascade et le merge final.
import { h } from "./dom";
import { reducedMotion } from "./fx";
import { active } from "./setupkit";
import { wonById, type WonUni } from "./setupcore";

interface Point { x: number; y: number }
type G = CanvasRenderingContext2D;
type XY = readonly [number, number];

const clamp = (v: number) => Math.max(0, Math.min(1, v));
const disc = (g: G, x: number, y: number, r: number) => { g.beginPath(); g.arc(x, y, Math.max(0, r), 0, 7); g.fill(); };
const ring = (g: G, x: number, y: number, r: number) => { g.beginPath(); g.arc(x, y, Math.max(0, r), 0, 7); g.stroke(); };
/** Une ligne brisée, tracée jusqu'à la part `p`. */
const line = (g: G, pts: XY[], p = 1) => {
  let n = (pts.length - 1) * p;
  g.beginPath();
  g.moveTo(...pts[0]);
  for (let i = 1; i < pts.length && n > 0; i++, n--) {
    const a = pts[i - 1], b = pts[i], k = Math.min(1, n);
    g.lineTo(a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k);
  }
  g.stroke();
};
/** Un point d'une courbe de Bézier à un seul point de contrôle. */
const bend = (a: XY, m: XY, b: XY, q: number): XY => [(1 - q) ** 2 * a[0] + 2 * (1 - q) * q * m[0] + q * q * b[0], (1 - q) ** 2 * a[1] + 2 * (1 - q) * q * m[1] + q * q * b[1]];

/** Un canvas posé sur `area` (en coordonnées de l'écran), dessiné pendant `ms` puis retiré ; `draw` reçoit le temps écoulé. */
function paint(layer: HTMLElement, area: { x: number; y: number; w: number; h: number }, ms: number, draw: (g: G, t: number) => void) {
  const d = Math.min(2, devicePixelRatio || 1);
  const el = h("canvas", { class: "wfx", style: `left:${area.x}px;top:${area.y}px;width:${area.w}px;height:${area.h}px` }) as HTMLCanvasElement;
  el.width = Math.ceil(area.w * d);
  el.height = Math.ceil(area.h * d);
  layer.append(el);
  const g = el.getContext("2d")!, t0 = performance.now();
  g.lineCap = "round";
  const step = (now: number) => {
    const t = Math.max(0, now - t0);
    if (t >= ms || !el.isConnected) return el.remove();
    g.setTransform(1, 0, 0, 1, 0, 0);
    g.clearRect(0, 0, el.width, el.height);
    g.setTransform(d, 0, 0, d, -area.x * d, -area.y * d);
    g.save();
    draw(g, t);
    g.restore();
    requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}

// ───────── Clavier
const KEY_MS = 550;
/** L'effet d'une touche du clavier à l'écran. */
export function keyFx(key: HTMLElement, letter: string) {
  const u = wonById(active("frappe"));
  if (!u || reducedMotion() || !key.closest(`[data-keys="${u.id}"]`)) return;
  const r = key.getBoundingClientRect();
  if (!r.width) return;
  const layer = h("div", { class: "pfx", "aria-hidden": "true" });
  document.body.append(layer);
  window.setTimeout(() => layer.remove(), KEY_MS + 50);
  const x = r.left + r.width / 2, y = r.top + r.height / 2, { c1, c2 } = u;
  paint(layer, { x: x - 80, y: y - 120, w: 160, h: 200 }, KEY_MS, (g, t) => {
    const p = t / KEY_MS;
    g.globalAlpha = 1 - p;
    g.lineWidth = 2;
    g.strokeStyle = g.fillStyle = g.shadowColor = c1;
    g.shadowBlur = 14;
    if (u.id === "silicium") {
      g.fillRect(x - r.width / 2, y + r.height / 2, r.width, 4);
      for (let j = 0; j < 7; j++) {
        g.fillStyle = j % 2 ? c2 : c1;
        g.fillRect(x + (j - 3) * 18 * p, y - 20 - Math.sin(j + 1) * 30 * p, 3, 3);
      }
    } else if (u.id === "reseau") {
      ring(g, x, y, 18 + p * 40);
      ring(g, x, y, 10 + p * 24);
    } else if (u.id === "ia") {
      for (let j = 0; j < 6; j++) {
        g.fillStyle = j % 2 ? c2 : "#43e0ff";
        disc(g, x + Math.sin(j * 2 + p * 5) * 16, y - 20 - p * 60 - j * 5, 4 * (1 - p) + 1);
      }
    } else {
      g.font = "800 22px ui-monospace, Menlo, monospace";
      g.textAlign = "center";
      g.fillText(letter, x - p * 30, y - 24 - p * 34);
      g.fillStyle = c2;
      g.fillText(letter, x + p * 30, y - 24 - p * 34);
    }
  });
}

// ───────── Push
const TOKENS = ["git", "mer", "##ge", "push", "com", "##mit", "<s>", "main", "##s", "HEAD"];
const TOKEN_COLORS = ["#ff6ad5", "#c58bff", "#8c7bff", "#43e0ff"];
/** Les points filent des cases au score : le point `i` part à `start + i × step` et vole `ms`. */
export function flyWon(layer: HTMLElement, id: WonUni, from: Point[], to: Point, n: number, start: number, step: number, ms: number) {
  const { c1, c2 } = wonById(id)!;
  paint(layer, { x: 0, y: 0, w: innerWidth, h: innerHeight }, start + (n - 1) * step + ms, (g, t) => {
    for (let i = 0; i < n; i++) {
      const p = (t - start - i * step) / ms;
      if (p <= 0 || p >= 1) continue;
      const a = from[i % from.length], A: XY = [a.x, a.y], q = p * p * (3 - 2 * p);
      g.globalAlpha = 1;
      g.shadowColor = g.fillStyle = c1;
      g.shadowBlur = 14;
      if (id === "silicium") {
        const x = a.x + (to.x - a.x) * Math.max(0, q * 2 - 1), y = a.y + (to.y - a.y) * Math.min(1, q * 2);
        g.strokeStyle = "#5dffd066";
        g.lineWidth = 2;
        line(g, [A, [a.x, y], [x, y]]);
        g.fillRect(x - 6, y - 6, 12, 12);
        g.fillStyle = c2;
        g.fillRect(x - 9, y - 2, 18, 3);
        continue;
      }
      if (id === "quantique") {
        if (p < 0.3) {
          g.globalAlpha = 1 - p / 0.3;
          disc(g, a.x, a.y - p * 60, 8);
        } else if (p > 0.6) {
          disc(g, to.x + Math.cos(i * 0.8) * (1 - p) * 110, to.y + Math.sin(i * 0.8) * (1 - p) * 110, 6);
          g.strokeStyle = c2;
          g.lineWidth = 2;
          ring(g, to.x, to.y, (1 - p) * 110);
        }
        continue;
      }
      const [x, y] = bend(A, [(a.x + to.x) / 2 + (i - n / 2) * 26, Math.min(a.y, to.y) + 90 + (i % 3) * 30], [to.x, to.y], q);
      if (id === "reseau") {
        g.fillRect(x - 11, y - 8, 22, 16);
        g.shadowBlur = 0;
        g.strokeStyle = "#041022";
        g.lineWidth = 2;
        line(g, [[x - 11, y - 8], [x, y + 1], [x + 11, y - 8]]);
      } else {
        const txt = TOKENS[i % TOKENS.length];
        g.font = "700 13px ui-monospace, Menlo, monospace";
        const w = g.measureText(txt).width + 12;
        g.fillStyle = TOKEN_COLORS[i % 4];
        g.fillRect(x - w / 2, y - 10, w, 20);
        g.shadowBlur = 0;
        g.fillStyle = "#14082a";
        g.textAlign = "center";
        g.fillText(txt, x, y + 4);
      }
    }
  });
}

// ───────── Cascade
const BLAST_MS = 800;
/** Une liaison explose en `at` ; l'effet arrive de la liaison d'avant (`from`). */
export function blastWon(id: WonUni, o: { layer: HTMLElement; at: Point; from?: Point; size: number; force: number; rank: number }) {
  const { c1, c2 } = wonById(id)!, { at, rank } = o;
  // La maquette est dessinée pour des cases de 58 px
  const k = o.size / 58, power = o.force * k;
  const a = o.from ?? { x: at.x - 150 * k, y: at.y - 20 * k };
  const A: XY = [a.x, a.y], B: XY = [at.x, at.y];
  const reach = 175 * power + 30, x0 = Math.min(at.x - reach, a.x - 40), y0 = Math.min(at.y - reach, a.y - 80);
  // Rien à dessiner hors de l'écran
  const x = Math.max(0, x0), y = Math.max(0, y0);
  const w = Math.min(innerWidth, Math.max(at.x + reach, a.x + 40)) - x, ht = Math.min(innerHeight, Math.max(at.y + reach, a.y + 40)) - y;
  if (w <= 0 || ht <= 0) return;
  const rnd = (s: number) => (Math.random() * 2 - 1) * s;
  paint(o.layer, { x, y, w, h: ht }, BLAST_MS, (g, t) => {
    const p = t / BLAST_MS, f = 1 - p;
    g.shadowColor = c1;
    g.shadowBlur = 16;
    g.lineWidth = 3;
    if (id === "silicium") {
      if (p < 0.45) {
        g.strokeStyle = "#fff";
        line(g, [A, ...Array.from({ length: 8 }, (_, j): XY => [A[0] + ((B[0] - A[0]) * (j + 1)) / 9 + rnd(18 * k), A[1] + ((B[1] - A[1]) * (j + 1)) / 9 + rnd(18 * k)]), B]);
      }
      g.strokeStyle = c1;
      g.globalAlpha = f;
      for (let j = 0; j < 12; j++) {
        const v = j * 0.52, d = p * 90 * power, e = d + 18 * k;
        line(g, [[B[0] + Math.cos(v) * d, B[1] + Math.sin(v) * d], [B[0] + Math.cos(v) * e, B[1] + Math.sin(v) * e + rnd(8 * k)]]);
      }
    } else if (id === "reseau") {
      g.globalAlpha = f;
      g.strokeStyle = c1;
      for (let j = 0; j < 3; j++) if (p * 150 * power > j * 30 * k) ring(g, ...B, p * 150 * power - j * 30 * k);
      for (let j = 0; j < 8; j++) {
        const v = j * 0.785 + rank, E: XY = [B[0] + Math.cos(v) * 120 * power, B[1] + Math.sin(v) * 120 * power];
        line(g, [B, E], Math.min(1, p * 2));
        g.fillStyle = c2;
        if (p > 0.45) disc(g, ...E, 6 * k);
      }
    } else if (id === "ia") {
      g.globalAlpha = f;
      const M: XY = [(A[0] + B[0]) / 2, (A[1] + B[1]) / 2 - 70 * k];
      for (let j = 0; j < 9; j++) {
        const q = Math.min(1, p * 2.4) - j * 0.07;
        if (q < 0) continue;
        g.fillStyle = ["#ff6ad5", "#c58bff", "#43e0ff"][j % 3];
        disc(g, ...bend(A, M, B, q), (6 - j * 0.5) * k);
      }
      if (p > 0.4) for (let j = 0; j < 22; j++) {
        const d = (p - 0.4) * (60 + j * 7) * power;
        g.fillStyle = j % 2 ? c2 : c1;
        disc(g, B[0] + Math.cos(j * 2.4) * d, B[1] + Math.sin(j * 2.4) * d, 3.5 * k);
      }
    } else if (p < 0.3) {
      const q = p / 0.3, dx = B[0] - A[0], dy = B[1] - A[1];
      g.fillStyle = c1;
      disc(g, A[0] + dx * q, A[1] + dy * q, 9 * k);
      g.fillStyle = c2;
      disc(g, B[0] + dx * (1 - q), B[1] + dy * (1 - q), 9 * k);
    } else {
      const q = (p - 0.3) / 0.7;
      g.globalAlpha = 1 - q;
      g.fillStyle = "#fff";
      disc(g, ...B, (1 - q * 3) * 34 * k);
      for (let j = 0; j < 14; j++) {
        const v = j * 0.45 + q * 2;
        g.strokeStyle = j % 2 ? c1 : c2;
        g.beginPath();
        g.arc(...B, q * 120 * power, v, v + 0.22);
        g.stroke();
      }
    }
  });
}

// ───────── Merge final
const BANNER: Record<WonUni, [string, string, string]> = {
  silicium: ["BOOT OK", "ta puce tourne à 5,0 GHz", "#5dffd0"],
  reseau: ["PING 12 ms", "le monde entier répond", "#4fd8ff"],
  ia: ["MODÈLE CONVERGÉ", "précision 99,8 %", "#e2c4ff"],
  quantique: ["INTRICATION", "toute la grille ne fait qu'un", "#3ff0d0"],
};
/** Une image du merge final, `p` de 0 à 1, centrée en (cx, cy) ; `s` : 1 sur ordinateur, moins sur un petit écran. */
export function finaleWon(id: WonUni, g: G, p: number, W: number, H: number, cx: number, cy: number, s: number) {
  const { bg, c1, c2 } = wonById(id)!;
  g.globalAlpha = Math.min(1, p * 6) * 0.9;
  g.fillStyle = bg;
  g.fillRect(0, 0, W, H);
  g.globalAlpha = 1;
  g.save();
  g.translate(cx, cy);
  g.scale(s, s);
  let foot = 190;
  if (id === "silicium") {
    const S = 150, q = Math.min(1, p / 0.55), on = p > 0.55;
    g.strokeStyle = c2;
    g.lineWidth = 4;
    for (let i = 0; i < 9; i++) {
      const o = -S / 2 + 12 + (i * (S - 24)) / 8, L = clamp(q * 1.6 - i * 0.06) * 90;
      for (const [x, y, dx, dy] of [[o, -S / 2, 0, -1], [o, S / 2, 0, 1], [-S / 2, o, -1, 0], [S / 2, o, 1, 0]])
        line(g, [[x, y], [x + dx * L, y + dy * L], [x + dx * L + dy * L * 0.4, y + dy * L + dx * L * 0.4]]);
    }
    g.fillStyle = "#0a241c";
    g.fillRect(-S / 2, -S / 2, S, S);
    g.strokeRect(-S / 2, -S / 2, S, S);
    g.shadowColor = c1;
    for (let i = 0; i < 16; i++) {
      const lit = on && (i * 7) % 16 < (p - 0.55) * 60;
      g.fillStyle = lit ? c1 : "#123d30";
      g.shadowBlur = lit ? 14 : 0;
      g.fillRect(-56 + (i % 4) * 29, -56 + (i >> 2) * 29, 24, 24);
    }
    g.shadowBlur = 0;
    if (on) {
      const d = (p - 0.55) * 700;
      g.globalAlpha = clamp(1 - (p - 0.55) * 2.2);
      g.strokeStyle = c1;
      g.lineWidth = 3;
      g.strokeRect(-S / 2 - d, -S / 2 - d, S + d * 2, S + d * 2);
      g.globalAlpha = 1;
    }
  } else if (id === "reseau") {
    const r = 170, q = Math.min(1, p / 0.65);
    foot = r + 50;
    g.lineWidth = 1.2;
    g.strokeStyle = "#4fd8ff55";
    ring(g, 0, 0, r);
    for (let i = 0; i < 6; i++) { g.beginPath(); g.ellipse(0, 0, r * Math.abs(Math.cos(i * 0.52 + p * 1.4)), r, 0, 0, 7); g.stroke(); }
    const city = Array.from({ length: 11 }, (_, i): XY => { const d = r * (0.25 + ((i * 37) % 70) / 100); return [Math.cos(i * 2.4) * d, Math.sin(i * 2.4) * d]; });
    for (let i = 1; i < city.length; i++) {
      const k = clamp(q * 11 - i + 1);
      if (!k) continue;
      const a = city[i - 1], b = city[i], m: XY = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2 - 60];
      g.strokeStyle = c1;
      g.lineWidth = 2;
      line(g, Array.from({ length: 14 }, (_, j) => bend(a, m, b, j / 13)), k);
      g.fillStyle = "#fff";
      disc(g, ...bend(a, m, b, k), 3.5);
      if (k === 1) { g.fillStyle = c2; disc(g, ...b, 5); }
    }
  } else if (id === "ia") {
    const X = 180, q = (p / 0.6) * 3;
    const layers = [4, 6, 6, 3].map((n, c) => Array.from({ length: n }, (_, i): XY => [-X + (c * X * 2) / 3, (i - (n - 1) / 2) * 44]));
    layers.slice(0, 3).forEach((l, c) => l.forEach((a, i) => layers[c + 1].forEach((b, j) => {
      const k = clamp(q - c);
      if (!k) return;
      g.strokeStyle = (i + j) % 3 ? "#8c7bff44" : "#ff6ad5aa";
      g.lineWidth = 1.2;
      line(g, [a, b], k);
      if (k < 1) { g.fillStyle = "#fff"; disc(g, a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k, 2); }
    })));
    layers.forEach((l, c) => l.forEach((a) => {
      const on = q >= c;
      g.fillStyle = g.shadowColor = on ? ["#ff6ad5", "#c58bff", "#8c7bff", "#43e0ff"][c] : "#2a1d52";
      g.shadowBlur = on ? 16 : 0;
      disc(g, ...a, on ? 11 : 8);
    }));
    g.shadowBlur = 0;
  } else {
    const q = Math.min(1, p / 0.55), spread = (1 - q) ** 2;
    foot = 150;
    for (let i = 0; i < 90; i++) {
      const v = i * 0.7 + p * 9 * (1 - q), d = (60 + i * 1.9) * spread + (i % 2 ? 92 : 54);
      const x = Math.cos(v) * d, y = Math.sin(v) * d * (q < 1 ? 0.75 : 1);
      g.fillStyle = i % 2 ? c1 : c2;
      disc(g, x, y, 2.6);
      if (i % 9 === 0 && q > 0.7) { g.strokeStyle = "#b98cff55"; g.lineWidth = 1; line(g, [[x, y], [-x, -y]]); }
    }
    if (p > 0.55) {
      const k = Math.min(1, (p - 0.55) / 0.1);
      g.globalAlpha = k;
      g.fillStyle = "#dffff8";
      g.shadowColor = c1;
      g.shadowBlur = 30;
      disc(g, 0, 0, 26 * k);
      g.shadowBlur = 0;
      g.globalAlpha = clamp(1 - (p - 0.55) * 2.2);
      g.strokeStyle = "#dffff8";
      g.lineWidth = 3;
      ring(g, 0, 0, (p - 0.55) * 600);
      g.globalAlpha = 1;
    }
  }
  g.restore();
  if (p < 0.66) return;
  const [title, sub, color] = BANNER[id], k = Math.min(1, (p - 0.66) / 0.12);
  g.save();
  g.translate(cx, Math.min(H - 60, cy + foot * s));
  g.scale(1.6 - 0.6 * k, 1.6 - 0.6 * k);
  g.globalAlpha = k;
  g.fillStyle = "#000c";
  g.fillRect(-150, -34, 300, 68);
  g.strokeStyle = g.fillStyle = color;
  g.lineWidth = 2;
  g.strokeRect(-150, -34, 300, 68);
  g.textAlign = "center";
  g.font = "800 22px ui-monospace, Menlo, monospace";
  g.fillText(title, 0, 0);
  g.font = "13px ui-monospace, Menlo, monospace";
  g.fillText(sub, 0, 22);
  g.restore();
}
