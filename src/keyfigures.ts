// #822 Profil : la ligne « grade = » et les 4 chiffres clés, qui ouvrent Stats.
import "./keyfigures.css";
import { sound } from "./audio";
import { dailyPoints } from "./dailycore";
import { loadDays } from "./dailystore";
import { h } from "./dom";
import { IS_DEVELOP } from "./env";
import { reducedMotion, vibrate } from "./fx";
import { GRADES, gradeState } from "./grades";
import { octicon } from "./octicons";
import { gridTotals } from "./pointscard";
import { totalPoints } from "./pointscore";
import { rollAt, rollFrom, type Seen } from "./seencore";
import { loadProgress } from "./storage";
import { ALL_GRIDS } from "./config";

/** Chiffres vus à la dernière visite du profil : à part de ceux de Stats, pour qu'aucun des deux écrans ne cache les gains de l'autre. */
const SEEN_KEY = IS_DEVELOP ? "merge-conflict:develop:profile-figures:v1" : "merge-conflict:profile-figures:v1";
/** Départ des points, leur durée, celle des autres chiffres et leur décalage (ms). */
const START = 350, FIRST = 800, NEXT = 420, GAP = 220;
const NOTES = [72, 76, 79, 84];
const fmt = (n: number) => n.toLocaleString("fr-FR").replace(/\s/g, "\u00a0");

/** git reset --hard : plus rien de vu, rien ne défile à la prochaine visite. */
export function resetFigures() {
  try {
    localStorage.removeItem(SEEN_KEY);
  } catch {
    /* navigation privée */
  }
}

/** La ligne « grade = » de la carte [user]. */
export function gradeLine() {
  const i = gradeState().index;
  return h("div", { class: "pf-kv" }, h("span", { class: "pf-k" }, "grade ="), h("span", { class: "kf-grade", style: `--c: ${i < 0 ? "#8b949e" : GRADES[i].color}` }, h("i", { "aria-hidden": "true" }), i < 0 ? "aucun" : GRADES[i].name));
}

const FIGURES = [
  { key: "points", name: "points", icon: null },
  { key: "grids", name: "grilles", icon: "check-circle" },
  { key: "full", name: "à 3 checks", icon: "trophy" },
  { key: "notions", name: "notions", icon: "cards" },
] as const;

/** Les 4 chiffres : ceux qui ont monté depuis la dernière visite défilent, les autres ne bougent pas. */
export function keyFigures(): HTMLElement {
  const progress = loadProgress();
  const now: Seen = {
    points: totalPoints(progress) + dailyPoints(loadDays()), // comme Stats
    grids: gridTotals(progress).done,
    full: ALL_GRIDS.filter((g) => progress[g.id]?.stars === 3).length,
    notions: gradeState().unlocked,
  };
  let seen: Seen | null = null;
  try {
    seen = JSON.parse(localStorage.getItem(SEEN_KEY) ?? "null") as Seen | null;
    localStorage.setItem(SEEN_KEY, JSON.stringify(now));
  } catch {
    /* navigation privée */
  }
  const roll = rollFrom(seen, now);
  const cells = FIGURES.map((f, k) => {
    const { from, to } = roll[f.key];
    const num = h("b", {}, fmt(to));
    const plus = to > from ? h("em", {}, `+${fmt(to - from)}`) : null;
    const el = h("span", { class: `kf-c${k ? "" : " big"}` }, f.icon ? h("span", { class: "kf-ic", html: octicon(f.icon) }) : null, h("span", { class: "kf-v" }, num, plus), h("small", {}, f.name));
    return { from, to, num, plus, el };
  });
  const el = h(
    "a",
    { class: "pf-card kf", href: "#/stats", "aria-label": `Stats : ${FIGURES.map((f) => `${fmt(now[f.key])} ${f.name}`).join(", ")}` },
    h("span", { class: "pf-sec", "aria-hidden": "true" }, "git shortlog --stats", h("span", { class: "kf-go", html: octicon("chevron-right") })),
    h("span", { class: "kf-g", "aria-hidden": "true" }, ...cells.map((c) => c.el)),
  );
  if (reducedMotion()) return el;
  let turn = 0;
  cells.forEach((c, k) => {
    const plus = c.plus;
    if (!plus) return;
    // Les points d'abord, puis les autres un par un
    const order = turn++, ms = k ? NEXT : FIRST, at = START + (order ? (cells[0].plus ? FIRST - 100 : 0) + (order - (cells[0].plus ? 1 : 0)) * GAP : 0);
    c.num.textContent = fmt(c.from);
    plus.style.visibility = "hidden";
    const t0 = performance.now() + at;
    const step = (t: number) => {
      if (!el.isConnected) return;
      const q = (t - t0) / ms;
      c.num.textContent = fmt(rollAt(c.from, c.to, q));
      if (q < 1) return void requestAnimationFrame(step);
      c.el.classList.add("hit");
      plus.style.visibility = "";
      sound.sfx("pt", 0, NOTES[order]);
      vibrate(10);
    };
    requestAnimationFrame(step);
  });
  return el;
}
