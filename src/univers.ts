// #493 Les univers du Setup : le décor sur toute la page, les effets en jeu, le démarrage d'un univers complet.
import { h } from "./dom";
import { reducedMotion } from "./fx";
import { sound } from "./audio";
import { active, uniOf, whole, type Uni } from "./setupkit";

export type { Uni };
const root = document.documentElement;

/** Pose l'univers sur la page ; depuis un élément, il s'ouvre en cercle autour de lui. */
export function applyUni(from?: Element | null, paint?: () => void) {
  const id = active("decor");
  if (root.dataset.uni === id) return void paint?.();
  const go = () => { root.dataset.uni = id; paint?.(); };
  const start = (document as any).startViewTransition?.bind(document);
  if (!from || !start || reducedMotion() || !root.dataset.uni) return go();
  const b = from.getBoundingClientRect(), x = b.left + b.width / 2, y = b.top + b.height / 2, r = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
  start(go).ready.then(() => root.animate({ clipPath: [`circle(0 at ${x}px ${y}px)`, `circle(${r}px at ${x}px ${y}px)`] }, { duration: 520, easing: "cubic-bezier(.4,0,.2,1)", pseudoElement: "::view-transition-new(root)" })).catch(() => 0);
}

const hx = (n: number) => ((n * 73 + 41) % 256).toString(16).toUpperCase().padStart(2, "0");
/** Le décor de la grille : une barre en haut, un voyant par mot en bas. Le CSS montre celui de l'univers actif. */
export function deco() {
  const steps = h("div", { class: "ud-steps" });
  const el = h("div", { class: "ud", "aria-hidden": "true" },
    h("div", { class: "ud-hex" }, Array.from({ length: 1400 }, (_, i) => hx(i * i + 7 * i)).join(" ")),
    h("div", { class: "ud-bar" }, h("b", {}), h("i", {}, "_"), h("i", {}, "□"), h("i", {}, "×")),
    h("div", { class: "ud-net", html: `<svg viewBox="0 0 1200 40" preserveAspectRatio="none"><path d="M0 30 ${Array.from({ length: 60 }, (_, i) => `L${i * 20 + 20} ${[30, 27, 31, 12, 29, 26, 30, 21, 31, 28, 6, 30][i % 12]}`).join(" ")}"/></svg>` }),
    steps);
  return {
    el,
    update(solved: number, total: number) {
      if (steps.childElementCount !== total) steps.replaceChildren(...Array.from({ length: total }, (_, i) => h("i", { "data-hx": hx(i * 5 + 3) })));
      [...steps.children].forEach((s, i) => s.classList.toggle("on", i < solved));
    },
  };
}
/** Les octets affichés dans les cases vides de Zero-day. */
export const seedCells = (box: HTMLElement) => box.querySelectorAll<HTMLElement>(".cell").forEach((c, i) => (c.dataset.hx = hx(i * 11 + 5)));

/** Zero-day : la lettre se déchiffre avant de se poser (180 ms, la vraie valeur est déjà enregistrée). */
export function decrypt(el: HTMLElement | null, ch: string) {
  if (!el || active("theme") !== "zero" || reducedMotion()) return;
  const pool = "#%&$@/\\<>*+=?";
  let n = 0;
  const run = window.setInterval(() => {
    if (++n > 5 || el.textContent === "") { window.clearInterval(run); if (el.textContent) el.textContent = ch; return; }
    el.textContent = pool[(ch.charCodeAt(0) + n * 5) % pool.length];
  }, 34);
}

const BADGE: Record<Uni, [string, string, string]> = { git: ["build", "passing", "failing"], prod: ["pod", "running", "crashed"], os98: ["mot.exe", "terminé", "erreur"], zero: ["accès", "autorisé", "refusé"] };
export const badge = (ok: boolean) => { const b = BADGE[whole() ?? "git"]; return [b[0], b[ok ? 1 : 2]]; };

/** Bonus d'un univers complet, sur un mot faux : l'alarme de la baie, les fenêtres en cascade, la grille brouillée. */
export function crash(cells: HTMLElement[]) {
  const w = whole();
  if (!w || w === "git" || reducedMotion() || !cells.length) return;
  if (w !== "os98") {
    const wrap = cells[0].closest(".grid-wrap"), cls = w === "prod" ? "uc-alarm" : "uc-noise";
    wrap?.classList.add(cls);
    return void window.setTimeout(() => wrap?.classList.remove(cls), 1100);
  }
  const b = cells[0].getBoundingClientRect(), W = Math.min(210, innerWidth - 90);
  const layer = h("div", { class: "pfx", "aria-hidden": "true" });
  document.body.append(layer);
  const x0 = Math.max(8, Math.min(b.left, innerWidth - W - 70)), y0 = Math.max(60, Math.min(b.top - 40, innerHeight - 230));
  for (let i = 0; i < 6; i++) {
    const w = h("div", { class: "ud-err", style: `left:${x0 + i * 11}px;top:${y0 + i * 13}px;width:${W}px` }, h("p", {}, "Erreur", h("i", {}, "×")), h("div", {}, h("b", {}, "×"), "Ce mot a effectué une opération non conforme."));
    layer.append(w);
    w.animate([{ opacity: 0 }, { opacity: 1, offset: 0.01 }, { opacity: 1, offset: 0.99 }, { opacity: 0 }], { duration: 900 - i * 40, delay: i * 65, fill: "both", easing: "linear" });
  }
  window.setTimeout(() => layer.remove(), 1350);
}

const BOOT: Record<Uni, string[]> = { git: [], prod: ["$ kubectl get pods", "décor    Running", "grille   Running", "clavier  Running", "curseur  Running", "push     Running"], os98: ["Démarrage de Bureau 98"], zero: ["décor ...... OK", "grille ..... OK", "clavier .... OK", "curseur .... OK", "push ....... OK", "ACCÈS ROOT"] };
/** La cinquième puce vient d'être branchée : l'univers démarre (1,6 s, un toucher le ferme). */
export function boot(u: Uni) {
  if (u === "git") return;
  sound.sfx("ok", 0, 5);
  sound.sfx("token", 700);
  const el = h("div", { class: `su-boot b-${u}`, role: "status" }, h("div", {}, ...BOOT[u].map((t, i) => h("p", { style: `--i: ${i}` }, t)), u === "os98" ? h("i", { class: "bb" }) : null, h("strong", {}, `Univers ${uniOf(u).name} complet`)));
  document.body.append(el);
  const end = () => el.remove();
  el.addEventListener("click", end);
  window.setTimeout(end, reducedMotion() ? 1800 : 2100);
}
