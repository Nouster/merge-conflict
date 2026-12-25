// #493 Les univers du Setup : le décor sur toute la page, les effets en jeu, le démarrage d'un univers complet.
import { h } from "./dom";
import { reducedMotion } from "./fx";
import { sound } from "./audio";
import { SLOTS, SYMBOLS, active, itemOf, uniOf, whole, wonById, type Uni, type WonUni } from "./setupkit";
import { wonBack, wonRow } from "./wondeco";

export type { Uni };
const root = document.documentElement;

/** Pose l'univers sur la page ; depuis un élément, il s'ouvre en cercle autour de lui. */
export function applyUni(from?: Element | null, paint?: () => void) {
  const id = active("decor");
  if (root.dataset.uni === id) return void paint?.();
  const go = () => { root.dataset.uni = id; document.querySelectorAll<HTMLElement>(".ud-won").forEach(paintWon); paint?.(); };
  const start = (document as any).startViewTransition?.bind(document);
  if (!from || !start || reducedMotion() || !root.dataset.uni) return go();
  const b = from.getBoundingClientRect(), x = b.left + b.width / 2, y = b.top + b.height / 2, r = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
  start(go).ready.then(() => root.animate({ clipPath: [`circle(0 at ${x}px ${y}px)`, `circle(${r}px at ${x}px ${y}px)`] }, { duration: 520, easing: "cubic-bezier(.4,0,.2,1)", pseudoElement: "::view-transition-new(root)" })).catch(() => 0);
}

const hx = (n: number) => ((n * 73 + 41) % 256).toString(16).toUpperCase().padStart(2, "0");
const glyph = (n: number) => SYMBOLS[(n * 17 + 5) % SYMBOLS.length];
/** Rang dispersé de `i` : le pas est premier avec `total`, donc jamais deux fois la même place. */
const spread = (i: number, total: number) => (i * ([7, 5, 11, 13].find((p) => total % p) ?? 1)) % total;
/** Kernel : une colonne de la pluie. Les colonnes s'allument dans un ordre dispersé, à des vitesses différentes. */
const column = (i: number, total: number) => {
  const x = ((spread(i, total) + 0.5) / total) * 100;
  return h("i", { style: `--i: ${i}; --x: ${x}%; --d: ${5 + ((i * 13) % 6)}s; --o: ${-((i * 17) % 11)}s` }, Array.from({ length: 18 }, (_, k) => glyph(i * 5 + k * 3)).join("\n"));
};
/** #551 Le décor d'un univers gagné, dessiné seulement quand il est là : son fond, et un élément allumé par mot trouvé. */
function paintWon(el: HTMLElement) {
  const u = wonById(active("decor")), { solved, total } = el.dataset;
  const key = u ? `${u.id}-${total}` : "";
  if (el.dataset.key !== key) {
    el.dataset.key = key;
    el.innerHTML = u ? wonBack(u.id) + wonRow(u.id, Number(total)) : "";
  }
  el.querySelectorAll(".uw-i").forEach((g, i) => g.classList.toggle("on", i < Number(solved)));
}
/** Le décor de la grille : une barre en haut, un voyant par mot en bas. Le CSS montre celui de l'univers actif. */
export function deco() {
  const steps = h("div", { class: "ud-steps" });
  // Kernel : une colonne de code par mot, elle s'allume quand le mot est trouvé
  const rain = h("div", { class: "ud-rain" });
  const won = h("div", { class: "ud-won" });
  const el = h("div", { class: "ud", "aria-hidden": "true" },
    won,
    rain,
    h("div", { class: "ud-hex" }, Array.from({ length: 1400 }, (_, i) => hx(i * i + 7 * i)).join(" ")),
    h("div", { class: "ud-bar" }, h("b", {}), h("i", {}, "_"), h("i", {}, "□"), h("i", {}, "×")),
    h("div", { class: "ud-net", html: `<svg viewBox="0 0 1200 40" preserveAspectRatio="none"><path d="M0 30 ${Array.from({ length: 60 }, (_, i) => `L${i * 20 + 20} ${[30, 27, 31, 12, 29, 26, 30, 21, 31, 28, 6, 30][i % 12]}`).join(" ")}"/></svg>` }),
    steps);
  return {
    el,
    update(solved: number, total: number) {
      Object.assign(won.dataset, { solved, total });
      paintWon(won);
      if (steps.childElementCount !== total) steps.replaceChildren(...Array.from({ length: total }, (_, i) => h("i", { "data-hx": hx(i * 5 + 3) })));
      [...steps.children].forEach((s, i) => s.classList.toggle("on", i < solved));
      if (rain.childElementCount !== total) rain.replaceChildren(...Array.from({ length: total }, (_, i) => column(i, total)));
      [...rain.children].forEach((s, i) => s.classList.toggle("on", i < solved));
    },
  };
}
/** Ce que montrent les cases vides : un octet (Zero-day) ou un signe qui scintille à son rythme (Kernel). */
export const seedCells = (box: HTMLElement) =>
  box.querySelectorAll<HTMLElement>(".cell").forEach((c, i) => {
    c.dataset.hx = hx(i * 11 + 5);
    c.dataset.gx = glyph(i * 11 + 5);
    c.style.setProperty("--g", `${-((i * 7) % 12)}s`);
  });

/** Zero-day et Kernel : la lettre se déchiffre avant de se poser (180 ms, la vraie valeur est déjà enregistrée). */
export function decrypt(el: HTMLElement | null, ch: string) {
  const w = active("theme");
  if (!el || (w !== "zero" && w !== "kernel") || reducedMotion()) return;
  const pool = w === "kernel" ? SYMBOLS : "#%&$@/\\<>*+=?";
  let n = 0;
  const run = window.setInterval(() => {
    if (++n > 5 || el.textContent === "") { window.clearInterval(run); if (el.textContent) el.textContent = ch; return; }
    el.textContent = pool[(ch.charCodeAt(0) + n * 5) % pool.length];
  }, 34);
}

/** Les univers gagnés gardent les mots de Git. */
const BADGE: Partial<Record<Uni, [string, string, string]>> & { git: [string, string, string] } = { git: ["build", "passing", "failing"], prod: ["pod", "running", "crashed"], os98: ["mot.exe", "terminé", "erreur"], zero: ["accès", "autorisé", "refusé"], kernel: ["noyau", "stable", "panic"] };
export const badge = (ok: boolean) => { const b = BADGE[whole() ?? "git"] ?? BADGE.git; return [b[0], b[ok ? 1 : 2]]; };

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

const wonBoot = (id: WonUni, cmd: string) => [cmd, ...SLOTS.map((s) => `${itemOf(s.id, id).name.padEnd(17)} OK`)];
const BOOT: Record<Uni, string[]> = { silicium: wonBoot("silicium", "$ bios --boot"), reseau: wonBoot("reseau", "$ ping 0.0.0.0/0"), ia: wonBoot("ia", "$ python train.py"), quantique: wonBoot("quantique", "$ qubits --cooldown"), git: [], prod: ["$ kubectl get pods", "décor    Running", "grille   Running", "clavier  Running", "combo    Running", "curseur  Running", "push     Running", "merge    Running", "cascade  Running"], os98: ["Démarrage de Bureau 98"], zero: ["décor ...... OK", "grille ..... OK", "clavier .... OK", "combo ...... OK", "curseur .... OK", "push ....... OK", "merge ...... OK", "cascade .... OK", "ACCÈS ROOT"], kernel: ["[ OK ] noyau chargé", "[ OK ] 8 modules sur 8", "[ OK ] init démarré"] };
/** La huitième puce vient d'être branchée : l'univers démarre (1,6 s, un toucher le ferme). */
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
