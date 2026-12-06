// Accueil : les branches et leurs niveaux dessinés comme un git graph.
// Le dessin (lignes, courbes) est décoratif ; la liste et ses liens portent tout le sens.
import { GRIDS, LEVELS, THEMES } from "./config";
import { h } from "./dom";
import { fichesOf } from "./fiche";
import { unlockedNotions } from "./notions";
import type { Progress } from "./storage";

const hashOf = (s: string) => {
  let x = 2166136261;
  for (const ch of s + "mc") x = Math.imul(x ^ ch.charCodeAt(0), 16777619) >>> 0;
  return x.toString(16).padStart(8, "0").slice(0, 7);
};
const starText = (n: number) => "★".repeat(n) + "☆".repeat(3 - n);

/** Lignes du graph, de haut en bas. Exporté pour les tests unitaires de mise en page. */
export interface Row {
  kind: "init" | "branch" | "level" | "merge";
  theme?: string;
  level?: number;
  lane: number;
}

/** Le prochain niveau à jouer : le premier niveau pas encore terminé, dans l'ordre des branches. */
export function nextLevel(progress: Progress): { theme: string; level: number } | null {
  for (const t of THEMES.filter((x) => x.available))
    for (const l of LEVELS) {
      const g = GRIDS.find((x) => x.theme === t.id && x.level === l.level);
      if (g && !progress[g.id]) return { theme: t.id, level: l.level };
    }
  return null;
}

export function gitGraph(
  progress: Progress,
  opts: { head?: string | null; onLevel?: (theme: string, level: number, el: HTMLElement, e: MouseEvent) => void } = {},
): HTMLElement {
  const { head, onLevel } = opts;
  const rows: HTMLElement[] = [];
  const lines: HTMLElement[] = [];
  const next = nextLevel(progress);
  const fresh = Object.keys(progress).length === 0;
  const c = (k: number) => `calc(var(--row) * ${k} + var(--row) / 2)`;
  const x = (lane: number) => `calc(var(--main) + var(--lane) * ${lane})`;
  const seg = (style: string) => lines.push(h("span", { class: "gg-seg", style }));
  const node = (lane: number, cls: string, color: string) => h("span", { class: `gg-node gg-n-${cls}`, style: `left: ${x(lane)}; --c: ${color}` });

  rows.push(h("li", { class: "gg-row gg-init" }, node(0, "init", "#8b949e"), h("span", { class: "gg-txt" }, h("span", { class: "gg-hash" }, hashOf("init")), h("span", { class: "gg-msg muted" }, "Initial commit · Merge Conflict"))));

  THEMES.forEach((t, i) => {
    const lane = 1 + (i % 2);
    const color = t.color;
    const grids = LEVELS.map((l) => GRIDS.find((g) => g.theme === t.id && g.level === l.level)).filter((g) => g !== undefined);
    const forkRow = rows.length;
    // courbe : main → voie de la branche
    seg(`left: var(--main); top: ${c(forkRow - 1)}; width: calc(var(--lane) * ${lane}); height: var(--row); border-top: 2px solid ${color}; border-right: 2px solid ${color}; border-top-right-radius: 10px`);
    const total = t.available ? fichesOf(t.id).length : 0;
    const unlocked = t.available ? unlockedNotions(t.id).length : 0;
    rows.push(
      h(
        "li",
        { class: `gg-row gg-branch${t.available ? "" : " locked"}`, style: `--c: ${color}` },
        node(lane, "branch", color),
        h(
          "span",
          { class: "gg-txt" },
          h("span", { class: "gg-msg muted" }, t.name),
          h("span", { class: "gg-pill gg-ref" }, t.branch),
          t.available ? h("span", { class: "gg-pill" }, `${unlocked}/${total} notions`) : h("span", { class: "gg-pill" }, "🔒 bientôt"),
        ),
      ),
    );
    let prev = forkRow;
    let done = 0;
    for (const g of t.available ? grids : []) {
      const p = progress[g.id];
      const k = rows.length;
      seg(`left: calc(${x(lane)} - 1px); top: ${c(prev)}; height: calc(var(--row) * ${k - prev}); border-left: 2px ${p ? "solid" : "dashed"} ${p ? color : color + "88"}`);
      const isNext = next?.theme === t.id && next.level === g.level;
      if (p) done++;
      const a = h(
        "a",
        { class: `level gg-row${p ? " done" : ""}${isNext ? " next" : ""}`, href: `#/${t.id}/${g.level}`, "data-theme": t.id, "data-level": String(g.level), style: `--c: ${color}` },
        node(lane, p ? "done" : "todo", color),
        h(
          "span",
          { class: "gg-txt" },
          h("span", { class: "gg-hash" }, p ? hashOf(g.id) : "·······"),
          head === g.id ? h("span", { class: "gg-pill gg-head", title: "Dernier niveau joué" }, "HEAD") : null,
          h("span", { class: "gg-msg" }, h("span", { class: "gg-prefix" }, `feat(${t.id}): `), `niveau ${g.level} · ${g.title}`),
          p ? h("span", { class: "stars", "aria-label": `${p.stars} étoile${p.stars > 1 ? "s" : ""} sur 3` }, starText(p.stars)) : null,
          isNext ? null : h("span", { class: "gg-rec" }, p ? `record ${p.best}` : "à jouer"),
          isNext ? h("span", { class: "gg-go" }, fresh ? "Commencer ici" : "À jouer") : null,
        ),
      );
      if (onLevel) a.addEventListener("click", (e) => onLevel(t.id, g.level, a, e));
      rows.push(h("li", { class: "gg-li" }, a));
      prev = k;
    }
    if (t.available && grids.length && done === grids.length) {
      // courbe : voie de la branche → main
      seg(`left: var(--main); top: ${c(prev)}; width: calc(var(--lane) * ${lane}); height: var(--row); border-bottom: 2px solid ${color}; border-right: 2px solid ${color}; border-bottom-right-radius: 10px`);
      rows.push(
        h(
          "li",
          { class: "gg-row gg-merge", style: `--c: ${color}` },
          node(0, "merge", color),
          h(
            "span",
            { class: "gg-txt" },
            h("span", { class: "gg-hash" }, hashOf("merge" + t.id)),
            h("span", { class: "gg-pill gg-merged" }, "✓ merged"),
            h("span", { class: "gg-msg" }, "Merge ", h("span", { class: "gg-prefix" }, "branch '"), t.branch, h("span", { class: "gg-prefix" }, "' into main")),
          ),
        ),
      );
    }
  });
  // le tronc main, du premier au dernier commit
  lines.unshift(h("span", { class: "gg-seg", style: `left: calc(var(--main) - 1px); top: ${c(0)}; height: calc(var(--row) * ${rows.length - 1}); border-left: 2px solid #6e7681` }));

  return h(
    "div",
    { class: "gitgraph" },
    h("div", { class: "gg-lines", "aria-hidden": "true" }, ...lines),
    h("ol", { class: "gg-list", "aria-label": "Branches et niveaux" }, ...rows),
  );
}
