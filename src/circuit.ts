// #463 Fond de la grille : panneau teinté à la couleur de la branche et circuit discret dans les marges.
import { colorAt } from "./branchcolor";
import { THEMES } from "./config";
import { ZONES, litZones, shapeOf, zonePath } from "./circuitcore";
import { h } from "./dom";
import { deco } from "./univers";

export function circuit(theme: string) {
  const branch = THEMES.find((t) => t.id === theme);
  const shape = shapeOf(theme);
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
