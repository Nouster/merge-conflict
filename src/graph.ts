// Accueil : les branches et leurs niveaux dessinés comme un git graph.
// Le dessin (lignes, courbes) est décoratif ; la liste et ses liens portent tout le sens.
import { GRIDS, LEVELS, THEMES } from "./config";
import { h } from "./dom";
import { fichesOf } from "./fiche";
import { unlockedNotions } from "./notions";
import type { Progress } from "./storage";
import { reducedMotion } from "./fx";
import { checkRow } from "./checks";
import type { GraphIncident } from "./hotfix";

const HF_RED = "#f85149";
const HF_GREY = "#6e7681";

const DRAWN_KEY = "merge-conflict:graph-drawn";

/** #147 : le graph se dessine à la première ouverture de l'accueil de la visite (session), jamais avec « réduire les animations ». */
export function takeGraphDraw(): boolean {
  if (reducedMotion()) return false;
  try {
    if (sessionStorage.getItem(DRAWN_KEY)) return false;
    sessionStorage.setItem(DRAWN_KEY, "1");
  } catch {
    /* navigation privée : on dessine, sans s'en souvenir */
  }
  return true;
}

const hashOf = (s: string) => {
  let x = 2166136261;
  for (const ch of s + "mc") x = Math.imul(x ^ ch.charCodeAt(0), 16777619) >>> 0;
  return x.toString(16).padStart(8, "0").slice(0, 7);
};
/** Ouverture animée (#147) : environ 1,2 s pour poser toutes les lignes, 1,5 s avec les dernières animations. */
export const DRAW_MS = 1200;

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
  opts: {
    head?: string | null;
    onLevel?: (theme: string, level: number, el: HTMLElement, e: MouseEvent) => void;
    /** #147 : le graph se dessine (main, puis chaque branche, commit après commit). */
    draw?: boolean;
    /**
     * #148 : niveaux dont le résultat a changé depuis le dernier accueil (`just`), animés sur le graph,
     * et la progression montrée ce jour-là (`before`) pour savoir si une branche vient d'être terminée.
     */
    progressSince?: { just: string[]; before: Progress };
    /** #173 Incidents hotfix : une branche rouge part du commit du niveau d'origine. */
    incidents?: GraphIncident[];
    onIncident?: (n: number, el: HTMLElement, e: MouseEvent) => void;
    /** #174 Tutoriel git init terminé : le commit initial le dit. */
    initDone?: boolean;
  } = {},
): HTMLElement {
  const { head, onLevel, draw } = opts;
  const just = opts.progressSince?.just ?? [];
  const before = just.length ? opts.progressSince!.before : null;
  const merged: string[] = []; // branches que ces niveaux viennent de terminer
  const rows: HTMLElement[] = [];
  const lines: HTMLElement[] = [];
  const next = nextLevel(progress);
  const fresh = Object.keys(progress).length === 0;
  const c = (k: number) => `calc(var(--row) * ${k} + var(--row) / 2)`;
  const x = (lane: number) => `calc(var(--main) + var(--lane) * ${lane})`;
  const gridsOf = (theme: string) => LEVELS.map((l) => GRIDS.find((g) => g.theme === theme && g.level === l.level)).filter((g) => g !== undefined);
  const rowCount =
    1 +
    THEMES.reduce((n, t) => {
      const gs = t.available ? gridsOf(t.id) : [];
      return n + 1 + gs.length + (gs.length && gs.every((g) => progress[g.id]) ? 1 : 0);
    }, 0) +
    (opts.incidents?.length ?? 0);
  const DRAW_STEP = DRAW_MS / rowCount;
  // Ouverture animée (#147) : chaque ligne et chaque trait part à son tour (--dl), le dessin dure DRAW_MS en tout.
  const at = (k: number) => `--dl: ${Math.round(k * DRAW_STEP)}ms; `;
  const seg = (style: string, k = 0, kind = "") =>
    lines.push(h("span", { class: `gg-seg${kind ? ` ${kind}` : ""}`, style: at(k) + style }));
  const row = (el: HTMLElement) => {
    el.style.setProperty("--dl", `${Math.round(rows.length * DRAW_STEP)}ms`);
    rows.push(el);
  };
  const node = (lane: number, cls: string, color: string) => h("span", { class: `gg-node gg-n-${cls}`, style: `left: ${x(lane)}; --c: ${color}` });

  row(h("li", { class: "gg-row gg-init" }, node(0, "init", "#8b949e"), h("span", { class: "gg-txt" }, h("span", { class: "gg-hash" }, hashOf("init")), h("span", { class: "gg-msg muted" }, opts.initDone ? "Initial commit · git init ✓" : "Initial commit · Merge Conflict"))));

  THEMES.forEach((t, i) => {
    const lane = 1 + (i % 2);
    const color = t.color;
    const grids = gridsOf(t.id);
    const forkRow = rows.length;
    // courbe : main → voie de la branche
    seg(`left: var(--main); top: ${c(forkRow - 1)}; width: calc(var(--lane) * ${lane}); height: var(--row); border-top: 2px solid ${color}; border-right: 2px solid ${color}; border-top-right-radius: 10px`, forkRow - 0.5, "gg-fork");
    const total = t.available ? fichesOf(t.id).length : 0;
    const unlocked = t.available ? unlockedNotions(t.id).length : 0;
    row(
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
      const isJust = Boolean(p) && just.includes(g.id);
      seg(`left: calc(${x(lane)} - 1px); top: ${c(prev)}; height: calc(var(--row) * ${k - prev}); border-left: 2px ${p ? "solid" : "dashed"} ${p ? color : color + "88"}`, k - 0.5, p ? (isJust ? "gg-jseg" : "") : "gg-dash");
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
          p ? checkRow(p.stars) : null,
          isNext ? null : h("span", { class: "gg-rec" }, p ? `record ${p.best}` : "à jouer"),
          isNext ? h("span", { class: "gg-go" }, fresh ? "Commencer ici" : "À jouer") : null,
        ),
      );
      if (onLevel) a.addEventListener("click", (e) => onLevel(t.id, g.level, a, e));
      row(h("li", { class: isJust ? "gg-li gg-just" : "gg-li" }, a));
      prev = k;
      for (const inc of opts.incidents ?? []) if (inc.theme === t.id && inc.level === g.level) hotfixRow(inc, lane, k);
    }
    if (t.available && grids.length && done === grids.length) {
      // Des branches hotfix sous le dernier niveau : la branche descend jusqu'à elles avant de rejoindre main
      if (rows.length - 1 > prev) {
        seg(`left: calc(${x(lane)} - 1px); top: ${c(prev)}; height: calc(var(--row) * ${rows.length - 1 - prev}); border-left: 2px solid ${color}`, rows.length - 1);
        prev = rows.length - 1;
      }
      // #148 Branche terminée depuis le dernier accueil : un de ses niveaux n'avait encore jamais été fini
      const justMerged = Boolean(before) && grids.some((g) => !before![g.id]);
      if (justMerged) merged.push(t.branch);
      // courbe : voie de la branche → main
      seg(`left: var(--main); top: ${c(prev)}; width: calc(var(--lane) * ${lane}); height: var(--row); border-bottom: 2px solid ${color}; border-right: 2px solid ${color}; border-bottom-right-radius: 10px`, rows.length - 0.5, justMerged ? "gg-jmerge" : "");
      row(
        h(
          "li",
          { class: `gg-row gg-merge${justMerged ? " gg-just-merge" : ""}`, style: `--c: ${color}` },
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
  /** #173 Branche hotfix/incident-<n>, sur une voie à droite de sa branche, partie du commit du niveau (ligne `from`). */
  function hotfixRow(inc: GraphIncident, lane: number, from: number) {
    const k = rows.length;
    const hl = lane + 1;
    const col = inc.status === "missed" ? HF_GREY : HF_RED;
    const fresh = inc.fresh ? " gg-hf-fresh" : "";
    seg(`left: ${x(lane)}; top: ${c(from)}; width: var(--lane); height: calc(var(--row) * ${k - from}); border-top: 2px solid ${col}; border-right: 2px solid ${col}; border-top-right-radius: 10px`, k - 0.5, "gg-hf-fork");
    if (inc.status === "won")
      // mergée : elle revient dans la voie de sa branche
      seg(`left: ${x(lane)}; top: ${c(k)}; width: var(--lane); height: calc(var(--row) / 2); border-bottom: 2px solid ${col}; border-right: 2px solid ${col}; border-bottom-right-radius: 10px`, k, `gg-hf-merge${fresh}`);
    const name = `hotfix/incident-${inc.n}`;
    const nodeCls = inc.status === "pending" ? "hf-pend" : inc.status === "lost" ? "hf-lost" : inc.status === "missed" ? "hf-missed" : "hf-won";
    const nd = node(hl, nodeCls, col);
    if (inc.status === "lost") nd.append(h("span", { class: "gg-hf-x", "aria-hidden": "true" }, "×"));
    let txt: HTMLElement;
    if (inc.status === "pending")
      txt = h("span", { class: "gg-txt" }, h("span", { class: "gg-pill gg-hf-chip" }, name), h("span", { class: "gg-rec" }, `niveau ${inc.level} · ${inc.clock}`));
    else if (inc.status === "won")
      txt = h(
        "span",
        { class: "gg-txt" },
        h("span", { class: "gg-hash" }, hashOf(name)),
        h("span", { class: "gg-msg" }, h("span", { class: "gg-prefix" }, "fix(prod): "), h("span", { class: "wide-only" }, "incident "), `#${inc.n}`),
        h("span", { class: `gg-pill gg-hf-tag${fresh}` }, `${inc.tag} · SLA ${inc.sla}`),
      );
    else if (inc.status === "lost")
      txt = h("span", { class: `gg-txt${fresh}` }, h("s", { class: "gg-msg muted gg-hf-name" }, name), h("span", { class: "gg-pill gg-hf-chip" }, "reverted"));
    else txt = h("span", { class: "gg-txt" }, h("span", { class: "gg-msg muted gg-hf-name" }, name), h("span", { class: "gg-pill gg-hf-missed" }, "incident manqué"));
    if (inc.status === "pending" && inc.playable) {
      const b = h("button", { class: "gg-row gg-hotfix", type: "button", "data-incident": String(inc.n), "aria-label": `Incident #${inc.n} : la prod est tombée ! Niveau ${inc.level}, ${inc.clock} chrono` }, nd, txt);
      if (opts.onIncident) b.addEventListener("click", (e) => opts.onIncident!(inc.n, b, e));
      row(h("li", { class: "gg-li gg-hf" }, b));
    } else row(h("li", { class: `gg-row gg-hf gg-hf-${inc.status}`, "data-incident": String(inc.n) }, nd, txt));
  }

  // le tronc main, du premier au dernier commit
  lines.unshift(h("span", { class: "gg-seg gg-trunk", style: `--dur: ${Math.round(rows.length * DRAW_STEP)}ms; left: calc(var(--main) - 1px); top: ${c(0)}; height: calc(var(--row) * ${rows.length - 1}); border-left: 2px solid #6e7681` }));

  const graph = h(
    "div",
    { class: `gitgraph${draw ? " gg-draw" : ""}${just.length ? " gg-progress" : ""}` },
    h("div", { class: "gg-lines", "aria-hidden": "true" }, ...lines),
    h("ol", { class: "gg-list", "aria-label": "Branches et niveaux" }, ...rows),
    // #148 Message quand une branche vient d'être mergée dans main
    ...merged.map((b) => h("p", { class: "gg-toast", role: "status" }, `⇄ ${b} mergée dans main · ${LEVELS.length}/${LEVELS.length} niveaux`)),
  );
  // Après le dessin d'ouverture (#147), s'il a lieu
  const pd = draw ? DRAW_MS + 300 : 0;
  if (just.length) graph.style.setProperty("--pd", `${pd}ms`);
  // Le message s'efface tout seul (sans animation, il reste le temps de le lire)
  graph.querySelectorAll(".gg-toast").forEach((t) => window.setTimeout(() => t.remove(), reducedMotion() ? 4000 : pd + 2900 + 3600));
  return graph;
}
