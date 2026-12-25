// #255 « Voir aussi » en mini git graph : la fiche est HEAD, ses notions voisines une branche latérale
// qui se merge dans HEAD quand elles sont toutes débloquées (une seule fois animé par fiche).
import { FICHES as fiches, notionId } from "./fiches";
import BRANCHES from "./branches.json";
import { GRIDS } from "./config";
import { defiStatus } from "./defis";
import { h } from "./dom";
import { IS_DEVELOP } from "./env";
import { reducedMotion } from "./fx";
import { isNotionUnlocked } from "./notions";
import { pairOf } from "./confusion";
import { octicon } from "./octicons";
import { lockedHint, neighbourState, parseSeen, summary, takeMerge, type NeighbourState } from "./ngraphcore";
import { sound } from "./audio";

const KEY = IS_DEVELOP ? "merge-conflict:develop:ngraph-merged:v1" : "merge-conflict:ngraph-merged:v1";
const ROW = 52;
const MID = ROW / 2;

function loadSeen(): string[] {
  try {
    return parseSeen(JSON.parse(localStorage.getItem(KEY) ?? "[]"));
  } catch {
    return [];
  }
}
function saveSeen(seen: string[]) {
  try {
    localStorage.setItem(KEY, JSON.stringify(seen));
  } catch {
    /* stockage plein ou interdit : le merge sera rejoué, rien de grave */
  }
}
export function resetNgraph() {
  try {
    localStorage.removeItem(KEY);
  } catch {
    /* rien */
  }
}

const branchOf = (theme: string) => (BRANCHES as { id: string; branch: string; color: string }[]).find((b) => b.id === theme);

/** Niveau où trouver le mot : celui de sa fiche, sinon de sa grille. */
const levelOf = (theme: string, mot: string) =>
  fiches[theme]?.[mot]?.niveau ?? GRIDS.find((g) => g.theme === theme && g.words.some((w) => w.answer === mot))?.level ?? 1;

const svg = (tag: string, attrs: Record<string, string | number>) => {
  const el = document.createElementNS("http://www.w3.org/2000/svg", tag);
  for (const [k, v] of Object.entries(attrs)) el.setAttribute(k, String(v));
  return el;
};

export interface NgraphOptions {
  theme: string;
  mot: string;
  voirAussi: readonly string[];
  /** Ouvre la fiche d'une voisine débloquée (« $ git checkout mot »). */
  checkout: (mot: string) => void;
  /** Montre un message court en bas de la fiche (role=status). */
  toast: (msg: string) => void;
  /** Ouvre « Ne pas confondre » entre la fiche et cette voisine. */
  compare: (other: string) => void;
}

/** La section « git log --graph · notions voisines », ou null sans voisine. */
export function ngraphEl(o: NgraphOptions): HTMLElement | null {
  const words = o.voirAussi.filter((v) => v !== o.mot);
  if (!words.length) return null;
  const br = branchOf(o.theme);
  const branch = br?.branch ?? `feature/${o.theme}`;
  const states: NeighbourState[] = words.map((v) => neighbourState(isNotionUnlocked(o.theme, v), defiStatus(o.theme, v) === "tested"));
  const sum = summary(states);
  const key = `${o.theme}/${notionId(o.theme, o.mot)}`;
  const m = takeMerge(loadSeen(), key, sum.full);
  if (m.animate) saveSeen(m.seen);
  const animate = m.animate && !reducedMotion();

  const k = words.length;
  const yLast = MID + ROW * k;
  const yMerge = yLast + ROW;
  const height = (k + 1 + (m.show ? 1 : 0)) * ROW;
  const lane = svg("svg", { class: "nv-lane", viewBox: `0 0 60 ${height}`, width: 60, height, "aria-hidden": "true", focusable: "false" });
  lane.append(
    svg("line", { class: "nv-main", x1: 18, y1: MID, x2: 18, y2: m.show ? yMerge : yLast, "stroke-dasharray": "3 4" }),
    svg("path", { class: "nv-side", d: `M18 ${MID + 4} C18 ${MID + 26} 40 ${MID + 20} 40 ${MID + 44} L40 ${yLast}` }),
  );
  if (m.show) lane.append(svg("path", { class: "nv-mpath", d: `M40 ${yLast} L40 ${yLast + 18} C40 ${yLast + 40} 18 ${yLast + 32} 18 ${yMerge}` }));

  const node = (cls: string, x: number, ...kids: (string | Node)[]) => h("span", { class: `nv-node ${cls}`, style: `left:${x}px`, "aria-hidden": "true" }, ...kids);
  const head = h(
    "div",
    { class: "nv-row static" },
    node("n-head", 18),
    h("span", { class: "nv-w" }, o.mot),
    h("span", { class: "nv-pill" }, "HEAD"),
    h("span", { class: "nv-s" }, "cette fiche"),
  );

  const rows = words.map((v, i) => {
    const st = states[i];
    if (st === "locked") {
      const hint = lockedHint(branch, levelOf(o.theme, v));
      return h(
        "button",
        { class: "nv-row locked", type: "button", "aria-label": `Notion verrouillée, ${hint}`, onclick: () => o.toast(`Trouve-la en jouant : ${branch} · niveau ${levelOf(o.theme, v)}`) },
        node("n-off", 40),
        h("span", { class: "nv-txt" }, h("span", { class: "nv-w" }, "???"), h("span", { class: "nv-s" }, hint)),
      );
    }
    const titre = fiches[o.theme]?.[v]?.titre ?? v;
    const has = Boolean(fiches[o.theme]?.[v]);
    const pair = pairOf(o.mot, v);
    const label = h(
      "span",
      { class: "nv-txt" },
      h("span", { class: "nv-l1" }, h("span", { class: "nv-w" }, v), st === "tested" ? h("span", { class: "nv-tst" }, "✓ testée") : null),
      h("span", { class: "nv-s" }, titre),
    );
    const nd = st === "tested" ? node("n-tst", 40, "✓") : node("n-on", 40);
    const row = has
      ? h("button", { class: `nv-row${pair ? " has-neq" : ""}`, type: "button", "data-mot": v, "aria-label": `git checkout ${v} : ${titre}`, onclick: () => o.checkout(v) }, nd, label)
      : h("div", { class: `nv-row static${pair ? " has-neq" : ""}`, "data-mot": v }, nd, label);
    if (!pair) return row;
    const neq = h(
      "button",
      { class: "nv-neq", type: "button", "aria-label": `Ne pas confondre ${v} et ${o.mot}`, onclick: () => o.compare(v) },
      h("b", {}, v),
      " ≠ ",
      h("i", {}, o.mot),
    );
    return h("div", { class: "nv-item" }, row, neq);
  });

  const merge = m.show
    ? h(
        "div",
        { class: "nv-row static nv-mrow" },
        h("span", { class: "nv-node n-mg", style: "left:18px", "aria-hidden": "true", html: octicon("git-merge") }),
        h("span", { class: "nv-w nv-mw" }, "Merge"),
        h("span", { class: "nv-s" }, `${sum.done}/${sum.total} notions voisines · branche complète`),
      )
    : null;

  const graph = h("div", { class: `nv-graph${animate ? " merging" : ""}`, style: `--ng:${br?.color ?? "var(--gold)"}` }, lane, head, ...rows, merge);
  if (animate) sound.sfx("ngmerge", 120);

  return h(
    "section",
    { class: "fiche-sec ngraph" },
    h("h3", {}, "## git log --graph · notions voisines ", h("span", { class: `nv-cnt${sum.full ? " full" : ""}` }, sum.label)),
    graph,
  );
}
