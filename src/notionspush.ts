// #475 git push de la page Notions : chaque pastille verte vole vers sa puce et la branche, une vague traverse
// la collection, puis une étincelle par notion remplit la jauge ◆. Uniquement des sons existants.
import { sound } from "./audio";
import { h } from "./dom";
import { sparkPlan } from "./notionscore";
import { setGauge } from "./notionspanel";

interface Point { x: number; y: number }
export interface Win {
  round: HTMLElement;
  chip: HTMLElement;
  /** Allume la puce. */
  light: () => void;
}

const GOLD = "#f0b429";
/** Notes des points 1 à 5 de la jauge (MIDI). */
const DOT_NOTES = [79, 81, 83, 86, 88];
const wait = (ms: number) => new Promise<void>((r) => window.setTimeout(r, ms));
const center = (e: Element): Point => {
  const b = e.getBoundingClientRect();
  return { x: b.left + b.width / 2, y: b.top + b.height / 2 };
};
const at = (p: Point, rest = "") => `translate(${p.x}px, ${p.y}px) ${rest}`;

/** Fait défiler la page en douceur, sur une durée connue (la suite de l'animation s'y cale). */
function pan(to: number, dur: number) {
  const from = window.scrollY, t0 = performance.now();
  return new Promise<void>((done) => {
    const step = () => {
      const p = Math.min(1, (performance.now() - t0) / dur);
      window.scrollTo(0, from + (to - from) * (p < 0.5 ? 4 * p ** 3 : 1 - (2 - 2 * p) ** 3 / 2));
      if (p < 1) requestAnimationFrame(step);
      else done();
    };
    step();
  });
}

/** Joue le push en entier. S'arrête sans rien casser si la page est quittée : tout est déjà enregistré. */
export async function playPush(o: { page: HTMLElement; card: HTMLElement; gauge: HTMLElement; color: string; before: number; wins: Win[] }): Promise<void> {
  const { page, card, gauge, color, wins } = o;
  const fx = h("div", { class: "np-fx", "aria-hidden": "true" });
  document.body.append(fx);
  const gone = () => !page.isConnected;

  const put = (cls: string, css: string, frames: Keyframe[], opt: KeyframeAnimationOptions, text = "") => {
    const e = h("i", { class: cls, style: css }, text);
    fx.append(e);
    const a = e.animate(frames, { fill: "both", ...opt });
    return a.finished.then(() => e.remove(), () => e.remove());
  };
  // trajectoire en arc, avec une traînée de pixels
  const fly = (a: Point, z: Point, bend: number, dur: number, cls: string, size: number, tail: number, text = "") => {
    const mx = (a.x + z.x) / 2 + bend, my = Math.min(a.y, z.y) - 30;
    const pts = Array.from({ length: 17 }, (_, n) => {
      const t = (n / 16) ** 1.6, u = 1 - t;
      return { x: u * u * a.x + 2 * u * t * mx + t * t * z.x, y: u * u * a.y + 2 * u * t * my + t * t * z.y };
    });
    const path = (half: number, k: number, spin: number) => pts.map((p, n) => ({ transform: at({ x: p.x - half, y: p.y - half }, `scale(${k * (1 + 0.35 * Math.sin((Math.PI * n) / 16))}) rotate(${n * spin}deg)`) }));
    for (let n = 1; n <= tail; n++) void put("np-px", `background: ${color}; opacity: ${0.8 - n * 0.09}`, path(6, 1.1 - n * 0.11, 22), { duration: dur, delay: n * 26 });
    return put(cls, cls === "np-spark" ? `background: ${color}` : "", path(size / 2, 1, 0), { duration: dur }, text);
  };
  // impact : onde, éclats de pixels, « +1 »
  const boom = (p: Point, n: number, c: string, text = "") => {
    const ring = { x: p.x - 30, y: p.y - 30 };
    void put("np-ring", `border-color: ${c}`, [{ transform: at(ring, "scale(.5)"), opacity: 1 }, { transform: at(ring, "scale(3)"), opacity: 0 }], { duration: 480, easing: "cubic-bezier(.1,.7,.3,1)" });
    for (let q = 0; q < n; q++) {
      const g = (q / n) * 6.283 + Math.random() * 0.5, d = 50 + Math.random() * 70, w = 5 + Math.random() * 6;
      const e = { x: p.x + Math.cos(g) * d, y: p.y + Math.sin(g) * d };
      void put(
        "np-shard",
        `width: ${w}px; height: ${w}px; background: ${q % 4 ? c : "#fff"}`,
        [
          { transform: at(p), opacity: 1, easing: "cubic-bezier(.1,.7,.4,1)" },
          { transform: at(e, `rotate(${d * 2}deg)`), opacity: 1, offset: 0.55, easing: "ease-in" },
          { transform: at({ x: e.x, y: e.y + 46 }, `rotate(${d * 4}deg) scale(.3)`), opacity: 0 },
        ],
        { duration: 620 + Math.random() * 200 },
      );
    }
    if (!text) return;
    const up = (dy: number, k = "") => at({ x: p.x - 30, y: p.y - dy }, k);
    void put("np-one", "", [{ transform: up(20, "scale(.4)"), opacity: 0 }, { transform: up(62, "scale(1.25)"), opacity: 1, offset: 0.3 }, { transform: up(72), opacity: 1, offset: 0.7 }, { transform: up(90), opacity: 0 }], { duration: 850, easing: "ease-out" }, text);
  };

  const land = async (w: Win, n: number) => {
    await wait(n * 190);
    if (gone()) return;
    await w.round.animate([{ transform: "none" }, { transform: "scale(1.5) translateX(-2px)" }, { transform: "scale(1.5) translateX(2px)" }, { transform: "scale(1.6) translateX(-2px)" }], { duration: 170 }).finished;
    if (gone()) return;
    const from = center(w.round);
    w.round.style.visibility = "hidden";
    sound.sfx("ok", 120, n + 1); // le « ding » tombe 300 ms plus tard, à l'impact
    await fly(from, center(w.chip), n % 2 ? 50 : -50, 430, "np-ball", 28, 7, "✓");
    if (gone()) return;
    boom(center(w.chip), 18, color, "+1");
    page.animate([{ transform: "none" }, { transform: "translate(3px, -2px)" }, { transform: "translate(-3px, 2px)" }, { transform: "none" }], { duration: 150 });
    w.chip.style.zIndex = "3";
    const pop = w.chip.animate(
      [
        { transform: "none", offset: 0 },
        { transform: "scale(.86)", offset: 0.22, easing: "cubic-bezier(.3,1.7,.5,1)" },
        { transform: "scale(1.14)", filter: "brightness(1.9)", offset: 0.5 },
        { transform: "scale(.98)", filter: "brightness(1)", offset: 0.8 },
        { transform: "none", offset: 1 },
      ],
      { duration: 560 },
    );
    void pop.finished.then(() => (w.chip.style.zIndex = ""), () => {});
    await wait(120);
    w.light();
    await wait(260);
  };

  const dots = [...gauge.querySelectorAll<HTMLElement>(".np-dot")];
  const spark = async (w: Win, n: number, dot: number) => {
    const from = center(w.chip);
    from.y = Math.min(from.y, window.innerHeight + 10); // puce plus bas que l'écran : l'étincelle entre par le bord
    await fly(from, center(dots[dot]), n % 2 ? 40 : -40, 380, "np-spark", 12, 4);
    if (gone()) return;
    setGauge(gauge, dot + 1);
    sound.sfx("pt", 0, DOT_NOTES[dot]);
    boom(center(dots[dot]), 7, GOLD);
    dots[dot].animate([{ transform: "scale(2.2)" }, { transform: "none" }], { duration: 380, easing: "cubic-bezier(.3,1.7,.5,1)" });
  };
  const token = async () => {
    await wait(90);
    const p = center(card), q = center(gauge.querySelector(".np-plus")!);
    sound.sfx("token");
    boom(q, 16, GOLD);
    boom(p, 34, GOLD);
    const mid = (z: Point, dy: number, k = "") => at({ x: z.x - 90, y: z.y - dy }, k);
    const big = put("np-big", "", [{ transform: mid(q, 30, "scale(.3)"), opacity: 0 }, { transform: mid(p, 30, "scale(1.25)"), opacity: 1, offset: 0.25 }, { transform: mid(p, 30), opacity: 1, offset: 0.8 }, { transform: mid(p, 60), opacity: 0 }], { duration: 1000 }, "+1 ◆");
    await wait(520);
    setGauge(gauge, 0);
    await wait(120);
    return big;
  };

  try {
    // « Writing objects » : la ligne se remplit, le disque travaille
    wins.forEach((_, n) => sound.sfx("pipe", 60 + n * 130));
    const stacked = card.getBoundingClientRect().bottom < wins[0].chip.getBoundingClientRect().top;
    await wait(stacked ? 260 : 400);
    const over = Math.max(...wins.map((w) => w.chip.getBoundingClientRect().bottom)) - window.innerHeight + 40;
    if (over > 0) await pan(window.scrollY + over, 380);
    if (gone()) return;
    await Promise.all(wins.map(land));
    if (gone()) return;

    // toute la collection répond : une vague part de la dernière puce touchée
    const c = center(wins[wins.length - 1].chip);
    sound.sfx("rise", stacked ? 60 : 0);
    page.querySelectorAll(".notion.ok").forEach((e) => {
      const p = center(e);
      e.animate([{ transform: "none" }, { transform: "translateY(-9px) scale(1.04)", filter: "brightness(1.5)" }, { transform: "none" }], { duration: 320, delay: Math.hypot(p.x - c.x, p.y - c.y) * 0.55, easing: "ease-out" });
    });
    await wait(stacked ? 330 : 480);
    if (gone()) return;
    const top = card.getBoundingClientRect().top - 80;
    if (top < 0) await pan(Math.max(0, window.scrollY + top), 340);

    // chaque notion testée remplit un point ; au cinquième, la ◆ tombe et la jauge repart
    const plan = sparkPlan(o.before, wins.length);
    const cut = plan.findIndex((s) => s.token) + 1;
    const run = (from: number, to: number) => Promise.all(wins.slice(from, to).map(async (w, n) => {
      await wait(n * 130);
      if (!gone()) await spark(w, n, plan[from + n].dot);
    }));
    await run(0, cut || wins.length);
    if (cut && !gone()) {
      const big = token();
      await wait(730);
      await Promise.all([big, run(cut, wins.length)]);
    }
    await wait(200);
  } finally {
    fx.remove();
  }
}
