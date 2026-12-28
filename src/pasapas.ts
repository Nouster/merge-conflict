// #214 Pas à pas dans « En pratique » : bouton replié « ▶ voir pas à pas », puis un graphe git en 3 étapes
// (◀ / ▶, légende annoncée, bascule entre deux modes comme revert ⇄ reset --hard). Jamais de lecture automatique.
import { chevron } from "./chevron";
import { h } from "./dom";
import { sound } from "./audio";
import { layout, nextStep, prevStep, stepView, type PasAPas } from "./pasapascore";

const NS = "http://www.w3.org/2000/svg";
const COL = 72, LANE = 64, R = 13;
const svg = (tag: string, attrs: Record<string, string | number>, ...kids: (Node | string)[]) => {
  const el = document.createElementNS(NS, tag);
  for (const [k, v] of Object.entries(attrs)) el.setAttribute(k, String(v));
  for (const k of kids) el.append(k);
  return el;
};

let uid = 0;

/** Le bloc complet (bouton replié + pas à pas), à placer sous la section « En pratique ». */
export function pasAPasEl(p: PasAPas): HTMLElement {
  const id = `pap-${++uid}`;
  const { nodes, edges, voies } = layout(p);
  const pos = (nid: string) => {
    const n = nodes.find((x) => x.id === nid)!;
    return { x: COL / 2 + n.col * COL, y: top + n.voie * LANE, above: voies === 2 && n.voie === 0 };
  };
  // Deux voies : les textes de la voie du haut passent au-dessus, pour laisser l'espace entre les voies aux liens
  const top = voies === 2 ? 72 : 20;
  const W = nodes.length * COL;
  const H = top + (voies - 1) * LANE + 76;

  let mode = 0, step = 0, open = false;

  // Graphe : liens, puis commits (cercle, id, message, étiquettes)
  const edgeEls = edges.map((e) => {
    // du bord d'un cercle au bord de l'autre, dans l'axe du lien
    const a = pos(e.from), b = pos(e.to);
    const d = Math.hypot(b.x - a.x, b.y - a.y) || 1;
    const ux = (b.x - a.x) / d, uy = (b.y - a.y) / d;
    return svg("line", { class: "pap-ln", x1: a.x + ux * R, y1: a.y + uy * R, x2: b.x - ux * R, y2: b.y - uy * R });
  });
  const nodeEls = new Map<string, { g: SVGElement; refs: SVGElement }>();
  for (const n of nodes) {
    const { x, y, above } = pos(n.id);
    const refs = svg("g", { class: "pap-refs" });
    const g = svg(
      "g",
      { class: `pap-nd${n.type ? " " + n.type : ""}`, "data-id": n.id },
      svg("circle", { cx: x, cy: y, r: R }),
      svg("text", { class: "pap-id", x, y: y + 4, "text-anchor": "middle" }, n.id),
      svg("text", { class: "pap-msg", x, y: above ? y - R - 7 : y + R + 15, "text-anchor": "middle" }, n.msg),
      refs,
    );
    nodeEls.set(n.id, { g, refs });
  }
  const graph = svg("svg", { class: "pap-graph", viewBox: `0 0 ${W} ${H}`, width: W, role: "img", "aria-hidden": "true" }, ...edgeEls, ...[...nodeEls.values()].map((v) => v.g));

  const caption = h("p", { class: "pap-capt", "aria-live": "polite" });
  const counter = h("span", { class: "sr-only" });
  const prevBtn = h("button", { class: "pap-btn", type: "button", "aria-label": "Étape précédente" }, "◀");
  const nextBtn = h("button", { class: "pap-btn pap-next", type: "button" });
  const dots = h("span", { class: "pap-dots", "aria-hidden": "true" });
  const seg =
    p.modes.length > 1
      ? h("div", { class: "pap-seg", role: "group", "aria-label": "Comparer" }, ...p.modes.map((m, i) => h("button", { type: "button", "aria-pressed": String(i === 0), onclick: () => setMode(i) }, m.nom ?? "")))
      : null;
  const box = h("div", { class: "pap-box", id, hidden: true }, seg, h("div", { class: "pap-scroll" }, graph), caption, h("div", { class: "pap-row" }, prevBtn, nextBtn, counter, dots));
  const fold = h("button", { class: "pap-fold", type: "button", "aria-expanded": "false", "aria-controls": id });

  const paint = () => {
    const v = stepView(p, mode, step);
    for (const [nid, { g, refs }] of nodeEls) {
      g.setAttribute("class", g.getAttribute("class")!.replace(/ (hide|ghost)\b/g, "") + (v.nodes[nid] ? " " + v.nodes[nid] : ""));
      const { x, y, above } = pos(nid);
      refs.replaceChildren(
        ...(v.refs[nid] ?? []).map((r, i) => {
          const w = r.nom.length * 6.4 + 12;
          const ry = above ? y - R - 37 - i * 17 : y + R + 24 + i * 17;
          return svg("g", { class: `pap-ref ${r.kind}` }, svg("rect", { x: x - w / 2, y: ry, width: w, height: 15, rx: 7.5 }), svg("text", { x, y: ry + 11, "text-anchor": "middle" }, r.nom));
        }),
      );
    }
    v.edges.forEach((e, i) => edgeEls[i].setAttribute("class", "pap-ln" + (e.state ? " " + e.state : "")));
    caption.textContent = v.legende;
    counter.textContent = `Étape ${step + 1} sur ${v.count}`;
    nextBtn.textContent = step < v.count - 1 ? "Suivant ▶" : "Rejouer ↺";
    nextBtn.setAttribute("aria-label", step < v.count - 1 ? "Étape suivante" : "Rejouer depuis le début");
    prevBtn.setAttribute("aria-disabled", String(step === 0));
    dots.replaceChildren(...Array.from({ length: v.count }, (_, i) => h("i", { class: i === step ? "on" : "" })));
    seg?.querySelectorAll("button").forEach((b, i) => b.setAttribute("aria-pressed", String(i === mode)));
  };
  const go = (s: number) => {
    if (s === step) return;
    step = s;
    sound.sfx("type");
    paint();
  };
  const setMode = (i: number) => {
    if (i === mode) return;
    mode = i;
    step = 0;
    sound.sfx("type");
    paint();
  };
  prevBtn.addEventListener("click", () => go(prevStep(step)));
  nextBtn.addEventListener("click", () => go(nextStep(step, stepView(p, mode, step).count)));
  const paintFold = () => {
    fold.setAttribute("aria-expanded", String(open));
    if (!fold.childNodes.length) fold.append("voir pas à pas", chevron());
    box.hidden = !open;
  };
  fold.addEventListener("click", () => {
    open = !open;
    if (open) { mode = 0; step = 0; paint(); }
    paintFold();
  });
  paint();
  paintFold();
  return h("div", { class: "pap" }, fold, box);
}
