// #693 La barre d'onglets : Branches, Notions et Setup, sur ces trois pages seulement. En bas sur téléphone, dans la barre du haut sur ordinateur.
import { sound } from "./audio";
import { dotTab } from "./dailycore";
import { dailyDone, dailyDue } from "./dailystore";
import { h } from "./dom";
import { FORK_TAB } from "./forkicon";
import { reducedMotion } from "./fx";
import { introClosed } from "./intro";
import { CPU } from "./setuppage";
import { newChips } from "./setupkit";

type Tab = "#/" | "#/daily" | "#/notions" | "#/setup";

/** #748 Quatre petits carrés ; le premier devient vert une fois la grille du jour faite. */
export const squares = (done: boolean) =>
  `<svg viewBox="0 0 16 16">${[[1, 1], [9, 1], [1, 9], [9, 9]].map(([x, y], i) => `<rect x="${x}" y="${y}" width="6" height="6" rx="1.3" ${done && !i ? 'class="tb-done" fill="#3fb950" stroke="#3fb950"' : 'fill="none" stroke="#8b949e"'} stroke-width="1.3"/>`).join("")}</svg>`;

const ICONS: Record<Tab, string> = {
  "#/": FORK_TAB,
  "#/daily": "",
  "#/notions":
    '<svg viewBox="0 0 16 16"><rect x="4.5" y="1" width="9" height="11" rx="1.5" fill="none" stroke="#8b949e" stroke-width="1.3" transform="rotate(9 9 6.5)"/>' +
    '<rect x="2.5" y="3" width="9" height="12" rx="1.5" fill="#21262d" stroke="#e6edf3" stroke-width="1.3"/>' +
    '<path d="M5 7h4M5 9.5h2.5" stroke="#3fb950" stroke-width="1.3" stroke-linecap="round"/></svg>',
  "#/setup": CPU,
};
const NAMES: Record<Tab, string> = { "#/": "Branches", "#/daily": "Daily", "#/notions": "Notions", "#/setup": "Setup" };

/** Le point doré était déjà là à l'écran d'avant : il n'éclot qu'une fois. */
let dotted = false;

interface TabOptions {
  /** Des notions viennent d'être gagnées : l'icône Notions saute une fois. */
  hop?: boolean;
  /** Toucher l'onglet de la page ouverte ; par défaut, retour en haut. */
  again?: () => void;
}

export function tabBar(at: Tab, { hop = false, again }: TabOptions = {}): HTMLElement {
  const dot = dotTab(at, dailyDue(), newChips().length > 0);
  const links = (Object.keys(NAMES) as Tab[]).map((to) => {
    const badge = to === dot ? h("span", { class: "tb-dot", "aria-hidden": "true" }) : null;
    const icon = h("span", { class: "tb-ic", "aria-hidden": "true", html: to === "#/daily" ? squares(dailyDone()) : ICONS[to] });
    if (badge) icon.append(badge);
    if (badge && !dotted) play(badge, [{ transform: "scale(0)" }, { transform: "scale(1.6)", offset: 0.6 }, { transform: "scale(1)" }], { duration: 360, delay: 1300, fill: "backwards" });
    if (hop && to === "#/notions")
      play(icon, [{ transform: "none" }, { transform: "translateY(-9px) rotate(-8deg)", offset: 0.35 }, { transform: "translateY(0) scale(1.12, .88)", offset: 0.7 }, { transform: "none" }], { duration: 460, delay: 900, easing: "ease-out" });
    const a = h("a", { href: to, ...(to === at ? { "aria-current": "page" } : {}), ...(badge ? { "aria-label": to === "#/daily" ? "Daily, grille du jour à jouer" : "Setup, nouvelle puce à ta portée" } : {}) }, icon, NAMES[to]);
    a.addEventListener("click", (e) => {
      sound.sfx("type");
      if (to !== at) return;
      e.preventDefault();
      if (again) again();
      else window.scrollTo({ top: 0, behavior: reducedMotion() ? "auto" : "smooth" });
    });
    return a;
  });
  dotted = dot !== null;
  return h("nav", { class: "tabbar", "aria-label": "Navigation" }, ...links);
}

/** Une animation à l'arrivée, une fois l'intro passée. */
function play(el: HTMLElement, frames: Keyframe[], timing: KeyframeAnimationOptions) {
  if (reducedMotion()) return;
  void introClosed().then(() => el.animate(frames, timing));
}
