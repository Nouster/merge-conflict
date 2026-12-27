// #655 « Plus qu'une lettre » : la case vide se soulève, retombe, et une onde soulève les cases autour. Du mouvement
// seulement, joué sur les vraies cases, puis un cadre reste autour du mot (maquette validée).
import { sound } from "./audio";

export interface DropCell { el: HTMLElement; r: number; c: number }

/** Durée de l'effet, et moment où le cadre s'ouvre (ms). */
export const DROP_MS = 1500;
const FRAME_AT = 1250;
/** Portée de l'onde, en cases. */
const REACH = 5.6;
const IMPACT = 460, MS_PER_CELL = 120;

const clamp = (x: number, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const smooth = (x: number) => { const t = clamp(x); return t * t * (3 - 2 * t); };
const arc = (x: number) => (x < 0 || x > 1 ? 0 : 4 * x * (1 - x));

/** Hauteur `h` et écrasement `flat` de la case vide. */
function holePose(t: number) {
  const h = t < 230 ? 1.2 * smooth(t / 230) : t < IMPACT ? 1.2 * (1 - ((t - 230) / 230) ** 2) : 0.4 * (arc((t - 560) / 210) + 0.4 * arc((t - 770) / 150));
  return { push: 0, h, flat: t >= IMPACT && t < 600 ? arc((t - IMPACT) / 140) : 0 };
}

/** L'onde au passage d'une case à `dist` cases : elle la soulève et la pousse un peu vers l'extérieur. */
function ringPose(t: number, dist: number, word: boolean) {
  if (t < IMPACT) return { push: 0, h: 0, flat: 0 };
  const g = Math.exp(-(((dist - (t - IMPACT) / MS_PER_CELL) / 0.8) ** 2)) * Math.exp(-dist / 5) * smooth((t - IMPACT) / 60) * (word ? 1 : 0.75);
  return { push: 0.16 * g, h: 1.15 * g, flat: 0 };
}

/** Le cadre du mot presque fini ; rend de quoi l'effacer. `still` : posé tout de suite, sans animation. */
export function frameWord(cells: HTMLElement[], hole: number, down: boolean, still: boolean): () => void {
  const n = cells.length, { gridRow, gridColumn } = cells[0].style;
  // Une seule teinte pour tout le mot : noire sur des cases claires, claire dans les univers sombres
  const [r = 255, g = 255, b = 255] = (getComputedStyle(cells[hole]).backgroundColor.match(/[\d.]+/g) ?? []).map(Number);
  const m = document.createElement("span");
  m.className = "drop-mark";
  m.setAttribute("aria-hidden", "true");
  m.style.gridArea = down ? `${parseInt(gridRow)} / ${parseInt(gridColumn)} / span ${n} / span 1` : `${parseInt(gridRow)} / ${parseInt(gridColumn)} / span 1 / span ${n}`;
  m.style.setProperty("--drop", 0.3 * r + 0.59 * g + 0.11 * b > 110 ? "#0d1117" : "#e6edf3");
  if (!still) {
    const from = (hole / n) * 100, to = ((n - 1 - hole) / n) * 100;
    m.animate(
      { clipPath: [down ? `inset(${from}% -6px ${to}% -6px)` : `inset(-6px ${to}% -6px ${from}%)`, "inset(-6px -6px -6px -6px)"], opacity: [0, 1, 1] },
      { duration: 320, delay: FRAME_AT, easing: "ease-out", fill: "backwards" },
    );
  }
  cells[0].parentElement!.append(m);
  return () => {
    m.classList.add("off");
    window.setTimeout(() => m.remove(), 260);
  };
}

/** Joue la goutte ; rend de quoi la couper. Les images clés sont calculées d'avance : le navigateur anime seul. */
export function drop(cells: HTMLElement[], hole: number, all: DropCell[]): () => void {
  const el0 = cells[hole], origin = all.find((x) => x.el === el0)!, size = el0.offsetWidth;
  const box = el0.closest<HTMLElement>(".grid-wrap")!.getBoundingClientRect();
  const moved = all.flatMap(({ el, r, c }) => {
    const word = cells.includes(el), dist = Math.hypot(r - origin.r, c - origin.c);
    if (!word && dist > REACH) return [];
    const b = el.getBoundingClientRect();
    return [{ el, word, dist, ax: dist && (c - origin.c) / dist, ay: dist && (r - origin.r) / dist, rest: getComputedStyle(el).boxShadow, lo: box.left - b.left, hi: box.right - b.right }];
  });
  const count = Math.ceil(DROP_MS / 33), runs: Animation[] = [];
  el0.dataset.drop = "on";
  sound.sfx("drop");
  for (const m of moved) {
    const frames = Array.from({ length: count + 1 }, (_, k): Keyframe => {
      const t = (k * DROP_MS) / count;
      const { push, h, flat } = k === count ? { push: 0, h: 0, flat: 0 } : m.el === el0 ? holePose(t) : ringPose(t, m.dist, m.word);
      const sx = 1 + 0.34 * h + 0.12 * flat, sy = 1 + 0.34 * h - 0.22 * flat, grow = (size * (sx - 1)) / 2;
      // Au bord de la grille, la case se soulève sans dépasser : sinon l'écran la coupe
      const x = clamp(m.ax * push * size, Math.min(0, m.lo + grow), Math.max(0, m.hi - grow)), y = (m.ay * push - h * 0.5) * size;
      const f: Keyframe = { transform: `translate(${x.toFixed(2)}px, ${y.toFixed(2)}px) scale(${sx.toFixed(3)}, ${sy.toFixed(3)})` };
      if (m.word) f.boxShadow = [m.rest === "none" ? "" : m.rest, `0 ${(h * size * 0.55).toFixed(1)}px ${(h * size * 0.5).toFixed(1)}px rgba(0, 0, 0, ${(0.55 * clamp(h * 2)).toFixed(2)})`].filter(Boolean).join(", ");
      return f;
    });
    m.el.style.zIndex = m.el === el0 ? "6" : m.word ? "5" : "4";
    runs.push(m.el.animate(frames, { duration: DROP_MS, id: "drop" }));
  }
  const rest = () => {
    delete el0.dataset.drop;
    for (const m of moved) m.el.style.removeProperty("z-index");
  };
  const timer = window.setTimeout(rest, DROP_MS + 40);
  return () => {
    window.clearTimeout(timer);
    for (const a of runs) a.cancel();
    rest();
  };
}
