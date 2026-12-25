// Cascade du Setup : ce qui remplace l'explosion orange d'une liaison. Même durée que Git (moins d'une seconde),
// toujours sur la grille, et plus fort à chaque rang ; les points, la secousse et les tampons ne changent pas.
import { h } from "./dom";
import { SYMBOLS, type SkinUni, type WonUni } from "./setupcore";
import { blastWon } from "./wonfx";

interface Point { x: number; y: number }
export interface Hit {
  layer: HTMLElement;
  at: Point;
  /** Le centre de la liaison qui a explosé juste avant. */
  from?: Point;
  /** Côté d'une case. */
  size: number;
  /** 1 pour la première liaison, +0,45 à chaque suivante. */
  force: number;
  rank: number;
  /** Les cases du mot relié, de la plus proche de l'explosion à la plus lointaine. */
  path: Point[];
}
const put = (o: Hit, cls: string, p: Point, w: number, ht: number, html = "", css = "") => {
  const el = h("span", { class: cls, html });
  el.style.cssText = `left:${p.x - w / 2}px;top:${p.y - ht / 2}px;width:${w}px;height:${ht}px;${css}`;
  o.layer.append(el);
  return el;
};
const run = (el: HTMLElement, frames: Keyframe[], options: KeyframeAnimationOptions) => void (el.animate(frames, { fill: "both", ...options }).onfinish = () => el.remove());
const ring = (o: Hit, color: string, square = false) =>
  run(put(o, "cxw-ring", o.at, o.size * (2.2 + 1.5 * o.force), o.size * (2.2 + 1.5 * o.force), "", `border-color:${color};box-shadow:0 0 14px ${color};${square ? "border-radius:0" : ""}`), [{ opacity: 1, transform: "scale(.12)" }, { opacity: 0.8, offset: 0.5 }, { opacity: 0, transform: "scale(1)" }], { duration: 480, easing: "cubic-bezier(.15,.7,.4,1)" });

/** #551 Univers gagnés : tout est dessiné dans wonfx.ts. */
const won = (id: WonUni) => (o: Hit) => blastWon(id, o);

const BOXES = ["#38bdf8", "#f97316", "#34d399", "#fbbf24", "#fb7185"];
const DIGITS: [string, string][] = [["1", "#0000ff"], ["2", "#007b00"], ["3", "#e00000"], ["4", "#000080"], ["5", "#800000"]];

export const CASCADES: Record<SkinUni, (o: Hit) => void> = {
  silicium: won("silicium"),
  reseau: won("reseau"),
  ia: won("ia"),
  quantique: won("quantique"),
  /** Prod : les conteneurs tombent en pile sur la case, puis la pile s'écroule. */
  prod(o) {
    const n = 3 + o.rank, w = o.size * 1.25, ht = o.size * 0.52;
    ring(o, "#38bdf8");
    for (let k = 0; k < n; k++) {
      const c = BOXES[(k + o.rank) % BOXES.length], up = -k * ht, side = k % 2 ? 1 : -1, far = o.size * (0.9 + k * 0.45) * side;
      const el = put(o, "cxw-box", o.at, w, ht, `<svg viewBox="0 0 30 13" preserveAspectRatio="none"><rect width="30" height="13" rx="1" fill="${c}"/><path d="M4 2v9M8.500 2v9M13 2v9M17.500 2v9M22 2v9M26 2v9" stroke="#0a1220" stroke-opacity=".45" stroke-width="1.600"/></svg>`);
      const start = k * 45;
      run(el, [
        { opacity: 0, transform: `translateY(${up - o.size * 2}px)`, easing: "cubic-bezier(.6,0,.9,.5)" },
        { opacity: 1, transform: `translateY(${up}px)`, offset: 0.2 },
        { opacity: 1, transform: `translate(${side * 3}px, ${up}px) rotate(${side * 3}deg)`, offset: 0.45, easing: "cubic-bezier(.5,0,.9,.6)" },
        { opacity: 1, transform: `translate(${far * 0.8}px, ${o.size * 0.4}px) rotate(${side * (60 + k * 25)}deg)`, offset: 0.85 },
        { opacity: 0, transform: `translate(${far}px, ${o.size * 1.2}px) rotate(${side * (95 + k * 30)}deg)` },
      ], { duration: 860 - start * 0.4, delay: start });
    }
  },
  /** Bureau 98 : une mine saute, les cases grises volent et laissent leurs chiffres. */
  os98(o) {
    run(put(o, "cxw-mine", o.at, o.size, o.size, '<svg viewBox="0 0 24 24"><path d="M12 2v20M2 12h20M5 5l14 14M19 5L5 19" stroke="#000" stroke-width="2"/><circle cx="12" cy="12" r="7" fill="#000"/><rect x="8" y="8" width="3" height="3" fill="#fff"/></svg>'), [{ opacity: 1, transform: "scale(1)" }, { opacity: 1, transform: `scale(${1.15 + o.force * 0.2})`, offset: 0.7 }, { opacity: 0, transform: "scale(1.5)" }], { duration: 520 });
    ring(o, "#ff0000", true);
    const n = 8 + 3 * o.rank;
    for (let k = 0; k < n; k++) {
      const a = (k / n) * Math.PI * 2 + ((k * 37) % 10) / 16, d = o.size * (1.2 + ((k * 53) % 10) / 9) * (0.75 + o.force * 0.4), x = Math.cos(a) * d, y = Math.sin(a) * d, digit = DIGITS[(k + o.rank) % 5];
      const s = o.size * (k % 2 ? 0.62 : 0.5), el = put(o, k % 2 ? "cxw-tile num" : "cxw-tile", o.at, s, s, k % 2 ? digit[0] : "", k % 2 ? `color:${digit[1]};font-size:${s * 0.8}px` : "");
      run(el, [
        { opacity: 1, transform: "scale(.5)" },
        { opacity: 1, transform: `translate(${x}px, ${y}px) rotate(${k % 2 ? 0 : 160}deg)`, offset: 0.45 },
        { opacity: 1, transform: `translate(${x}px, ${y + (k % 2 ? 0 : o.size * 0.5)}px) rotate(${k % 2 ? 0 : 220}deg)`, offset: 0.75 },
        { opacity: 0, transform: `translate(${x * 1.05}px, ${y + o.size * (k % 2 ? 0.1 : 1.4)}px) rotate(${k % 2 ? 0 : 300}deg)` },
      ], { duration: 760 + (k % 3) * 50, easing: "cubic-bezier(.2,.7,.4,1)" });
    }
  },
  /** Zero-day : la surcharge saute de case en case le long du mot relié, comme un virus. */
  zero(o) {
    ring(o, "#ff4fa0", true);
    const end = o.path[o.path.length - 1] ?? o.at, len = Math.hypot(end.x - o.at.x, end.y - o.at.y) || 1;
    const nx = -(end.y - o.at.y) / len, ny = (end.x - o.at.x) / len;
    [["#c6ff3d", 4 + o.rank], ["#ff4fa0", 2.5]].forEach(([color, w], b) => {
      const pts = Array.from({ length: 9 }, (_, k) => { const t = k / 8, off = k === 0 || k === 8 ? 0 : ((k * (b ? 53 : 37)) % 10 - 4.5) * o.size * 0.09; return `${o.at.x + (end.x - o.at.x) * t + nx * off},${o.at.y + (end.y - o.at.y) * t + ny * off}`; }).join(" ");
      const el = h("span", { class: "cxw-arc", html: `<svg><polyline pathLength="1" points="${pts}" fill="none" stroke="${color}" stroke-width="${w}" stroke-linejoin="bevel" stroke-dasharray="1"/></svg>` });
      o.layer.append(el);
      el.querySelector("polyline")!.animate([{ strokeDashoffset: 1 }, { strokeDashoffset: 0 }], { duration: 200, delay: b * 60, fill: "both" });
      run(el, [{ opacity: 1 }, { opacity: 1, offset: 0.55 }, { opacity: 0.35, offset: 0.65 }, { opacity: 1, offset: 0.75 }, { opacity: 0 }], { duration: 620, delay: b * 60 });
    });
    o.path.forEach((p, k) => run(put(o, "cxw-hex", p, o.size * 0.94, o.size * 0.94, ((k * 73 + o.rank * 41 + 29) % 256).toString(16).toUpperCase().padStart(2, "0"), `font-size:${o.size * 0.5}px`), [{ opacity: 0 }, { opacity: 1, offset: 0.1 }, { opacity: 1, offset: 0.6 }, { opacity: 0, transform: "translateX(4px) skewX(-14deg)" }], { duration: 420, delay: 60 + k * 45, easing: "steps(6)" }));
    for (let k = 0; k < 6 + 2 * o.rank; k++) {
      const y = (((k * 37) % 20) / 10 - 1) * o.size * o.force, x = (((k * 53) % 20) / 10 - 1) * o.size * 1.6 * o.force;
      run(put(o, "cxw-bar", { x: o.at.x + x, y: o.at.y + y }, o.size * (0.5 + (k % 4) * 0.35), 3 + (k % 3) * 2, "", `background:${k % 3 ? "#c6ff3d" : "#ff4fa0"}`), [{ opacity: 0.95, transform: "scaleX(.2)" }, { opacity: 0.95, transform: "scaleX(1)", offset: 0.4 }, { opacity: 0, transform: `translateX(${x * 0.5}px) scaleX(.3)` }], { duration: 380 + (k % 4) * 60, delay: (k % 5) * 30 });
    }
  },
  /** Kernel : la case éclate en signes qui retombent en pluie, une onde verte court le long du mot relié. */
  kernel(o) {
    ring(o, "#00e05a");
    const n = 12 + 5 * o.rank;
    for (let k = 0; k < n; k++) {
      const a = (k / n) * Math.PI * 2, d = o.size * (0.7 + ((k * 53) % 10) / 9) * (0.7 + o.force * 0.4), x = Math.cos(a) * d, y = Math.sin(a) * d * 0.8;
      run(put(o, k % 4 ? "cxw-gl" : "cxw-gl hot", o.at, o.size * 0.6, o.size * 0.6, SYMBOLS[(k * 17 + o.rank * 5) % SYMBOLS.length], `font-size:${o.size * 0.5}px`), [
        { opacity: 1, transform: "scale(1.4)", easing: "cubic-bezier(.1,.7,.4,1)" },
        { opacity: 1, transform: `translate(${x}px, ${y}px)`, offset: 0.4, easing: "steps(7)" },
        { opacity: 0, transform: `translate(${x}px, ${y + o.size * (2 + o.force)}px)` },
      ], { duration: 780 + (k % 4) * 45 });
    }
    o.path.forEach((p, k) => run(put(o, "cxw-code", p, o.size * 0.94, o.size * 0.94, SYMBOLS[(k * 29 + o.rank * 11) % SYMBOLS.length], `font-size:${o.size * 0.62}px`), [{ opacity: 0, transform: "scale(.7)" }, { opacity: 1, transform: "scale(1.12)", offset: 0.25 }, { opacity: 1, offset: 0.6 }, { opacity: 0 }], { duration: 440, delay: 40 + k * 55 }));
  },
};
/** Les signes de la grande vague dorée : ils restent en or, dans la langue de l'univers. */
export const WAVE: Record<SkinUni, string[]> = { prod: ["▬", "◼", "▬", "◆", "", ""], os98: ["1", "2", "3", "✹", "", ""], zero: ["0x", "FF", "7F", "◆", "", ""], kernel: ["{", "}", "$", "#", ";", ""], silicium: ["▬", "◼", "+", "−", "", ""], reseau: ["◆", "●", "→", "●", "", ""], ia: ["◆", "●", "∑", "∇", "", ""], quantique: ["↑", "↓", "●", "◆", "", ""] };
