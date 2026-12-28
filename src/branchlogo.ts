// Logo d'une branche (24×24). #720 : celui d'une branche à deux couleurs est rempli du dégradé.
import { colorAt } from "./branchcolor";
import { BRANCH_LOGOS } from "./branchlogos";
import { THEMES } from "./config";
import { h } from "./dom";

let serial = 0;

/** `flat` : une seule couleur, celle du texte (les puces de notion). */
export function branchLogo(theme: string, cls = "", flat = false) {
  const t = flat ? undefined : THEMES.find((x) => x.id === theme);
  const d = BRANCH_LOGOS[theme] ?? "";
  let svg = `<path d="${d}"/>`;
  if (t?.color2) {
    const id = `branch-grad-${++serial}`;
    const stops = [0, 0.5, 1].map((p) => `<stop offset="${p}" style="stop-color: ${colorAt(t, p)}"/>`).join("");
    svg = `<linearGradient id="${id}" x1="0" y1="0" x2="1" y2="1">${stops}</linearGradient><path fill="url(#${id})" d="${d}"/>`;
  }
  return h("span", { class: cls ? `np-logo ${cls}` : "np-logo", "aria-hidden": "true", html: `<svg viewBox="0 0 24 24">${svg}</svg>` });
}
