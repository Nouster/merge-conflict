// #491, #494 Stats : git shortlog --stats. Le total gagné, une barre par branche, puis le détail par grille ou l'historique.
// Boutons : ▸ ▾ déplie, la pastille claire lance une grille ; une ligne qui ne fait rien n'a pas de survol.
import { chevron } from "./chevron";
import { sound } from "./audio";
import { branchLogo as logo } from "./branchlogo";
import { checkRow } from "./checks";
import { ALL_GRIDS, THEMES } from "./config";
import { dailyPoints, TECHNOS, type DailyDay, type DailyDays } from "./dailycore";
import { logo as dailyLogo } from "./dailylogos";
import { loadDays, takeDailySeen } from "./dailystore";
import { h } from "./dom";
import { reducedMotion } from "./fx";
import { octicon } from "./octicons";
import { newPoints, totalPoints, type PointLine } from "./pointscore";
import { rollAt } from "./seencore";
import { loadHistory, loadProgress, takePointsSeen, type Progress } from "./storage";
import { art, storedSetup, slotOf, unlockLines, wallet, type Item } from "./setupkit";
import type { Grid, Theme } from "./types";

/** Lignes d'historique montrées à la fois. */
const PAGE = 20;
const ROLL_MS = 900;
/** Le temps que l'écran se pose avant que le total défile. */
const ROLL_DELAY = 350;

const fmt = (n: number) => n.toLocaleString("fr-FR").replace(/\s/g, "\u00a0");
const plural = (n: number, word: string) => `${n} ${word}${n > 1 ? "s" : ""}`;
const place = (g: Grid) => `Niveau ${g.level} · grille ${g.grid ?? 1}`;
const link = (g: Grid) => `#/${g.theme}/${g.level}${(g.grid ?? 1) > 1 ? `/${g.grid}` : ""}`;
const goPill = (g: Grid, text: string, label: string) => h("a", { class: `np-go st-go${text === "Rejouer" ? " again" : ""}`, href: link(g), "aria-label": label }, `${text} ▸`);

interface Branch {
  t: Theme;
  all: Grid[];
  done: Grid[];
  /** Somme des records. */
  sum: number;
  /** Points et premières parties depuis la dernière visite. */
  gain: number;
  firsts: number;
}

/** Grilles finies et checks gagnés, sur toutes les grilles des branches ouvertes (aussi dans le menu). */
export function gridTotals(progress = loadProgress()) {
  const played = ALL_GRIDS.map((g) => progress[g.id]).filter(Boolean);
  return { done: played.length, all: ALL_GRIDS.length, checks: played.reduce((n, p) => n + p.stars, 0), checksMax: ALL_GRIDS.length * 3 };
}

/** Les branches ouvertes, dans l'ordre du git graph de l'accueil. */
function branchesOf(progress: Progress, news: Record<string, number>, seen: Record<string, number>): Branch[] {
  return THEMES.filter((t) => t.available).map((t) => {
    const all = ALL_GRIDS.filter((g) => g.theme === t.id); // déjà triées par niveau puis par grille
    const done = all.filter((g) => progress[g.id]);
    return {
      t,
      all,
      done,
      sum: done.reduce((n, g) => n + progress[g.id].best, 0),
      gain: done.reduce((n, g) => n + (news[g.id] ?? 0), 0),
      firsts: done.filter((g) => !(g.id in seen)).length,
    };
  });
}

/** Le total défile de `from` à `to` ; la valeur finale est posée tout de suite pour les lecteurs d'écran. */
function rollTotal(el: HTMLElement, from: number, to: number) {
  const num = h("span", { "aria-hidden": "true" }, fmt(from));
  el.replaceChildren(num, h("span", { class: "sr-only" }, fmt(to)));
  const t0 = performance.now() + ROLL_DELAY;
  const step = (t: number) => {
    const k = (t - t0) / ROLL_MS;
    num.textContent = fmt(rollAt(from, to, k));
    if (k < 1 && el.isConnected) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}

function branchBar(list: Branch[]) {
  const pct = (n: number, b: Branch) => `${(n / b.all.length) * 100}%`;
  const slots = list.map((b) => {
    const fill = h("i", { style: `width: ${pct(b.done.length - b.firsts, b)}` });
    const el = h("span", { class: `st-seg${b.done.length ? "" : " none"}${b.t.color2 ? " two" : ""}`, "data-theme": b.t.id, style: `--c: ${b.t.color}; --c2: ${b.t.color2 ?? b.t.color}`, title: `${b.t.short} · ${b.done.length}/${b.all.length} grilles` }, h("span", { class: "st-fill" }, fill), logo(b.t.id));
    return { b, el, fill };
  });
  const sum = (k: "done" | "all") => list.reduce((n, b) => n + b[k].length, 0);
  const label = `Grilles terminées, ${sum("done")} sur ${sum("all")} : ${list.map((b) => `${b.t.short} ${b.done.length} sur ${b.all.length}`).join(", ")}`;
  return {
    el: h("div", { class: "st-bar", role: "img", "aria-label": label }, ...slots.map((s) => s.el)),
    /** Remplit les places jusqu'à maintenant ; `flash` : celles qui ont gagné des points s'allument. */
    grow(flash: boolean) {
      for (const { b, el, fill } of slots) {
        fill.style.width = pct(b.done.length, b);
        if (flash && b.gain) el.classList.add("up");
      }
    },
  };
}

/** Une ligne par branche : toute la ligne la déplie, et plusieurs peuvent rester ouvertes. */
function branchItem({ t, all, done, sum, gain }: Branch, progress: Progress, news: Record<string, number>) {
  const squares = all.map((g) => h("i", { class: `pf-sq${progress[g.id] ? ` done s${progress[g.id].stars}` : ""}${news[g.id] ? " new" : ""}` }));
  const btn = h(
    "button",
    { class: `st-br${done.length ? "" : " none"}`, type: "button", "aria-expanded": "false", "aria-controls": `st-sub-${t.id}` },
    logo(t.id, "st-ic"),
    h("span", { class: "st-mid" }, h("b", {}, t.short), h("span", { class: "st-sqs", role: "img", "aria-label": `${plural(done.length, "grille")} sur ${all.length}` }, ...squares)),
    h("span", { class: "st-right" }, h("span", { class: "st-pts" }, done.length ? fmt(sum) : "à jouer"), gain ? h("small", { class: "st-up" }, `+${fmt(gain)}`) : null),
    chevron(),
  );
  const row = (g: Grid) => {
    const { best } = progress[g.id];
    const checks = checkRow(progress[g.id], g.words.length);
    return h("div", { class: "st-row" }, h("div", {}, h("span", {}, place(g)), checks), h("span", { class: "st-best" }, fmt(best)), goPill(g, "Rejouer", `Rejouer ${t.short}, ${place(g)}, record ${fmt(best)}`));
  };
  const rows = done.length ? done.map(row) : [h("div", { class: "st-row" }, h("div", {}, h("span", {}, place(all[0]))), goPill(all[0], "Jouer", `Jouer ${t.short}, ${place(all[0])}`))];
  const sub = h("div", { class: "st-sub-list", id: `st-sub-${t.id}` }, h("div", {}, ...rows));
  sub.inert = true;
  const el = h("div", { class: "st-item", "data-theme": t.id, style: `--c: ${t.color}` }, btn, sub);
  btn.addEventListener("click", () => {
    const open = el.classList.toggle("open");
    btn.setAttribute("aria-expanded", String(open));
    sub.inert = !open;
  });
  return el;
}

/** #753 Les points du Daily, sur leur propre ligne : une grille par jour. */
function dailyRow(pts: number, played: number, gain: number) {
  return h(
    "div",
    { class: "st-item st-daily" },
    h("div", { class: "st-row" }, h("div", {}, h("b", {}, "Daily"), h("small", {}, plural(played, "grille"))), h("span", { class: "st-right" }, h("span", { class: "st-best" }, fmt(pts)), gain ? h("small", { class: "st-up" }, `+${fmt(gain)}`) : null)),
  );
}

const reason = (l: PointLine) => (l.at === 0 ? "record déjà gagné" : !l.from ? "première partie" : `record battu : ${fmt(l.from)} → ${fmt(l.from + l.pts)}`);

function historyRow(l: PointLine, g: Grid) {
  const t = THEMES.find((x) => x.id === g.theme)!;
  return h(
    "div",
    { class: "st-row", role: "listitem", style: `--c: ${t.color}` },
    logo(t.id, "st-ic"),
    h(
      "div",
      {},
      h("b", {}, `${t.short} · ${place(g)}`),
      h("small", {}, reason(l)),
      l.duel ? h("small", { class: "st-duel" }, h("span", { "aria-hidden": "true", html: octicon("git-compare") }), h("span", {}, "duel contre ", h("b", {}, l.duel))) : null,
    ),
    h("span", { class: "st-gain" }, `+${fmt(l.pts)}`),
  );
}

/** Une grille du jour finie. */
function dayRow(d: DailyDay) {
  const t = TECHNOS[d.t];
  return h(
    "div",
    { class: "st-row", role: "listitem", style: `--c: ${t?.color}` },
    h("span", { class: "st-ic" }, dailyLogo(d.t)),
    h("div", {}, h("b", {}, `Daily · ${t?.name ?? d.t}`), h("small", {}, "grille du jour")),
    h("span", { class: "st-gain" }, `+${fmt(d.pts)}`),
  );
}

/** #493 Une puce débloquée au Setup : une ligne grise, ce qu'elle a coûté. */
function chipRow(it: Item) {
  return h(
    "div",
    { class: "st-row st-spent", role: "listitem" },
    h("span", { class: "st-ic st-chip" }, art(it)),
    h("div", {}, h("b", {}, it.name), h("small", {}, `puce ${slotOf(it.slot).label} débloquée`)),
    h("span", { class: "st-gain" }, `−${fmt(it.price)}`),
  );
}

type Line = { at: number; i: number; row: () => HTMLElement };

/** Du plus récent au plus ancien, sans date, 20 lignes à la fois. */
function historyList(first: Grid, days: DailyDays) {
  const order = new Map(THEMES.flatMap((t) => ALL_GRIDS.filter((g) => g.theme === t.id)).map((g, i) => [g.id, { g, i }]));
  const lines: Line[] = [
    ...loadHistory()
      .filter((l) => order.has(l.grid)) // grille retirée du jeu
      .map((l) => ({ at: l.at, i: order.get(l.grid)!.i, row: () => historyRow(l, order.get(l.grid)!.g) })),
    ...Object.values(days)
      .filter((d) => d.pts > 0)
      .map((d) => ({ at: d.at, i: -1, row: () => dayRow(d) })),
    ...unlockLines(storedSetup()).map(({ it, at }) => ({ at, i: -1, row: () => chipRow(it) })),
  ].sort((a, b) => b.at - a.at || a.i - b.i); // les records d'avant l'historique suivent l'ordre de l'accueil
  if (!lines.length) return h("div", { class: "st-hist st-empty" }, h("p", {}, "Chaque grille finie s'inscrit ici, avec ses points."), goPill(first, "Jouer", `Jouer ${place(first)}`));
  const list = h("div", { role: "list" });
  const more = h("button", { class: "np-more", type: "button" });
  let shown = 0;
  const next = () => {
    const rows = lines.slice(shown, shown + PAGE).map((l) => l.row());
    list.append(...rows);
    shown += rows.length;
    const rest = Math.min(PAGE, lines.length - shown);
    more.textContent = rest > 1 ? `Voir les ${rest} précédents` : "Voir le précédent";
    if (rest) return;
    // dernier paquet : le bouton part, le focus du clavier reste dans la liste
    if (document.activeElement === more) {
      rows[0].tabIndex = -1;
      rows[0].focus({ preventScroll: true });
    }
    more.remove();
  };
  const box = h("div", { class: "st-hist" }, list, more);
  more.addEventListener("click", next);
  next();
  return box;
}

/** Les onglets « Par grille » et « Historique », comme les niveaux de la page Notions. */
function tabbed(panels: [string, HTMLElement][]) {
  const body = h("div", { class: "st-body", role: "tabpanel", id: "st-panel" });
  const tabs = panels.map(([name], i) => h("button", { class: "nb-tab", type: "button", role: "tab", id: `st-tab-${i}`, "aria-controls": "st-panel", onclick: () => go(i) }, h("span", { class: "nb-tabrow" }, name)));
  let cur = 0;
  const paint = () => {
    tabs.forEach((b, i) => {
      b.classList.toggle("on", i === cur);
      b.setAttribute("aria-selected", String(i === cur));
      b.tabIndex = i === cur ? 0 : -1;
    });
    body.setAttribute("aria-labelledby", `st-tab-${cur}`);
    body.replaceChildren(panels[cur][1]);
  };
  const go = (i: number) => {
    if (i === cur) return;
    sound.sfx("tab", 0, i);
    cur = i;
    paint();
    tabs[i].focus({ preventScroll: true });
  };
  const bar = h("div", { class: "nb-tabs", role: "tablist", "aria-label": "Points", style: "--c: var(--gold)" }, ...tabs);
  bar.addEventListener("keydown", (e) => {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    e.preventDefault();
    go((cur + (e.key === "ArrowRight" ? 1 : panels.length - 1)) % panels.length);
  });
  paint();
  return [bar, body];
}

/** La carte des points. L'ouvrir marque les gains comme vus. */
export function pointsCard(): HTMLElement {
  const progress = loadProgress();
  const seen = takePointsSeen(progress);
  const news = newPoints(progress, seen);
  const list = branchesOf(progress, news, seen);
  const days = loadDays();
  const daily = dailyPoints(days), played = Object.keys(days).length;
  const total = totalPoints(progress) + daily; // #753 comme le solde du Setup
  const daySeen = takeDailySeen(days);
  const dailyGain = Object.entries(days).reduce((n, [k, d]) => n + (daySeen.has(k) ? 0 : d.pts), 0);
  const gain = Object.values(news).reduce((n, x) => n + x, dailyGain);
  const count = gridTotals(progress);

  const num = h("b", { class: "st-num" }, fmt(total));
  const bar = branchBar(list);
  const el = h(
    "section",
    { class: "pf-card st-card", "aria-labelledby": "pf-stats" },
    h("h2", { id: "pf-stats", class: "pf-sec" }, "git shortlog --stats"),
    h("div", { class: "st-line" }, num, gain ? h("span", { class: "st-plus" }, `+${fmt(gain)}`) : null),
    h("p", { class: "st-cap" }, "points gagnés en tout"),
    h("p", { class: "st-count" }, h("b", {}, String(count.done)), `/${count.all} grilles · `, h("b", {}, String(count.checks)), `/${count.checksMax} checks`),
    h("a", { class: "st-spend", href: "#/setup" }, h("b", {}, fmt(wallet())), " à dépenser ›"),
    bar.el,
    ...tabbed([
      ["Par grille", h("div", { class: "st-list" }, ...list.map((b) => branchItem(b, progress, news)), played ? dailyRow(daily, played, dailyGain) : null)],
      ["Historique", historyList(list[0].all[0], days)],
    ]),
  );
  if (!gain || reducedMotion()) {
    bar.grow(false);
    return el;
  }
  rollTotal(num, total - gain, total);
  window.setTimeout(() => {
    if (!el.isConnected) return; // déjà parti ailleurs
    bar.grow(true);
    [72, 76, 79].forEach((note, i) => sound.sfx("pt", i * 110, note));
  }, ROLL_DELAY);
  return el;
}
