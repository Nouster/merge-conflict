/** Picto « fork » du titre Branches de l'accueil (décoratif, animé une fois via CSS). */
/** Le même logo, traits épaissis pour rester lisible en petit (onglet Branches, tuile de retour). */
export const FORK_TAB = '<svg class="tb-fork" viewBox="2 0 52 44" fill="none" stroke-linecap="round" stroke-width="4.6"><path stroke="#8b949e" d="M10 8V35"/><path stroke="#f85149" d="M10 29C10 19 20 15 30 15H44"/><g fill="var(--bg)" stroke-width="4"><circle cx="10" cy="7" r="5" stroke="#3fb950"/><circle cx="46" cy="15" r="5" stroke="#f85149"/></g><circle cx="10" cy="36" r="7" fill="#f0b429"/></svg>';

const NS = "http://www.w3.org/2000/svg";

function el(tag: string, attrs: Record<string, string>): SVGElement {
  const e = document.createElementNS(NS, tag);
  for (const [k, v] of Object.entries(attrs)) e.setAttribute(k, v);
  return e;
}

export function forkIcon(): SVGElement {
  const svg = el("svg", { class: "fk-svg", viewBox: "0 0 56 40", "aria-hidden": "true", focusable: "false" });
  svg.append(
    el("path", { class: "fk-main", d: "M10 5 V35", pathLength: "1", stroke: "#8b949e" }),
    el("path", { class: "fk-red", d: "M10 27 C10 17 20 14 30 14 H46", pathLength: "1", stroke: "#f85149" }),
    el("circle", { class: "fk-node n1", cx: "10", cy: "5", r: "3.6", stroke: "#3fb950" }),
    el("circle", { class: "fk-node n2", cx: "46", cy: "14", r: "3.6", stroke: "#f85149" }),
    el("circle", { class: "fk-head", cx: "10", cy: "35", r: "5" }),
  );
  return svg;
}
