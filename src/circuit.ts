// #463 Fond de la grille : panneau teinté à la couleur de la branche et circuit discret dans les marges.
import { colorAt } from "./branchcolor";
import { THEMES } from "./config";
import { ZONES, litZones, shapeOf, zonePath, type Shape } from "./circuitcore";
import { h } from "./dom";
import { logo } from "./dailylogos";
import { deco } from "./univers";

export function circuit(theme: string, shape: Shape = shapeOf(theme)) {
  const branch = THEMES.find((t) => t.id === theme);
  const zones = Array.from({ length: ZONES }, (_, i) => {
    const d = zonePath(shape, i);
    return h("span", { class: `cz cz${i}`, ...(branch?.color2 ? { style: `--z: ${colorAt(branch, i / (ZONES - 1))}` } : {}), html: `<svg viewBox="-110 -110 220 220"><path class="cz-line" d="${d}"/><path class="cz-flash" d="${d}"/></svg>` });
  });
  const el = h("div", { class: "circuit", "aria-hidden": "true" }, ...zones);
  const d = deco();
  queueMicrotask(() => el.after(d.el));
  let lit = 0;
  return {
    el,
    /** Allume les zones ; `flash` fait briller une seconde celles qui viennent de s'allumer. */
    update(solved: number, total: number, flash: boolean) {
      d.update(solved, total);
      const next = litZones(solved, total);
      for (; lit < next; lit++) zones[lit].classList.add("on", ...(flash ? ["flash"] : []));
    },
  };
}

/** Écusson du Daily : le logo de la techno, et un anneau qui se remplit au fil des mots. Décoratif. */
export function emblem(techno: string) {
  const el = h("div", { class: "emb", "aria-hidden": "true" }, logo(techno));
  return {
    el,
    update(solved: number, total: number, flash: boolean) {
      if (!total) return;
      el.style.setProperty("--emb-p", String(solved / total));
      el.classList.toggle("full", solved >= total);
      if (!flash) return;
      el.classList.remove("hit");
      void el.offsetWidth;
      el.classList.add("hit");
    },
  };
}
