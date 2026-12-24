// « Souder la puce » : le bouton de déblocage du Setup, à maintenir 1 s, et les éclats de la fin.
import { h } from "./dom";
import { reducedMotion } from "./fx";

const HOLD = 1000; // ms pour souder
const DRAIN = 300; // ms pour se vider quand on lâche
const SHORT = 250; // en dessous : un simple appui, on explique
const PINS = 8;

export interface Solder {
  el: HTMLElement;
  /** La puce change sous le doigt : on arrête tout, rien n'est dépensé. */
  cancel: () => void;
}

export function solderButton(o: {
  label: string;
  world: string;
  icon: () => Node;
  onStart: () => void;
  /** Avancement de 0 à 1, à la montée comme à la descente. */
  onProgress: (p: number) => void;
  /** Une broche s'allume à la montée. */
  onPin: () => void;
  onDone: () => void;
}): Solder {
  const face = (ink: string) => {
    const label = h("b", {}, "Souder");
    const sub = h("small", {}, "maintiens");
    return { label, sub, el: h("span", { class: `su-face ${ink}`, "aria-hidden": "true" }, h("span", {}, o.icon(), label), sub) };
  };
  const under = face("ink"), over = face("ink2");
  const fill = h("span", { class: "su-fill" });
  const sparks = h("span", { class: "su-sparks", "aria-hidden": "true" }, h("i", {}), h("i", {}), h("i", {}));
  const btn = h("button", { class: "su-buy", type: "button", "aria-label": o.label }, fill, under.el, over.el, sparks);
  const rows = ["top", "bottom"].map((side) => h("span", { class: `su-pins ${side}`, "aria-hidden": "true" }, ...Array.from({ length: PINS }, () => h("i", {}))));
  const toast = h("span", { class: "su-toast", role: "status" });
  const el = h("div", { class: "su-chip", "data-world": o.world }, rows[0], btn, rows[1], toast);

  let p = 0, dir = 0, raf = 0, last = 0, t0 = 0, lit = 0, done = false, hide = 0;
  const show = () => {
    const pct = Math.round(p * 100);
    el.style.setProperty("--p", `${p * 100}%`);
    el.style.setProperty("--glow", `${Math.round(p * 20)}px`);
    for (const f of [under, over]) {
      f.label.textContent = done ? "Soudée" : dir > 0 ? `${pct} %` : "Souder";
      f.sub.textContent = done ? "✓" : dir > 0 ? "ne lâche pas" : "maintiens";
    }
    const n = done ? PINS : Math.min(PINS, Math.ceil(p * PINS - 0.5));
    rows.forEach((r) => [...r.children].forEach((pin, i) => pin.classList.toggle("on", i < n)));
    for (; lit < n; lit++) if (dir > 0) o.onPin();
    lit = n;
    o.onProgress(p);
  };
  const frame = (t: number) => {
    if (!btn.isConnected) return stop();
    const dt = Math.min(100, Math.max(0, t - last));
    last = t;
    p = Math.min(1, Math.max(0, p + (dir > 0 ? dt / HOLD : -dt / DRAIN)));
    if (p >= 1) return finish();
    show();
    if (dir < 0 && p === 0) return stop();
    raf = requestAnimationFrame(frame);
  };
  const stop = () => {
    cancelAnimationFrame(raf);
    raf = dir = 0;
  };
  const run = (d: 1 | -1) => {
    cancelAnimationFrame(raf);
    dir = d;
    last = performance.now();
    el.classList.toggle("holding", d > 0);
    el.classList.toggle("jit", d > 0 && !reducedMotion());
    raf = requestAnimationFrame(frame);
  };
  const start = () => {
    if (done || dir > 0) return;
    t0 = performance.now();
    toast.textContent = "";
    o.onStart();
    run(1);
    show();
  };
  const release = () => {
    if (done || dir <= 0) return;
    if (performance.now() - t0 < SHORT) {
      toast.textContent = "Maintiens pour souder";
      clearTimeout(hide);
      hide = window.setTimeout(() => (toast.textContent = ""), 1400);
    }
    run(-1);
    show();
  };
  const finish = () => {
    done = true;
    p = 1;
    stop();
    el.classList.remove("holding", "jit");
    el.classList.add("done", "open");
    btn.setAttribute("aria-disabled", "true");
    show();
    o.onDone();
  };

  btn.addEventListener("pointerdown", (e) => { if (e.button === 0 && e.isPrimary) start(); });
  for (const ev of ["pointerup", "pointerleave", "pointercancel", "blur"]) btn.addEventListener(ev, release);
  // Au doigt, le bouton garde le pointeur : on vérifie nous-mêmes qu'il n'a pas glissé dehors
  btn.addEventListener("pointermove", (e) => {
    const r = btn.getBoundingClientRect();
    if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) release();
  });
  btn.addEventListener("keydown", (e) => {
    if (e.key === "Escape") return release();
    if (e.key !== " " && e.key !== "Enter") return;
    e.preventDefault();
    if (!e.repeat) start();
  });
  btn.addEventListener("keyup", (e) => {
    if (e.key !== " " && e.key !== "Enter") return;
    e.preventDefault();
    release();
  });
  // Un clic sans pointeur (lecteur d'écran) : la soudure avance seule, Échap l'annule
  btn.addEventListener("click", (e) => { if (e.detail === 0) start(); });
  btn.addEventListener("contextmenu", (e) => e.preventDefault());

  return { el, cancel: () => { if (!done && (dir || p)) { stop(); p = 0; el.classList.remove("holding", "jit"); show(); } } };
}

// ───────── Les éclats : posés sur la page, retirés tout seuls
const middle = (el: Element) => {
  const r = el.getBoundingClientRect();
  return { x: r.left + r.width / 2, y: r.top + r.height / 2 };
};
const spawn = (cls: string, x: number, y: number, style: string, ms: number, text = "") => {
  const el = h("span", { class: `su-fx ${cls}`, "aria-hidden": "true", style: `left:${x}px;top:${y}px;${style}` }, text);
  document.body.append(el);
  window.setTimeout(() => el.remove(), ms);
};
const BITS = ["#f0b429", "#fff3c4", "#3fb950", "#a371f7", "#58a6ff"];

/** Une gerbe d'éclats et des anneaux, au centre de `at`. */
export function burst(at: Element, rings: string[]) {
  const { x, y } = middle(at);
  for (let i = 0; i < 20; i++) {
    const a = (i / 20) * Math.PI * 2 + 0.2, d = 55 + ((i * 37) % 45);
    spawn(`su-bit${i % 3 ? "" : " long"}`, x, y, `background:${BITS[i % BITS.length]};--x:${Math.round(Math.cos(a) * d)}px;--y:${Math.round(Math.sin(a) * d)}px`, 800);
  }
  rings.forEach((c, i) => spawn("su-ring", x, y, `border-color:${c};animation-delay:${i * 0.12}s`, 600 + i * 120));
}

export const rise = (at: Element, text: string) => {
  const { x, y } = middle(at);
  spawn("su-rise", x, y, "", 900, text);
};

export const flash = () => spawn("su-flash", 0, 0, "", 350);
