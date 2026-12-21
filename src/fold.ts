// #374 Plier / déplier une branche du git graph, avec le vocabulaire de ggintro.ts
import { animate } from "motion";
import { animateTexts, EASE_OUT, POP } from "./ggintro";
const go = (el: Element, kf: object, o: object) => animate(el as HTMLElement, kf as never, o as never);
const rowsOf = (g: HTMLElement) => [...g.querySelectorAll<HTMLElement>(".gg-list > *")];
const segsOf = (g: HTMLElement) => [...g.querySelectorAll<HTMLElement>(".gg-seg:not(.gg-trunk)")];

/** Géométrie : de combien chaque pièce remonte quand les lignes des branches `ids` disparaissent. */
function geo(g: HTMLElement, ids: Set<string>) {
  const top = g.getBoundingClientRect().top;
  const rows = rowsOf(g).map((el) => {
    const r = el.getBoundingClientRect();
    return { el, y: r.top - top, h: r.height, br: el.dataset.br ?? "", gone: ids.has(el.dataset.br ?? "") && !el.dataset.head };
  });
  const shift = (y: number) => rows.reduce((n, r) => n + (r.gone && r.y + r.h / 2 < y ? r.h : 0), 0);
  const headY = (id: string) => rows.find((r) => r.el.dataset.head === id)!.y;
  const segs = segsOf(g).map((el) => ({ el, y: el.getBoundingClientRect().top - top, gone: ids.has(el.dataset.br ?? "") && !el.dataset.fork }));
  const H = rows.reduce((n, r) => n + (r.gone ? r.h : 0), 0);
  return { rows, segs, shift, headY, H, full: g.offsetHeight };
}
const clip = (px: number, full: number) => `inset(0 0 ${(100 * px) / full}% 0)`;

/** Plier : la branche se résorbe dans son nœud de fork, le bas du graph remonte avec le tronc. */
export async function collapse(g: HTMLElement, ids: Set<string>) {
  const { rows, segs, shift, headY, H, full } = geo(g, ids);
  if (!H) return;
  const all: ReturnType<typeof animate>[] = [];
  const o = { duration: 0.34, ease: [0.6, 0, 0.2, 1] };
  const gone = rows.filter((r) => r.gone);
  gone.forEach((r, i) => {
    const dy = headY(r.br) - shift(headY(r.br)) - r.y;
    const d = (Math.min(gone.length - 1 - i, 6)) * 0.018; // du bas vers le haut
    all.push(go(r.el, { y: [0, dy], opacity: [1, 0] }, { ...o, duration: 0.3, delay: d }));
    const node = r.el.querySelector(".gg-node");
    if (node) all.push(go(node, { x: "-50%", y: "-50%", scale: [1, 0.2] }, { duration: 0.3, delay: d }));
  });
  rows.filter((r) => !r.gone).forEach((r) => all.push(go(r.el, { y: [0, -shift(r.y + 1)] }, o)));
  segs.forEach((s) => all.push(s.gone ? go(s.el, { clipPath: ["inset(0 0 0% 0)", "inset(0 0 100% 0)"], opacity: [1, 0] }, { duration: 0.22, ease: "easeIn" }) : go(s.el, { y: [0, -shift(s.y)] }, o)));
  const trunk = g.querySelector(".gg-trunk");
  if (trunk) all.push(go(trunk, { clipPath: [clip(0, full), clip(H, full)] }, o));
  g.style.overflow = "hidden";
  all.push(go(g, { height: [full + "px", full - H + "px"] }, o));
  await Promise.all(all.map((c) => c.finished));
}

/** Déplier : le bas du graph descend, puis la branche se retrace comme à l'ouverture, en beaucoup plus court. */
export async function expand(g: HTMLElement, ids: Set<string>) {
  const { rows, segs, shift, H, full } = geo(g, ids);
  if (!H) return;
  const all: ReturnType<typeof animate>[] = [];
  const o = { duration: 0.32, ease: EASE_OUT };
  g.style.overflow = "hidden";
  all.push(go(g, { height: [full - H + "px", full + "px"] }, o));
  rows.filter((r) => !r.gone).forEach((r) => all.push(go(r.el, { y: [-shift(r.y + 1), 0] }, o)));
  const trunk = g.querySelector(".gg-trunk");
  if (trunk) all.push(go(trunk, { clipPath: [clip(H, full), clip(0, full)] }, o));
  const fresh = rows.filter((r) => r.gone);
  const step = Math.min(0.07, 0.42 / Math.max(fresh.length, 1));
  fresh.forEach((r, k) => {
    const t = 0.06 + k * step;
    const node = r.el.querySelector(".gg-node");
    const txt = r.el.querySelector<HTMLElement>(".gg-txt");
    r.el.style.opacity = "1";
    if (node) all.push(go(node, { x: "-50%", y: "-50%", scale: [0, 1] }, { ...POP, delay: t }));
    if (txt) {
      all.push(go(txt, { opacity: [0, 1], x: [-10, 0] }, { duration: 0.35, delay: t, ease: EASE_OUT }));
      animateTexts(txt, t, go as never);
    }
    r.el.querySelectorAll(".gg-ring .arc.on").forEach((a, j) => all.push(go(a, { strokeDashoffset: [1, 0] }, { duration: 0.14, delay: t + 0.15 + j * 0.1, ease: "linear" })));
    const head = r.el.querySelector(".gg-headbtn");
    if (head) all.push(go(head, { opacity: [0, 1], y: [-14, 0], scale: [0.6, 1] }, { type: "spring", bounce: 0.5, visualDuration: 0.45, delay: t + 0.3 }));
  });
  let k = 0;
  segs.forEach((s) => {
    if (!s.gone) return void all.push(go(s.el, { y: [-shift(s.y), 0] }, o));
    const fork = s.el.classList.contains("gg-fork");
    all.push(go(s.el, { clipPath: [fork ? "inset(0 100% 0 0)" : "inset(0 0 100% 0)", "inset(0 0% 0% 0)"] }, { duration: 0.25, delay: 0.04 + Math.min(k++, 8) * 0.05, ease: EASE_OUT }));
  });
  await Promise.all(all.map((c) => c.finished));
  g.style.overflow = "";
  g.style.height = "";
}

/** Le nœud d'une branche qui vient de se replier encaisse le repli (petit rebond). */
export function bounce(g: HTMLElement, ids: Set<string>) {
  g.querySelectorAll<HTMLElement>(".gg-bhead").forEach((li) => {
    if (ids.has(li.dataset.head!)) li.querySelector(".gg-node")?.animate([{ scale: 1 }, { scale: 1.6 }, { scale: 1 }], { duration: 320, easing: "cubic-bezier(.34,1.56,.64,1)" });
  });
}
