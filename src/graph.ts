// Accueil : les branches et leurs niveaux dessinés comme un git graph.
// Le dessin (lignes, courbes) est décoratif ; la liste et ses liens portent tout le sens.
import { LEVELS, THEMES, gridsOf } from "./config";
import { h } from "./dom";
import { fichesOf } from "./fiche";
import { unlockedNotions } from "./notions";
import type { Progress } from "./storage";
import { reducedMotion } from "./fx";
import { checkRow } from "./checks";
import type { GraphIncident } from "./hotfix";
import { GLYPH, markLabel, type DuelMark } from "./duelresultcore";
import { headLabel, posKey, type HeadPos } from "./headcore";
import { arcPath, levelEvent, levelInfo, lockText, pillText, ringLabel, summaryText, visibleGrids, isMulti, type LevelInfo } from "./levelcore";
import { canPlayLevel } from "./testmode";

const HF_RED = "#f85149";
const HF_GREY = "#6e7681";

const DRAWN_KEY = "merge-conflict:graph-drawn";

/** #147 : le graph se dessine à la première ouverture de l'accueil de la visite (session), avec « réduire les animations », simple fondu (#331). */
export function takeGraphDraw(): boolean {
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
export const DRAW_MS = 2400; // étalement des --dl des lignes et des traits (#147)
const DRAW_PAUSE_MS = 600;

/** Lignes du graph, de haut en bas. Exporté pour les tests unitaires de mise en page. */
export interface Row {
  kind: "init" | "branch" | "level" | "merge";
  theme?: string;
  level?: number;
  lane: number;
}

/** L'état de chaque niveau d'une branche (#262) : les grilles terminées, dans l'ordre des niveaux. Les niveaux sans grille sont ignorés. */
export function levelsOf(theme: string, finished: (id: string) => boolean): { level: number; grids: ReturnType<typeof gridsOf>; info: LevelInfo }[] {
  return LEVELS.map((l) => ({ level: l.level, grids: gridsOf(theme, l.level) }))
    .filter((l) => l.grids.length)
    .map((l) => ({ ...l, info: levelInfo(l.grids.map((g) => g.id), finished) }));
}

/** Le prochain niveau à jouer : la première grille pas encore terminée d'un niveau débloqué, dans l'ordre des branches. `grid` : son numéro (1, 2, …). */
export function nextLevel(progress: Progress): { theme: string; level: number; grid: number } | null {
  for (const t of THEMES.filter((x) => x.available)) {
    let prev: LevelInfo | null = null;
    for (const l of levelsOf(t.id, (id) => Boolean(progress[id]))) {
      if (canPlayLevel(prev, l.info) && l.info.next >= 0) return { theme: t.id, level: l.level, grid: l.info.next + 1 };
      prev = l.info;
    }
  }
  return null;
}

export function gitGraph(
  progress: Progress,
  opts: {
    onLevel?: (theme: string, level: number, el: HTMLElement, e: MouseEvent, grid: number) => void;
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
    /** #262 Niveaux dépliés (« theme:niveau ») et niveaux dont toutes les grilles jouées sont montrées. Par défaut : le niveau en cours. */
    open?: ReadonlySet<string>;
    showAll?: ReadonlySet<string>;
    /** #374 Branches pliées : elles ne gardent que leur en-tête, qui les plie ou les déplie. */
    folded?: ReadonlySet<string>;
    onFold?: (theme: string) => void;
    onToggle?: (key: string, what: "open" | "all") => void;
    /** #319 Où se pose HEAD (la dernière grille jouée) ; `from` : la position montrée la dernière fois, pour animer le déplacement. */
    head?: { pos: HeadPos | null; fromHistory: boolean; from?: string | null };
    /** #384 Dernier résultat de défi ouvert, par grille. */
    duelMarks?: Record<string, DuelMark>;
  } = {},
): HTMLElement {
  const { onLevel, draw } = opts;
  const just = opts.progressSince?.just ?? [];
  const before = just.length ? opts.progressSince!.before : null;
  const merged: string[] = []; // branches que ces niveaux viennent de terminer
  const rows: HTMLElement[] = [];
  const lines: HTMLElement[] = [];
  const next = nextLevel(progress);
  // #267 HEAD : ce qu'il reste à jouer ; quand tout est fini, le dernier niveau de la dernière branche
  const lastTheme = THEMES.filter((x) => x.available && levelsOf(x.id, () => false).length).at(-1);
  const lastLevel = lastTheme ? levelsOf(lastTheme.id, () => false).at(-1)!.level : 0;
  const headAt: HeadPos | null = opts.head ? opts.head.pos : next ?? (lastTheme ? { theme: lastTheme.id, level: lastLevel, grid: 1 } : null);
  const fromHistory = opts.head?.fromHistory ?? false;
  const headMoved = Boolean(opts.head?.from) && opts.head!.from !== posKey(headAt);
  const pulse = just.length > 0; // #319 une grille vient d'être terminée : la ligne « suivante » pulse 3 fois
  /** La pastille de HEAD : un seul marqueur, bouton blanc en fin de ligne (sous le titre sur téléphone). */
  const headBtn = (label: string) => h("span", { class: "gg-headbtn", "aria-hidden": "true" }, label);
  // #677 un seul emplacement pour tous les chevrons : au bord droit de la ligne
  const caret = (open: boolean) => h("span", { class: "gg-caret", "aria-hidden": "true" }, open ? "▾" : "▸");
  const duelMark = (gridId: string, lane: number) => {
    const m = opts.duelMarks?.[gridId];
    return m ? h("span", { class: `gg-duel ${m.res}`, role: "img", "aria-label": markLabel(m), style: `left: calc(${x(lane)} - 19px)` }, GLYPH[m.res]) : null;
  };
  /** Le aria-label d'une ligne HEAD remplace son contenu : la marque du défi y est redite. */
  const withMark = (label: string, gridId: string) => {
    const m = opts.duelMarks?.[gridId];
    return m ? `${label}, ${markLabel(m)}` : label;
  };
  const headTitle = () => {
    const g = headAt ? gridsOf(headAt.theme, headAt.level)[headAt.grid - 1] : undefined;
    return g ? g.title : "";
  };
  const c = (k: number) => `calc(var(--row) * ${k} + var(--row) / 2)`;
  const x = (lane: number) => `calc(var(--main) + var(--lane) * ${lane})`;
  const keyOf = (theme: string, level: number) => `${theme}:${level}`;
  const isOpen = (theme: string, level: number) => (opts.open ? opts.open.has(keyOf(theme, level)) : next?.theme === theme && next.level === level);
  const events: string[] = []; // #262 ce qui vient de changer sur un niveau (merge, unlock), pour le son
  const levelToasts: string[] = [];
  // Estimation du nombre de lignes, pour étaler le dessin d'ouverture
  const rowCount =
    1 +
    THEMES.reduce((n, t) => {
      if (!t.available) return n + 1;
      if (opts.folded?.has(t.id)) return n + 1;
      const ls = levelsOf(t.id, (id) => Boolean(progress[id]));
      return n + 2 + ls.reduce((m, l) => m + 1 + (isMulti(l.info) && isOpen(t.id, l.level) ? 3 : 0), 0);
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
  const node = (lane: number, cls: string, color: string, pulsing = false) => h("span", { class: `gg-node gg-n-${cls}${pulsing ? " gg-pulse3" : ""}`, style: `left: ${x(lane)}; --c: ${color}` });

  row(h("li", { class: "gg-row gg-init" }, node(0, "init", "#8b949e"), h("span", { class: "gg-txt" }, h("span", { class: "gg-hash" }, hashOf("init")), h("span", { class: "gg-msg muted" }, opts.initDone ? "Initial commit · git init ✓" : "Initial commit · Merge Conflict"))));

  THEMES.forEach((t, i) => {
    const lane = 1 + (i % 2);
    const color = t.color;
    const levels = t.available ? levelsOf(t.id, (id) => Boolean(progress[id])) : [];
    const forkRow = rows.length;
    const lineStart = lines.length;
    const folded = t.available && Boolean(opts.folded?.has(t.id));
    const doneLevels = levels.filter((l) => l.info.full).length;
    const complete = levels.length > 0 && doneLevels === levels.length;
    // courbe : main → voie de la branche
    seg(`left: var(--main); top: ${c(forkRow - 1)}; width: calc(var(--lane) * ${lane}); height: var(--row); border-top: 2px solid ${color}; border-right: 2px solid ${color}; border-top-right-radius: 10px`, forkRow - 0.5, "gg-fork");
    const total = t.available ? fichesOf(t.id).length : 0;
    const unlocked = t.available ? unlockedNotions(t.id).length : 0;
    const status = !t.available
      ? h("span", { class: "gg-pill" }, "🔒 bientôt")
      : !folded
        ? h("span", { class: "gg-pill" }, `${unlocked}/${total} notions`)
        : complete
          ? h("span", { class: "gg-pill mrg" }, `✓ merged ${doneLevels}/${levels.length}`)
          : h("span", { class: "gg-pill" }, `${doneLevels}/${levels.length} niveaux`);
    const label = h(
      "span",
      { class: "gg-txt" },
      h("span", { class: "gg-msg muted" }, t.name),
      h("span", { class: "gg-pill gg-ref" }, t.branch),
      status,
    );
    const head = node(lane, folded && complete ? "done" : "branch", color);
    if (t.available) {
      // #374 toute la ligne de titre plie ou déplie la branche
      const btn = h("button", { class: "gg-row gg-branch", type: "button", "aria-expanded": String(!folded), style: `--c: ${color}` }, head, label, caret(!folded));
      btn.addEventListener("click", () => opts.onFold?.(t.id));
      const li = h("li", { class: "gg-li gg-bhead" }, btn);
      li.dataset.head = t.id;
      row(li);
    } else row(h("li", { class: "gg-row gg-branch locked", style: `--c: ${color}` }, head, label));
    let prev = forkRow;
    let prevInfo: LevelInfo | null = null;
    for (const lv of folded ? [] : levels) {
      const { info } = lv;
      const key = keyOf(t.id, lv.level);
      const infoBefore = levelInfo(info.ids, (id) => Boolean(before ? before[id] : progress[id]));
      const open = isMulti(info) && isOpen(t.id, lv.level);
      const unlockedLevel = canPlayLevel(prevInfo, info);
      const ev = before ? levelEvent(infoBefore, info) : null;
      const k = rows.length;
      const own = info.done > 0;
      seg(`left: calc(${x(lane)} - 1px); top: ${c(prev)}; height: calc(var(--row) * ${k - prev}); border-left: 2px ${own ? "solid" : "dashed"} ${own ? color : color + "88"}`, k - 0.5, own ? (ev ? "gg-jseg" : "") : "gg-dash");
      const isNextLevel = next?.theme === t.id && next.level === lv.level;
      const isHeadLevel = headAt?.theme === t.id && headAt.level === lv.level;
      if (!unlockedLevel) {
        // #262 niveau verrouillé : il manque des grilles dans le précédent
        row(
          h(
            "li",
            { class: "gg-row gg-lvlock", "data-theme": t.id, "data-level": String(lv.level), "data-locked": "true", style: `--c: ${color}` },
            node(lane, "todo", color),
            h("span", { class: "gg-txt" }, h("span", { class: "gg-hash" }, "·······"), h("span", { class: "gg-msg" }, h("span", { class: "gg-prefix" }, `feat(${t.id}): `), `niveau ${lv.level}`), h("span", { class: "gg-pill lockp" }, lockText(prevInfo!))),
          ),
        );
      } else if (!isMulti(info)) {
        // un niveau à une seule grille reste une simple ligne
        const g = lv.grids[0];
        const p = progress[g.id];
        const isJust = Boolean(p) && just.includes(g.id);
        const a = h(
          "a",
          { class: `level gg-row${p ? " done" : ""}${isNextLevel ? " next" : ""}${isHeadLevel ? ` gg-headrow${headMoved ? " gg-head-moved" : ""}` : ""}`, href: `#/${t.id}/${lv.level}`, "data-theme": t.id, "data-level": String(lv.level), style: `--c: ${color}`, ...(isHeadLevel ? { "aria-label": withMark(`HEAD · ${headLabel(Boolean(p), fromHistory)} niveau ${lv.level}`, g.id) } : {}) },
          node(lane, p ? "done" : "todo", color, pulse && isNextLevel && !isHeadLevel),
          duelMark(g.id, lane),
          h(
            "span",
            { class: "gg-txt" },
            h("span", { class: "gg-hash" }, p ? hashOf(g.id) : "·······"),
            h("span", { class: "gg-msg" }, h("span", { class: "gg-prefix" }, `feat(${t.id}): `), `niveau ${g.level} · ${g.title}`),
            p ? checkRow(p.stars) : null,
            isHeadLevel ? null : h("span", { class: "gg-rec" }, p ? `record ${p.best}` : "à jouer"),
            isHeadLevel ? headBtn(`HEAD · ${headLabel(Boolean(p), fromHistory)} ▸`) : null,
          ),
        );
        if (onLevel) a.addEventListener("click", (e) => onLevel(t.id, g.level, a, e, 1));
        row(h("li", { class: isJust ? "gg-li gg-just" : "gg-li" }, a));
      } else {
        // #262 niveau à plusieurs grilles : un anneau (une arche par grille), qui se déplie en sous-branche
        const ring = document.createElementNS("http://www.w3.org/2000/svg", "svg");
        ring.setAttribute("viewBox", "0 0 24 24");
        ring.setAttribute("class", "gg-ring");
        ring.setAttribute("aria-hidden", "true");
        for (let j = 0; j < info.total; j++) {
          const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
          path.setAttribute("d", arcPath(j, info.total));
          path.setAttribute("pathLength", "1");
          path.setAttribute("class", `arc${j < info.done ? " on" : ""}${ev === "grid" && j === info.done - 1 ? " new" : ""}`);
          ring.append(path);
        }
        const centre = document.createElementNS("http://www.w3.org/2000/svg", "circle");
        centre.setAttribute("cx", "12");
        centre.setAttribute("cy", "12");
        centre.setAttribute("r", "4");
        centre.setAttribute("class", `c${info.full ? " on" : ""}`);
        ring.append(centre);
        const nd = h("span", { class: "gg-node gg-n-ring", style: `left: ${x(lane)}; --c: ${color}` }, ring);
        const headIdx = (headAt?.grid ?? 1) - 1;
        const headVisible = isHeadLevel && open && visibleGrids(info, opts.showAll?.has(keyOf(t.id, lv.level)) ?? false).includes(headIdx);
        const onLevelRow = isHeadLevel && !headVisible;
        const btn = h(
          "button",
          { class: `gg-row gg-lvl${open ? " open" : ""}${isNextLevel ? " next" : ""}${onLevelRow ? ` gg-headrow${headMoved ? " gg-head-moved" : ""}` : ""}`, type: "button", "aria-expanded": String(open), "data-theme": t.id, "data-level": String(lv.level), "aria-label": `${onLevelRow ? "HEAD · " : ""}Niveau ${lv.level} : ${ringLabel(info)}`, style: `--c: ${color}` },
          nd,
          h(
            "span",
            { class: "gg-txt" },
            own ? h("span", { class: "gg-hash" }, hashOf(`${t.id}${lv.level}`)) : h("span", { class: "gg-hash" }, "·······"),
            h("span", { class: "gg-msg" }, h("span", { class: "gg-prefix" }, `feat(${t.id}): `), `niveau ${lv.level}`),
            // badge « merged » seulement replié : déplié, le commit « Merge niveau-X » en bas dit déjà la même chose
            info.full ? (open ? null : h("span", { class: "gg-pill mrg" }, `✓ merged ${info.done}/${info.total}`)) : h("span", { class: `gg-pill${own ? " gold" : ""}` }, pillText(info)),
            onLevelRow ? headBtn(open ? "HEAD" : "HEAD · Ouvrir ▸") : null,
          ),
          caret(open),
        );
        btn.addEventListener("click", () => opts.onToggle?.(key, "open"));
        row(h("li", { class: ev === "merge" ? "gg-li gg-just gg-ev" : "gg-li" }, btn));
        if (ev === "merge") {
          events.push("merge");
          // un seul message : le merge du niveau et le déblocage du suivant
          const nl = levels[levels.indexOf(lv) + 1];
          levelToasts.push(`⇄ niveau ${lv.level} mergé · ${info.total}/${info.total}${nl ? ` · 🔓 niveau ${nl.level} débloqué` : ""}`);
        }
        if (open) {
          const all = opts.showAll?.has(key) ?? false;
          const idxs = visibleGrids(info, all);
          const shown = idxs.length ? idxs : [];
          let last = k; // dernière ligne de la sous-branche
          let lastDone = true;
          const sub = (idx: number | null, el: HTMLElement, isDone: boolean) => {
            const kk = rows.length;
            if (last === k)
              // courbe : la voie du niveau → la sous-branche
              seg(`left: ${x(lane)}; top: ${c(k)}; width: var(--lane); height: calc(var(--row) * ${kk - k}); border-top: 2px solid ${color}; border-right: 2px solid ${color}; border-top-right-radius: 10px`, kk - 0.5, "gg-fork");
            else seg(`left: calc(${x(lane + 1)} - 1px); top: ${c(last)}; height: calc(var(--row) * ${kk - last}); border-left: 2px ${isDone ? "solid" : "dashed"} ${isDone ? color : color + "88"}`, kk - 0.5, isDone ? "" : "gg-dash");
            row(el);
            last = kk;
            lastDone = isDone;
            void idx;
          };
          // la ligne de résumé : les grilles jouées sont repliées
          if (!info.full && info.done > 0 && (all || shown[0] > 0)) {
            const s = h(
              "button",
              { class: "gg-row gg-sum", type: "button", "aria-expanded": String(all), style: `--c: ${color}` },
              h("span", { class: "gg-txt" }, h("span", { class: "gg-msg muted" }, all ? "masquer les grilles jouées" : summaryText(info.done))),
              caret(all),
            );
            s.addEventListener("click", () => opts.onToggle?.(key, "all"));
            sub(null, h("li", { class: "gg-li" }, s), true);
          }
          for (const idx of shown) {
            const g = lv.grids[idx];
            const kg = idx + 1;
            const p = progress[g.id];
            const isJust = Boolean(p) && just.includes(g.id);
            const isNextGrid = isNextLevel && info.next === idx;
            const isHeadGrid = headVisible && headIdx === idx;
            const nd2 = node(lane + 1, p ? "done" : "todo", color, pulse && isNextGrid && !isHeadGrid);
            nd2.classList.add("gg-sub");
            const a = h(
              "a",
              { class: `level gg-row sgrid${p ? " done" : ""}${isNextGrid ? " next" : ""}${isHeadGrid ? ` gg-headrow${headMoved ? " gg-head-moved" : ""}` : ""}`, href: kg > 1 ? `#/${t.id}/${lv.level}/${kg}` : `#/${t.id}/${lv.level}`, "data-theme": t.id, "data-level": String(lv.level), "data-grid": String(kg), style: `--c: ${color}`, ...(isHeadGrid ? { "aria-label": withMark(`HEAD · ${headLabel(Boolean(p), fromHistory)} grille ${kg} du niveau ${lv.level}`, g.id) } : {}) },
              nd2,
              duelMark(g.id, lane + 1),
              h(
                "span",
                { class: "gg-txt" },
                h("span", { class: "gg-hash" }, p ? hashOf(g.id) : "·······"),
                h("span", { class: "gg-msg" }, `grille ${kg} · ${g.title}`),
                p ? checkRow(p.stars) : null,
                isHeadGrid ? null : h("span", { class: "gg-rec" }, p ? `record ${p.best}` : "à jouer"),
                isHeadGrid ? headBtn(`HEAD · ${headLabel(Boolean(p), fromHistory)} ▸`) : null,
              ),
            );
            if (onLevel) a.addEventListener("click", (e) => onLevel(t.id, g.level, a, e, kg));
            sub(idx, h("li", { class: isJust ? "gg-li gg-just" : "gg-li" }, a), Boolean(p));
          }
          void lastDone;
          if (info.full) {
            const kM = rows.length;
            // courbe : la sous-branche revient dans la voie du niveau
            seg(`left: ${x(lane)}; top: ${c(last)}; width: var(--lane); height: calc(var(--row) * ${kM - last}); border-bottom: 2px solid ${color}; border-right: 2px solid ${color}; border-bottom-right-radius: 10px`, kM - 0.5, ev === "merge" ? "gg-jmerge" : "");
            row(
              h(
                "li",
                { class: `gg-row gg-lvmerge${ev === "merge" ? " gg-just-merge" : ""}`, style: `--c: ${color}` },
                node(lane, "merge", color),
                h("span", { class: "gg-txt" }, h("span", { class: "gg-hash" }, hashOf(`merge${t.id}${lv.level}`)), h("span", { class: "gg-pill gg-merged" }, "✓ merged"), h("span", { class: "gg-msg" }, `Merge niveau-${lv.level} · ${info.total}/${info.total} grilles`)),
              ),
            );
          }
        }
      }
      prev = rows.length - 1 === k || !open || !info.full ? k : rows.length - 1;
      prevInfo = info;
      for (const inc of opts.incidents ?? []) if (inc.theme === t.id && inc.level === lv.level) hotfixRow(inc, lane, rows.length - 1);
    }
    if (!folded && complete && t.available) {
      // Des branches hotfix sous le dernier niveau : la branche descend jusqu'à elles avant de rejoindre main
      if (rows.length - 1 > prev) {
        seg(`left: calc(${x(lane)} - 1px); top: ${c(prev)}; height: calc(var(--row) * ${rows.length - 1 - prev}); border-left: 2px solid ${color}`, rows.length - 1);
        prev = rows.length - 1;
      }
      // #148 Branche terminée depuis le dernier accueil : un de ses niveaux n'avait encore jamais été fini
      const justMerged = Boolean(before) && levels.some((l) => l.grids.some((g) => !before![g.id]));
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
    // #374 à quelle branche appartient chaque pièce (pour les animations de pliage)
    rows.slice(forkRow).forEach((r) => (r.dataset.br = t.id));
    lines.slice(lineStart).forEach((l, n) => {
      l.dataset.br = t.id;
      if (n === 0) l.dataset.fork = "1";
    });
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
    { class: `gitgraph${draw ? " gg-motion gg-motion-played" : ""}${just.length ? " gg-progress" : ""}` },
    h("div", { class: "gg-lines", "aria-hidden": "true" }, ...lines),
    h("ol", { class: "gg-list", "aria-label": "Branches et niveaux" }, ...rows),
    // #148 Message quand une branche vient d'être mergée dans main
    ...(headMoved ? [h("p", { class: "sr-only", role: "status", "aria-live": "polite", "data-head-announce": "" }, `HEAD déplacé : ${headTitle()}`)] : []),
    ...[...merged.map((b) => `⇄ ${b} mergée dans main · ${LEVELS.length}/${LEVELS.length} niveaux`), ...levelToasts].slice(0, 1).map((m) => h("p", { class: "gg-toast", role: "status" }, m)),
  );
  if (events.length || merged.length) graph.dataset.events = [...events, ...(merged.length ? ["branch"] : [])].join(" ");
  // #470 le premier écran est déjà là : juste le temps de le voir avant que la ligne gagnée s'anime
  const pd = draw ? DRAW_PAUSE_MS : 0;
  if (just.length) graph.style.setProperty("--pd", `${pd}ms`);
  // Le message s'efface tout seul (sans animation, il reste le temps de le lire)
  graph.querySelectorAll(".gg-toast").forEach((t) => window.setTimeout(() => t.remove(), reducedMotion() ? 4000 : pd + 2900 + 3600));
  return graph;
}

let cancelSpark: (() => void) | null = null;

/** #319 Les lignes (hors mouvement) : la ligne d'une grille du graph, selon « branche:niveau:grille ». */
export function rowOf(graph: HTMLElement, key: string): HTMLElement | null {
  const [t, l, g] = key.split(":");
  const sel = `[data-theme="${t}"][data-level="${l}"]`;
  return graph.querySelector<HTMLElement>(`${sel}[data-grid="${g}"]`) ?? (g === "1" ? graph.querySelector<HTMLElement>(`a${sel}:not([data-grid]), button.gg-lvl${sel}`) : null);
}

/**
 * #319 HEAD se déplace : une étincelle dorée suit le chemin du graph (le long de la ligne, du tronc, puis jusqu'au nœud cible),
 * 0,52 s, avec une traînée qui s'efface. Rien n'est ajouté avec « réduire les animations » (la pastille se fond seulement, en CSS).
 * Un nouveau déplacement annule le précédent sans rien laisser.
 */
export function headSpark(graph: HTMLElement, fromKey: string | null | undefined): void {
  cancelSpark?.();
  cancelSpark = null;
  graph.querySelectorAll(".gg-spark").forEach((n) => n.remove());
  if (!fromKey || reducedMotion()) return;
  const to = graph.querySelector<HTMLElement>(".gg-head-moved");
  const from = rowOf(graph, fromKey);
  const trunk = graph.querySelector<HTMLElement>(".gg-init .gg-node");
  const n1 = from?.querySelector<HTMLElement>(".gg-node");
  const n2 = to?.querySelector<HTMLElement>(".gg-node");
  if (!n1 || !n2 || !trunk || from === to) return;
  const g = graph.getBoundingClientRect();
  const mid = (el: HTMLElement) => {
    const r = el.getBoundingClientRect();
    return { x: r.left + r.width / 2 - g.left, y: r.top + r.height / 2 - g.top };
  };
  const a = mid(n1), b = mid(n2), tx = mid(trunk).x;
  const pts = a.x === b.x ? [a, b] : [a, { x: tx, y: a.y }, { x: tx, y: b.y }, b];
  // chemin à coins arrondis
  let d = `M ${pts[0].x} ${pts[0].y}`;
  for (let i = 1; i < pts.length - 1; i++) {
    const p = pts[i], q = pts[i - 1], r = pts[i + 1];
    const k = (u: { x: number; y: number }) => Math.min(10, Math.hypot(u.x - p.x, u.y - p.y) / 2);
    const un = (u: { x: number; y: number }) => {
      const L = Math.hypot(u.x - p.x, u.y - p.y) || 1;
      return { x: (u.x - p.x) / L, y: (u.y - p.y) / L };
    };
    const a1 = un(q), a2 = un(r);
    d += ` L ${p.x + a1.x * k(q)} ${p.y + a1.y * k(q)} Q ${p.x} ${p.y} ${p.x + a2.x * k(r)} ${p.y + a2.y * k(r)}`;
  }
  d += ` L ${pts.at(-1)!.x} ${pts.at(-1)!.y}`;
  const NS = "http://www.w3.org/2000/svg";
  const svg = document.createElementNS(NS, "svg");
  svg.setAttribute("class", "gg-spark");
  svg.setAttribute("aria-hidden", "true");
  svg.setAttribute("width", String(g.width));
  svg.setAttribute("height", String(g.height));
  const path = document.createElementNS(NS, "path");
  path.setAttribute("d", d);
  path.setAttribute("class", "gg-spark-trail");
  const dot = document.createElementNS(NS, "circle");
  dot.setAttribute("r", "5");
  dot.setAttribute("class", "gg-spark-dot");
  svg.append(path, dot);
  graph.append(svg);
  const len = path.getTotalLength();
  path.style.strokeDasharray = `${len}`;
  path.style.strokeDashoffset = `${len}`;
  const t0 = performance.now();
  let raf = 0;
  const step = (now: number) => {
    const t = Math.min(1, (now - t0) / 520);
    const e = t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2; // ease-in-out
    const pt = path.getPointAtLength(len * e);
    dot.setAttribute("cx", String(pt.x));
    dot.setAttribute("cy", String(pt.y));
    path.style.strokeDashoffset = String(len * (1 - e));
    if (t < 1) raf = requestAnimationFrame(step);
    else {
      dot.remove();
      svg.classList.add("gg-spark-fade"); // la traînée s'efface en 0,55 s
      to!.classList.add("gg-head-arrived");
    }
  };
  raf = requestAnimationFrame(step);
  const timer = window.setTimeout(() => (cancelSpark?.(), undefined), 520 + 600);
  cancelSpark = () => {
    cancelAnimationFrame(raf);
    window.clearTimeout(timer);
    svg.remove();
    cancelSpark = null;
  };
}
