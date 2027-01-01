// #174 Bulles « hint: » : fond sombre, police mono, bord gauche jaune, flèche vers l'élément réel qui porte un anneau jaune.
// Une seule à la fois ; elles ne cachent jamais le mot en cours ni le clavier.
import { h } from "./dom";
import { reducedMotion } from "./fx";
import type { Game, GameEvent } from "./game";
import { gradeState } from "./grades";
import { EXTRA_TIPS, GAME_TIPS, loadOnboarding, markMet, markTip, type Part, type Tip } from "./onboarding";

type Target = HTMLElement | HTMLElement[] | null;
/** git init a déjà débloqué 6 notions : la suivante est la première d'une vraie partie. */
const FIRST_UNLOCKS = 7;

export interface BubbleOpts {
  tip: Tip;
  target: () => Target;
  /** Éléments à ne pas recouvrir (le mot en cours, le clavier). */
  avoid?: () => Target[];
  /** « 3/8 » */
  count?: string;
  /** `null` : pas de bouton, la bulle se ferme avec l'action qu'elle demande. */
  ok?: string | null;
  /** #206 Libellé court du bouton sur téléphone, et son nom accessible. */
  okNarrow?: string;
  okAria?: string;
  onOk?: () => void;
  /** #206 La bulle se ferme seule après ce délai (fine barre de progression). */
  lifeMs?: number;
  /** La bulle se place au-dessus de sa cible, remontée vers le haut de l'écran : ce qui suit reste visible. */
  above?: boolean;
}

/** Hauteur à l'écran d'une cible `above` : la place de l'en-tête et de la bulle au-dessus d'elle. */
const ABOVE_TOP = 240;

let current: { close: () => void } | null = null;

export const closeBubble = () => current?.close();
export const isBubbleOpen = () => current !== null;

const rectOf = (t: Target): DOMRect | null => {
  const els = (Array.isArray(t) ? t : t ? [t] : []).filter((e) => e.isConnected);
  if (!els.length) return null;
  const rs = els.map((e) => e.getBoundingClientRect()).filter((r) => r.width || r.height);
  if (!rs.length) return null;
  const left = Math.min(...rs.map((r) => r.left)), top = Math.min(...rs.map((r) => r.top));
  return new DOMRect(left, top, Math.max(...rs.map((r) => r.right)) - left, Math.max(...rs.map((r) => r.bottom)) - top);
};

const overlap = (a: DOMRect, b: DOMRect) => Math.max(0, Math.min(a.right, b.right) - Math.max(a.left, b.left)) * Math.max(0, Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top));

export const partsHtml = (parts: Part[]) =>
  parts.map((p) => (typeof p === "string" ? document.createTextNode(p) : h("span", { class: `tp-${p[1]}` }, p[0])));

/** La partie de la cible que ni la barre du haut ni le panneau de saisie fixé en bas ne recouvrent : l'anneau ne passe pas par-dessus. */
function uncovered(r: DOMRect, t: Target): DOMRect {
  const els = (Array.isArray(t) ? t : t ? [t] : []).filter((e) => e.isConnected);
  let top = r.top, bottom = r.bottom;
  for (const [sel, side] of [[".topbar", "top"], [".typing", "bottom"]] as const) {
    const bar = document.querySelector<HTMLElement>(sel);
    if (!bar || els.every((e) => bar.contains(e)) || !["fixed", "sticky"].includes(getComputedStyle(bar).position)) continue;
    const b = bar.getBoundingClientRect();
    if (!b.height) continue;
    if (side === "bottom" && b.width < window.innerWidth - 1) continue; // couché : le panneau est à côté, il ne recouvre pas la grille
    if (side === "top") top = Math.max(top, b.bottom + 4);
    else if (getComputedStyle(bar).position === "fixed") bottom = Math.min(bottom, b.top - 4);
  }
  return new DOMRect(r.left, top, r.width, Math.max(0, bottom - top));
}

/** Affiche une bulle (et ferme la précédente). */
export function showBubble(o: BubbleOpts) {
  current?.close();
  const ok = o.ok === null
    ? null
    : o.okNarrow
    ? h("button", { class: "tp-ok", type: "button", "aria-label": o.okAria }, h("span", { class: "wide-only" }, o.ok ?? "Compris"), h("span", { class: "narrow-only" }, o.okNarrow))
    : h("button", { class: "tp-ok", type: "button", "aria-label": o.okAria }, o.ok ?? "Compris");
  const life = o.lifeMs ? h("span", { class: "tp-life", "aria-hidden": "true", style: `--life: ${o.lifeMs}ms` }) : null;
  const arrow = h("span", { class: "tp-arr", "aria-hidden": "true" });
  const el = h(
    "div",
    { class: "tip-bubble", role: "status", "aria-live": "polite", "data-tip": o.tip.id },
    arrow,
    h("p", { class: "tp-txt" }, h("b", { class: "tp-h" }, "hint:"), " ", ...partsHtml(o.tip.text)),
    h("div", { class: "tp-row" }, ok, o.count ? h("span", { class: "tp-cnt" }, o.count) : null),
    life,
  );
  const ring = h("div", { class: "tip-ring", "aria-hidden": "true" });
  document.body.append(ring, el);
  let alive = true;
  let raf = 0;

  // La cible est amenée à l'écran une fois, au début
  const first = o.target();
  const f = Array.isArray(first) ? first[0] : first;
  const r0 = rectOf(first);
  if (o.above && r0) window.scrollBy({ top: r0.top - ABOVE_TOP, behavior: "auto" });
  else if (f && r0 && (r0.top < 60 || r0.bottom > window.innerHeight - 60)) f.scrollIntoView({ block: "center", behavior: "auto" });

  const place = () => {
    if (!alive) return;
    const r = rectOf(o.target());
    if (!r) {
      ring.hidden = true;
      el.style.visibility = "hidden";
      raf = window.setTimeout(place, 250);
      return;
    }
    el.style.visibility = "";
    const v = uncovered(r, o.target());
    ring.hidden = v.height < 8;
    Object.assign(ring.style, { left: `${v.left - 4}px`, top: `${v.top - 4}px`, width: `${v.width + 8}px`, height: `${v.height + 8}px` });
    const W = window.innerWidth, H = window.innerHeight;
    // #47 Téléphone couché : la bulle reste du côté de la grille, la définition reste lisible
    const panel = matchMedia("(pointer: coarse) and (orientation: landscape) and (max-height: 520px)").matches ? document.querySelector<HTMLElement>(".typing")?.getBoundingClientRect() : undefined;
    const edge = panel?.width ? panel.left : W;
    const w = Math.min(380, edge - 24);
    el.style.width = `${w}px`;
    const bh = el.offsetHeight;
    const word = edge < W ? rectOf([...document.querySelectorAll<HTMLElement>(".cell.in-word")]) : null;
    const avoid = [...(o.avoid?.() ?? []).map(rectOf), word].filter((x): x is DOMRect => !!x);
    const kb = (o.avoid?.() ?? []).map(rectOf).filter((x): x is DOMRect => !!x && x.bottom >= H - 2 && x.left < edge - 1);
    const bottomLimit = Math.min(H, ...kb.map((k) => k.top)) - 8;
    const clampX = (x: number) => Math.max(12, Math.min(edge - w - 12, x));
    const cx = r.left + r.width / 2;
    // Cible à l'intérieur d'une zone à éviter (touche du clavier) : la bulle se place autour de la zone entière
    const box0 = avoid.find((a) => overlap(r, a) >= r.width * r.height - 1) ?? r;
    type Cand = { x: number; y: number; dir: "up" | "down" | "left" | "right" };
    // Cible dans le panneau de droite : la bulle se tient à sa gauche, à sa hauteur ou, à défaut, en bas ou en haut
    const beside = [r.top + r.height / 2 - bh / 2, H - bh - 8, 54].map((y): Cand => ({ x: edge - w - 14, y: Math.max(8, Math.min(y, H - bh - 8)), dir: "right" }));
    const cands: Cand[] = r.left >= edge - 1 ? beside : ([
      { x: clampX(cx - 40), y: box0.bottom + 12, dir: "up" },
      { x: clampX(cx - 40), y: box0.top - 12 - bh, dir: "down" },
      { x: r.right + 14, y: r.top + r.height / 2 - bh / 2, dir: "left" },
    ] as Cand[]).filter((c) => c.dir !== "left" || c.x + w <= edge - 8);
    // Couché, la grille est basse : si rien ne convient près de la cible, un coin du côté de la grille
    if (edge < W) for (const x of [12, edge - w - 12]) for (const y of [H - bh - 8, 54]) cands.push({ x, y, dir: y > r.bottom ? "up" : "down" });
    const active = edge < W ? rectOf(document.querySelector<HTMLElement>(".cell.selected")) : null;
    // À score égal, le premier candidat l'emporte
    if (o.above) cands.sort((a, b) => Number(b.dir === "down") - Number(a.dir === "down"));
    const score = (c: (typeof cands)[number]) => {
      const box = new DOMRect(c.x, c.y, w, bh);
      let s = avoid.reduce((n, a) => n + overlap(box, a), 0) * 4 + overlap(box, r) * 8 + (active ? overlap(box, active) * 100 : 0);
      if (c.y < 8) s += (8 - c.y) * w;
      if (c.y + bh > bottomLimit) s += (c.y + bh - bottomLimit) * w;
      if (c.x + w > W - 8) s += (c.x + w - W + 8) * bh;
      return s;
    };
    const best = cands.reduce((a, b) => (score(b) < score(a) ? b : a));
    const top = Math.max(8, Math.min(best.y, H - bh - 8));
    el.style.left = `${best.x}px`;
    el.style.top = `${top}px`;
    arrow.className = `tp-arr ${best.dir}`;
    if (best.dir === "left" || best.dir === "right") {
      arrow.style.left = "";
      arrow.style.top = `${Math.max(10, Math.min(bh - 20, r.top + r.height / 2 - top - 6))}px`;
    } else {
      arrow.style.top = "";
      arrow.style.left = `${Math.max(12, Math.min(w - 24, cx - best.x - 6))}px`;
    }
    raf = window.setTimeout(place, 200);
  };
  place();
  if (!reducedMotion()) el.classList.add("in");

  const lifeTimer = o.lifeMs ? window.setTimeout(() => close(), o.lifeMs) : 0;
  const close = () => {
    if (!alive) return;
    alive = false;
    window.clearTimeout(raf);
    window.clearTimeout(lifeTimer);
    el.remove();
    ring.remove();
    if (current === handle) current = null;
  };
  ok?.addEventListener("click", () => {
    close();
    o.onOk?.();
  });
  const handle = { close, el };
  current = handle;
  return handle;
}

/** #459 Montre une infobulle une seule fois. Si une autre est déjà là, elle attendra la prochaine occasion. */
export function tipOnce(id: keyof typeof EXTRA_TIPS, target: () => Target, avoid?: () => Target[], lifeMs?: number) {
  const tip = EXTRA_TIPS[id];
  markMet(tip.help);
  const s = loadOnboarding();
  if (s.hintsOff || s.tips.includes(tip.id) || current) return;
  markTip(tip.id);
  showBubble({ tip, target, avoid, lifeMs });
}

/**
 * Bulles des vraies parties : chacune une seule fois, la première fois que sa mécanique arrive
 * (premier conflit, premier palier de combo, premier debug gagné, premier niveau 2 ou 3).
 */
export function gameTips(game: () => Game | null) {
  const show = (id: keyof typeof GAME_TIPS, target: () => Target) => {
    const s = loadOnboarding();
    const tip = GAME_TIPS[id];
    markMet(tip.help); // l'entrée de git help devient « nouvelle » tant qu'elle n'est pas lue
    if (s.hintsOff || s.tips.includes(tip.id)) return;
    markTip(tip.id);
    const g = game();
    showBubble({ tip, target, avoid: () => [g?.anchor("word") ?? null, g?.anchor("keyboard") ?? null] });
  };
  return (e: GameEvent) => {
    const g = game();
    if (!g) return;
    const away = () => [g.anchor("word"), g.anchor("keyboard")];
    // Première notion débloquée en vraie partie (les 5 de git init ne comptent pas)
    if (e.type === "solved" && !e.revealed && gradeState().unlocked <= FIRST_UNLOCKS) tipOnce("notion", () => g.anchor("cluebar"), away, 8000);
    if (e.type === "lint") window.setTimeout(() => game() === g && tipOnce("linter", () => g.anchor("tool"), away), reducedMotion() ? 0 : 1800);
    if (e.type === "start" && e.level === 2) show("niveau2", () => g.anchor("cluebar"));
    if (e.type === "start" && e.level === 3) show("niveau3", () => g.anchor("cluebar"));
    if (e.type === "conflict") show("conflit", () => g.anchor("cluebar"));
    if (e.type === "tier") show("combo", () => g.anchor("gauge"));
    if (e.type === "token") show("token", () => g.anchor("tokens"));
  };
}
