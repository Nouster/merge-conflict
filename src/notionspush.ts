// #475 git push de la page Notions : chaque pastille verte vole vers sa puce et l'allume, une vague traverse la
// collection, puis une cascade d'éclats dorés remplit la jauge ◆. Sur téléphone, la page suit ce qui vole.
// Toucher l'écran (ou ↵) passe tout de suite à la fin. Sons : ceux du jeu, et les clochettes de la ◆ (#482).
import { sound } from "./audio";
import { h } from "./dom";
import { shardNote, shardsPer, winsToToken } from "./notionscore";
import { PRIZE } from "./notionswin";
import { setGauge } from "./notionspanel";

interface Point { x: number; y: number }
export interface Win {
  round: HTMLElement;
  chip: HTMLElement;
  /** Allume la puce. */
  light: () => void;
}

const GOLD = "#f0b429";
const GOLDS = [GOLD, "#ffd866", GOLD, "#ffe9a8"];
const GEM = `<svg viewBox="0 0 16 16" width="100%" height="100%"><path d="M8 0l6.500 8L8 16 1.500 8z"/></svg>`;
const SPRING = "cubic-bezier(.3,1.7,.5,1)";
const wait = (ms: number) => new Promise<void>((r) => window.setTimeout(r, ms));
const frame = () => new Promise<number>(requestAnimationFrame);
/** Centre d'un élément dans la page (et non dans l'écran) : les projectiles gardent leur cible quand la page défile. */
const center = (e: Element): Point => {
  const b = e.getBoundingClientRect();
  return { x: b.left + window.scrollX + b.width / 2, y: b.top + window.scrollY + b.height / 2 };
};
const at = (p: Point, rest = "") => `translate(${p.x}px, ${p.y}px) ${rest}`;
/** Hauteur le long de l'arc de `a` à `z`, à l'avancée `p` (0 à 1) : la même courbe que `fly`. */
const arcY = (a: number, z: number, p: number) => {
  const t = p ** 1.6, u = 1 - t;
  return u * u * a + 2 * u * t * (Math.min(a, z) - 30) + t * t * z;
};

interface PushOptions {
  page: HTMLElement;
  card: HTMLElement;
  gauge: HTMLElement;
  color: string;
  /** Points déjà allumés avant ce push. */
  before: number;
  /** ◆ en réserve une fois le push fini. */
  bank: number;
  wins: Win[];
  /** #684 Build parfait : le ◆ « +1 » né de la fusion, d'où part le debug. */
  prize?: HTMLElement | null;
}

/** Joue le push ; se termine à la fin de l'animation, quand le joueur la passe, ou si la page est quittée (tout est déjà enregistré). */
export async function playPush(o: PushOptions): Promise<void> {
  const { page, card, gauge, color, wins } = o;
  const toToken = winsToToken(o.before, wins.length);
  const stacked = card.getBoundingClientRect().bottom <= wins[0].chip.getBoundingClientRect().top; // téléphone : panneau au-dessus des puces
  const fx = h("div", { class: "np-fx", "aria-hidden": "true", style: `height: ${document.documentElement.scrollHeight}px` });
  document.body.append(fx);

  let over = false; // passé par le joueur
  let free = false; // le joueur a fait défiler : la page ne suit plus
  const gone = () => over || !page.isConnected;
  const moving = new Set<Animation>();
  const animate = (e: Element, frames: Keyframe[], opt: KeyframeAnimationOptions) => {
    const a = e.animate(frames, opt);
    moving.add(a);
    const done = () => void moving.delete(a);
    return a.finished.then(done, done);
  };
  const put = (cls: string, css: string, frames: Keyframe[], opt: KeyframeAnimationOptions, inner = "") => {
    const e = h("i", { class: cls, style: css, html: inner });
    fx.append(e);
    return animate(e, frames, { fill: "both", ...opt }).then(() => e.remove());
  };
  const limit = (y: number) => Math.max(0, Math.min(y, document.documentElement.scrollHeight - window.innerHeight));
  const pan = async (y: number, dur: number) => {
    const from = window.scrollY, to = limit(y), t0 = performance.now();
    for (let p = 0; p < 1 && !gone() && !free; await frame()) {
      p = Math.min(1, (performance.now() - t0) / dur);
      window.scrollTo(0, from + (to - from) * (p < 0.5 ? 4 * p ** 3 : 1 - (2 - 2 * p) ** 3 / 2));
    }
  };
  /** La page suit un projectile : même courbe que lui, avec environ 60 ms de retard. */
  const track = async (a: number, z: number, dur: number, y: number) => {
    const from = window.scrollY, to = limit(y), t0 = performance.now();
    for (let cur = from, was = t0; !gone() && !free; await frame()) {
      const now = performance.now(), p = Math.min(1, (now - t0) / dur);
      const goal = from + (to - from) * Math.max(0, Math.min(1, (arcY(a, z, p) - a) / (z - a || 1)));
      cur += (goal - cur) * (1 - Math.exp((was - now) / 60));
      was = now;
      window.scrollTo(0, cur);
      if (p >= 1 && Math.abs(goal - cur) < 0.5) return;
    }
  };

  // trajectoire en arc, avec une traînée de pixels
  const fly = (a: Point, z: Point, bend: number, dur: number, look: { cls: string; css?: string; size: number; inner: string; tail: number; tailColor: string }) => {
    const mx = (a.x + z.x) / 2 + bend;
    const pts = Array.from({ length: 17 }, (_, n) => {
      const t = (n / 16) ** 1.6, u = 1 - t;
      return { x: u * u * a.x + 2 * u * t * mx + t * t * z.x, y: arcY(a.y, z.y, n / 16) };
    });
    const path = (half: number, k: number, spin: number) => pts.map((p, n) => ({ transform: at({ x: p.x - half, y: p.y - half }, `scale(${k * (1 + 0.35 * Math.sin((Math.PI * n) / 16))}) rotate(${n * spin}deg)`) }));
    for (let n = 1; n <= look.tail; n++) void put("np-px", `background: ${look.tailColor}; opacity: ${0.8 - n * 0.09}`, path(6, 1.1 - n * 0.11, 22), { duration: dur, delay: n * 26 });
    return put(look.cls, look.css ?? "", path(look.size / 2, 1, 0), { duration: dur }, look.inner);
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
    await wait(n * (stacked ? 60 : 190));
    if (gone()) return;
    await animate(w.round, [{ transform: "none" }, { transform: "scale(1.5) translateX(-2px)" }, { transform: "scale(1.5) translateX(2px)" }, { transform: "scale(1.6) translateX(-2px)" }], { duration: 170 });
    if (gone()) return;
    const from = center(w.round), to = center(w.chip);
    w.round.style.visibility = "hidden";
    const dur = stacked ? 600 + n * 125 : 430; // téléphone : elles partent groupées, puis se posent une par une
    sound.sfx("ok", dur - 310, n + 1); // le « ding » sonne 300 ms plus tard, à l'impact
    if (stacked && !n) {
      const ys = wins.map((x) => center(x.chip).y);
      void track(from.y, to.y, dur, (Math.min(...ys) + Math.max(...ys)) / 2 - window.innerHeight * 0.55);
    }
    await fly(from, to, n % 2 ? 50 : -50, dur, { cls: "np-ball", size: 28, inner: "✓", tail: 7, tailColor: color });
    if (gone()) return;
    boom(center(w.chip), 18, color, "+1");
    if (!n) sound.mood("open", 0.15); // #482 la musique s'ouvre au premier impact
    void animate(page, [{ transform: "none" }, { transform: "translate(3px, -2px)" }, { transform: "translate(-3px, 2px)" }, { transform: "none" }], { duration: 150 });
    w.chip.style.zIndex = "3";
    void animate(
      w.chip,
      [
        { transform: "none", offset: 0 },
        { transform: "scale(.86)", offset: 0.22, easing: SPRING },
        { transform: "scale(1.14)", filter: "brightness(1.9)", offset: 0.5 },
        { transform: "scale(.98)", filter: "brightness(1)", offset: 0.8 },
        { transform: "none", offset: 1 },
      ],
      { duration: 560 },
    ).then(() => (w.chip.style.zIndex = ""));
    await wait(120);
    if (!gone()) w.light();
    await wait(260);
  };

  // cascade : chaque puce envoie une rafale d'éclats de ◆ qui remplit son point de la jauge, note après note
  const per = shardsPer(wins.length);
  const dots = [...gauge.querySelectorAll<HTMLElement>(".np-dot")];
  let landed = 0; // remplissage et notes suivent l'ordre d'arrivée : une image sautée ne les fait jamais reculer
  const shard = async (w: Win, i: number, k: number) => {
    const target = dots[(o.before + Math.floor(i / per)) % dots.length];
    const from = center(w.chip), to = center(target);
    const c = GOLDS[i % 4], size = [20, 14, 24, 17][i % 4] + (stacked ? 0 : 4), dur = stacked ? 660 : 560;
    void animate(w.chip, [{ transform: "none" }, { transform: "scale(1.06)", filter: "brightness(1.4)" }, { transform: "none" }], { duration: 110 });
    from.x += ((k % 3) - 1) * 16;
    from.y = Math.min(from.y, window.scrollY + window.innerHeight + 10); // puce plus bas que l'écran : l'éclat entre par le bord
    if (stacked && !i) void track(from.y, to.y, dur, to.y - window.innerHeight * 0.24);
    await fly(from, to, (i % 2 ? 1 : -1) * (15 + ((i * 17) % (stacked ? 40 : 70))), dur, { cls: "np-shard-gem", css: `width: ${size}px; height: ${size}px; color: ${c}; filter: drop-shadow(0 0 5px ${c})`, size, inner: GEM, tail: 2, tailColor: "#d29922" });
    if (gone()) return;
    const hit = landed++, r = hit % per, full = r === per - 1, dot = (o.before + Math.floor(hit / per)) % dots.length;
    setGauge(gauge, full ? dot + 1 : dot + (r + 1) / per);
    sound.sfx("pt", 0, shardNote(dot, r, per));
    void animate(dots[dot], [{ transform: `scale(${full ? 2.1 : 1.45})` }, { transform: "none" }], { duration: full ? 380 : 140, easing: SPRING });
    if (full) boom(center(dots[dot]), 9, GOLD);
  };
  const cascade = (from: number, to: number) =>
    Promise.all(
      wins.slice(from, to).flatMap((w, n) =>
        Array.from({ length: per }, async (_, k) => {
          await wait((n * per + k) * 55);
          if (!gone()) await shard(w, (from + n) * per + k, k);
        }),
      ),
    );

  /** Le « +1 ◆ » éclate au milieu du panneau, puis s'envole vers le compteur, qui saute. */
  const token = async () => {
    const counter = gauge.querySelector<HTMLElement>(".np-bank")!;
    const p = center(card), q = center(counter);
    p.y = Math.max(p.y, window.scrollY + 170);
    sound.sfx("gem");
    boom(p, 34, GOLD);
    const big = (z: Point, k: string) => at({ x: z.x - 90, y: z.y - 30 }, k);
    await put(
      "np-big",
      "",
      [
        { transform: big(p, "scale(.3)"), opacity: 0, easing: SPRING },
        { transform: big(p, "scale(1.25)"), opacity: 1, offset: 0.25 },
        { transform: big(p, "scale(1.1)"), opacity: 1, offset: 0.55, easing: "cubic-bezier(.5,0,.8,.5)" },
        { transform: big(q, "scale(.32)"), opacity: 1 },
      ],
      { duration: 900 },
      "+1 ◆",
    );
    if (gone()) return;
    banked(q, 12, 1.5);
    await wait(260);
  };
  /** #684 Build parfait : le ◆ « +1 » quitte le titre, grossit au milieu du panneau, tient, puis tombe dans la réserve. */
  const prizeFx = async (prize: HTMLElement) => {
    const counter = gauge.querySelector<HTMLElement>(".np-bank")!;
    if (stacked && window.scrollY > 0) await pan(0, 260); // téléphone : on revoit le titre avant que le debug en parte
    if (gone()) return;
    const s = center(prize), q = center(counter), p = center(card);
    p.y = Math.min(Math.max(p.y, window.scrollY + 200), window.scrollY + window.innerHeight - 200);
    void animate(prize.parentElement!, [{ transform: "none" }, { transform: "scale(1.12)", filter: "brightness(1.5)", offset: 0.35 }, { transform: "none" }], { duration: 420 });
    sound.sfx("rise");
    boom(s, 14, GOLD);
    prize.style.visibility = "hidden";
    void wait(420).then(() => {
      if (gone()) return;
      sound.sfx("gem");
      boom(p, 44, GOLD);
    });
    const big = (z: Point, k: string) => at({ x: z.x - 90, y: z.y - 30 }, k);
    await put(
      "np-big np-prizefly",
      "",
      [
        { transform: big(s, ""), easing: "cubic-bezier(.3,0,.3,1)" },
        { transform: big(p, "scale(2.4)"), offset: 0.24, easing: "ease-out" },
        { transform: big(p, "scale(2.05)"), offset: 0.34 },
        { transform: big(p, "scale(2.15)"), offset: 0.72, easing: "cubic-bezier(.5,0,.8,.5)" },
        { transform: big(q, "scale(.32)") },
      ],
      { duration: 1750 },
      PRIZE,
    );
    if (gone()) return;
    banked(q, 22, 2);
    await wait(420);
  };
  /** Le debug est rangé : le compteur saute. */
  const banked = (q: Point, n: number, k: number) => {
    gauge.dataset.bank = String(o.bank);
    setGauge(gauge, filled());
    sound.sfx("pt", 0, 93);
    boom(q, n, GOLD);
    void animate(gauge.querySelector(".np-bank")!, [{ transform: "none" }, { transform: `scale(${k})`, offset: 0.4 }, { transform: "none" }], { duration: 600, easing: "cubic-bezier(.3,1.8,.5,1)" });
  };
  /** Remplissage de la jauge après la ◆, d'après les éclats déjà posés. */
  const filled = () => Math.max(0, landed - toToken * per) / per;

  const play = async () => {
    // « Writing objects » : la ligne se remplit, le disque travaille
    wins.forEach((_, n) => sound.sfx("pipe", 60 + n * 130));
    await wait(stacked ? 320 : 460);
    if (gone()) return;
    if (!stacked) {
      // ordinateur : tout est à l'écran, sauf si la page était défilée ou la fenêtre très basse
      const boxes = wins.map((w) => w.chip.getBoundingClientRect());
      const up = Math.min(...boxes.map((b) => b.top)) - 90, down = Math.max(...boxes.map((b) => b.bottom)) - window.innerHeight + 24;
      if (up < 0 || down > 0) await pan(window.scrollY + (up < 0 ? up : down), 300);
    }
    await Promise.all(wins.map(land));
    if (gone()) return;

    // toute la collection répond : une vague part de la dernière puce touchée
    const c = center(wins[wins.length - 1].chip);
    sound.sfx("rise", stacked ? 60 : 0);
    sound.mood("duck", 0.5); // la montée dorée passe devant
    page.querySelectorAll(".notion.ok").forEach((e) => {
      const p = center(e);
      void animate(e, [{ transform: "none" }, { transform: "translateY(-9px) scale(1.04)", filter: "brightness(1.5)" }, { transform: "none" }], { duration: 320, delay: Math.hypot(p.x - c.x, p.y - c.y) * 0.55, easing: "ease-out" });
    });
    await wait(90);
    await cascade(0, toToken || wins.length);
    if (toToken && !gone()) {
      await wait(90);
      if (gone()) return;
      const big = o.prize ? prizeFx(o.prize) : token();
      await wait(280);
      if (gone()) return;
      setGauge(gauge, 0);
      await wait(60);
      if (o.prize) await big; // les derniers éclats attendent que le debug soit rangé
      if (gone()) return;
      await Promise.all([big, cascade(toToken, wins.length)]);
    } else await wait(160);
    if (stacked && window.scrollY > 0) await pan(0, 300);
  };

  let stop = () => {};
  const skipped = new Promise<void>((done) => {
    const skip = (e: Event) => {
      if ((e.target as Element | null)?.closest?.(".mutebtn")) return; // couper le son ne passe pas l'animation
      if (e instanceof KeyboardEvent && (e.key !== "Enter" || e.repeat)) return;
      e.preventDefault();
      e.stopPropagation();
      if (gone()) return;
      over = true;
      for (const a of [...moving]) a.cancel();
      sound.sfx(toToken ? "gem" : "pt", 0, toToken ? 0 : 88);
      wins.forEach((w) => w.light());
      if (stacked) window.scrollTo(0, 0);
      done();
    };
    const letGo = () => void (free = true);
    document.addEventListener("click", skip, true);
    document.addEventListener("keydown", skip, true);
    window.addEventListener("wheel", letGo, { passive: true });
    window.addEventListener("touchmove", letGo, { passive: true });
    stop = () => {
      document.removeEventListener("click", skip, true);
      document.removeEventListener("keydown", skip, true);
      window.removeEventListener("wheel", letGo);
      window.removeEventListener("touchmove", letGo);
    };
  });
  try {
    await Promise.race([play(), skipped]);
  } finally {
    stop();
    fx.remove();
  }
}
