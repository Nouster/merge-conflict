// #822 La ligne de carrière se déplie : chaque losange quitte la barre et descend à côté du nom de son grade.
import { sound } from "./audio";
import { LAST } from "./careercore";
import { h } from "./dom";
import { examWait } from "./examcard";
import { reducedMotion } from "./fx";
import { GRADES, gradeState } from "./grades";

const FLY = 340, STEP = 14, OUT = 140;
const fmt = (n: number) => n.toLocaleString("fr-FR").replace(/\s/g, "\u00a0");

let close: ((back?: boolean) => void) | null = null;

/** La note du grade suivant : le compte de notions, sinon où en est son examen. */
function nextNote(i: number, s: ReturnType<typeof gradeState>) {
  if (s.exam !== i) return h("small", {}, `${fmt(s.progress[i].done)} / ${fmt(s.progress[i].total)} notions`);
  const left = examWait(i);
  return left ? h("small", {}, `Examen dans ${left} grille${left > 1 ? "s" : ""}`) : h("small", { class: "ready" }, "Examen prêt");
}

/** Déplie les grades sous la barre ; un appui n'importe où, Échap, le retour ou un changement d'écran referment. */
export function openGrades(strip: HTMLElement) {
  if (close) return close();
  const s = gradeState(), still = reducedMotion();
  const bar = strip.closest("header")!.getBoundingClientRect();
  const avatar = strip.querySelector(".ab-av")!.getBoundingClientRect();
  const small = [...strip.querySelectorAll<HTMLElement>(".cb-d")].map((d) => d.getBoundingClientRect());
  // D'où part chaque losange : le sien sur la ligne, l'avatar pour le grade tenu
  const from = (i: number) => (i === s.index ? avatar : small[s.index >= 0 && i > s.index ? i - 1 : i]);
  const next = s.index >= LAST ? -1 : s.index + 1;
  const rows = GRADES.map((g, i) => {
    const kind = i === s.index ? "cur" : i < s.index ? "done" : i === next ? "next" : "fut";
    return h("li", { class: `gp-r ${kind}`, style: `--c: ${g.color}; --n: ${GRADES[Math.min(LAST, i + 1)].color}`, "aria-current": kind === "cur" ? "true" : undefined }, h("i", { class: "gp-d", "aria-hidden": "true" }), h("span", {}, g.name), kind === "next" ? nextNote(i, s) : null);
  });
  const panel = h("div", { class: "gp", role: "dialog", "aria-modal": "true", "aria-label": "Grades", tabindex: -1 }, h("ol", {}, ...rows));
  const layer = h("div", { class: "gp-veil", style: `top: ${bar.bottom}px` }, panel);
  const under = (strip.querySelector(".cb-s.cur") ?? strip.querySelector(".ab-av"))!.getBoundingClientRect();
  document.body.append(layer);
  const w = panel.offsetWidth;
  panel.style.left = `${Math.max(8, Math.min(document.documentElement.clientWidth - w - 8, under.left + under.width / 2 - w / 2))}px`;
  const opener = () => document.querySelector<HTMLElement>(".appnav .cb-open");
  opener()?.setAttribute("aria-expanded", "true");
  panel.focus({ preventScroll: true });
  sound.sfx("tab");
  // Le retour du système referme le panneau, sans changer d'écran
  history.pushState({ grades: true }, "");

  // Panneau ouvert, le premier appui ne fait que le refermer (la barre n'est pas voilée)
  const tap = (e: Event) => {
    e.preventDefault();
    e.stopPropagation();
    close?.();
  };
  const key = (e: KeyboardEvent) => {
    if (e.key === "Tab") e.preventDefault(); // rien d'autre à atteindre dans le panneau
    if (e.key === "Escape") close?.();
  };
  const popped = () => close?.(false);
  const left = () => close?.(false);
  close = (back = true) => {
    close = null;
    document.removeEventListener("click", tap, true);
    removeEventListener("keydown", key);
    removeEventListener("popstate", popped);
    removeEventListener("hashchange", left);
    if (back && (history.state as { grades?: boolean } | null)?.grades) history.back();
    const btn = opener();
    btn?.setAttribute("aria-expanded", "false");
    btn?.focus({ preventScroll: true });
    if (still) return layer.remove();
    layer.style.pointerEvents = "none";
    layer.animate([{ opacity: 1 }, { opacity: 0 }], { duration: OUT, fill: "forwards" }).onfinish = () => layer.remove();
    panel.animate([{ transform: "none" }, { transform: "translateY(-14px)" }], { duration: OUT, fill: "forwards" });
  };
  document.addEventListener("click", tap, true);
  addEventListener("keydown", key);
  addEventListener("popstate", popped);
  addEventListener("hashchange", left);
  if (still) return;
  layer.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 120 });
  rows.forEach((r, i) => {
    const d = r.querySelector<HTMLElement>(".gp-d")!, z = d.getBoundingClientRect(), a = from(i);
    const dx = a.left + a.width / 2 - z.left - z.width / 2, dy = a.top + a.height / 2 - z.top - z.height / 2;
    d.animate([{ transform: `translate(${dx}px, ${dy}px) rotate(45deg)` }, { transform: "translate(0, 0) rotate(225deg)" }], { duration: FLY, delay: i * STEP, fill: "backwards", easing: "cubic-bezier(.3, 1.15, .5, 1)" });
    r.querySelectorAll("span, small").forEach((t) => t.animate([{ opacity: 0, transform: "translateX(-10px)" }, { opacity: 1, transform: "none" }], { duration: 180, delay: 150 + i * STEP, fill: "backwards" }));
  });
}
