// #384 Le résultat d'un défi que j'ai envoyé : carte scellée sur l'accueil, « git pull » qui fusionne la branche de l'ami·e
// dans le graph, puis la feuille de résultat (course rejouée, scores, verdict, revanche). La logique pure est dans duelresultcore.ts.
import { ALL_GRIDS, THEMES } from "./config";
import { h } from "./dom";
import { shareDuel } from "./duel";
import { verdictOf } from "./duelcore";
import { GLYPH, allSeen, openResult, raceTimeline, senders, unseenResults, type RaceLane, type SealedResult } from "./duelresultcore";
import { reducedMotion, vibrate } from "./fx";
import { ONLINE_KEY } from "./profile";
import type { DuelRes, Opponent } from "./rankcore";
import { fmtNumber, fmtTime } from "./runcore";
import { loadDuelNews, saveDuelNews } from "./storage";

/** Ce que l'accueil fait pour nous sur le graph. */
export interface HomeGraph {
  /** Montre la ligne de cette grille (branche et niveau dépliés) ; null si elle n'est pas sur le graph. */
  reveal(gridId: string): Promise<HTMLElement | null>;
  /** La marque de cette grille vient de changer ; renvoie sa ligne. */
  marked(gridId: string): HTMLElement | null;
}

const MERGE_MS = 1900;
const RACE_MS = 2700;
const COUNT_MS = 800;
const RES_LABEL: Record<DuelRes, string> = { w: "victoire", l: "défaite", d: "égalité" };

let opponents: Opponent[] = []; // dernière réponse du serveur : la carte revient tout de suite en rentrant à l'accueil
let postponed = new Set<string>(); // « Plus tard », jusqu'au prochain chargement du jeu
let current: { busy: boolean; leave: () => void } | null = null;

/** Un résultat est en train de s'ouvrir : l'accueil ne doit pas se redessiner. */
export const duelResultsBusy = () => current?.busy ?? false;
export function leaveDuelResults() {
  current?.leave();
  current = null;
}

const hasAccount = () => {
  try {
    return Boolean((JSON.parse(localStorage.getItem(ONLINE_KEY) ?? "{}") as { session?: unknown }).session);
  } catch {
    return false;
  }
};

const themeOf = (gridId: string) => {
  const g = ALL_GRIDS.find((x) => x.id === gridId);
  return g ? { name: THEMES.find((t) => t.id === g.theme)?.short ?? g.theme, grid: `grille ${g.grid ?? 1}` } : { name: gridId, grid: "" };
};

export function showDuelResults(graph: HomeGraph) {
  leaveDuelResults();
  let gone = false;
  let shown = ""; // ce que la carte ou la pastille montre déjà
  let marker: HTMLElement | null = null; // la carte scellée ou la pastille
  let dialog: HTMLDialogElement | null = null;
  const timers = new Set<number>();
  const later = (ms: number, fn: () => void) => {
    const t = window.setTimeout(() => (timers.delete(t), fn()), ms);
    timers.add(t);
  };
  const stopTimers = () => {
    timers.forEach((t) => window.clearTimeout(t));
    timers.clear();
  };
  const onVisible = () => !document.hidden && void check();
  const me = {
    busy: false,
    leave() {
      gone = true;
      stopTimers();
      marker?.remove();
      dialog?.remove();
      document.removeEventListener("visibilitychange", onVisible);
    },
  };
  current = me;

  const waiting = () => {
    const news = loadDuelNews();
    return news ? unseenResults(opponents, news.seen) : [];
  };

  /** Pose la carte ou la pastille, selon ce qui attend ; ne touche à rien si c'est déjà à l'écran. */
  function paint(focus = false) {
    if (gone || me.busy) return;
    const list = waiting();
    const closed = list.length > 0 && list.every((r) => postponed.has(r.id));
    const key = `${closed}|${list.map((r) => r.id).join()}`;
    if (key !== shown) {
      shown = key;
      marker?.remove();
      marker = !list.length ? null : closed ? badge(list) : card(list);
    }
    if (focus) marker?.querySelector<HTMLElement>("button")?.focus({ preventScroll: true });
  }

  function badge(list: SealedResult[]) {
    const n = list.length;
    const open = () => {
      postponed = new Set();
      paint(true);
    };
    const el = h("span", { class: "dr-badge" }, h("button", { type: "button", "aria-label": `${n} résultat${n > 1 ? "s" : ""} de défi à ouvrir`, onclick: open }, h("span", {}, String(n))));
    document.querySelector(".appnav .ab-cap")?.append(el);
    return el;
  }

  function card(list: SealedResult[]) {
    const n = list.length;
    const s = n > 1 ? "s" : "";
    const postpone = () => {
      postponed = new Set(list.map((r) => r.id));
      paint(true);
    };
    const el = h(
      "section",
      { class: `dr-card${n > 1 ? " many" : ""}`, role: "dialog", "aria-label": `Résultat${s} de défi à ouvrir` },
      h("p", {}, h("b", {}, `${n} commit${s} entrant${s}`), " de ", h("span", { class: "dr-them" }, senders(list)), h("small", {}, n > 1 ? "résultats scellés" : `ta grille ${themeOf(list[0].duel.gridId).name} · résultat scellé`)),
      h("div", { class: "dr-btns" }, h("button", { class: "btn primary", type: "button", onclick: () => void pull(list[0]) }, "git pull"), h("button", { class: "btn", type: "button", onclick: postpone }, "Plus tard")),
    );
    el.addEventListener("keydown", (e) => e.key === "Escape" && postpone());
    document.body.append(el);
    return el;
  }

  async function pull(r: SealedResult) {
    if (me.busy) return;
    me.busy = true;
    marker?.remove();
    marker = null;
    shown = "";
    const row = await graph.reveal(r.duel.gridId);
    if (gone) return;
    if (!row || reducedMotion()) return sheet(r);
    const stop = drawMerge(row);
    later(MERGE_MS, () => {
      stop();
      sheet(r);
    });
  }

  function sheet(r: SealedResult) {
    // le score se voit à partir d'ici : le résultat est ouvert, même si la page se ferme avant la fin
    saveDuelNews(openResult(loadDuelNews() ?? { seen: [], marks: {} }, r));
    const d = resultSheet(r, waiting().length > 0, later);
    dialog = d;
    d.addEventListener("close", () => {
      stopTimers();
      d.remove();
      dialog = null;
      if (gone) return;
      const row = graph.marked(r.duel.gridId);
      me.busy = false;
      paint(true);
      if (!marker) row?.focus({ preventScroll: true });
    });
    document.body.append(d);
    d.showModal();
  }

  let checking = false;
  async function check() {
    if (!hasAccount()) {
      // Rien n'a pu être joué avant le compte : tout ce qui arrivera ensuite est nouveau
      opponents = [];
      if (!loadDuelNews()) saveDuelNews({ seen: [], marks: {} });
      return paint();
    }
    if (checking) return;
    checking = true;
    try {
      opponents = await (await import("./online")).fetchDuelNews();
      if (!loadDuelNews()) saveDuelNews(allSeen(opponents)); // duels finis avant cette version
      paint();
    } catch {
      /* hors ligne ou serveur indisponible : on regardera la prochaine fois */
    } finally {
      checking = false;
    }
  }
  document.addEventListener("visibilitychange", onVisible);
  if (hasAccount()) paint();
  void check();
}

/** La branche violette de l'ami·e descend jusqu'au nœud de la grille, qui pulse en or. Renvoie de quoi tout retirer. */
function drawMerge(row: HTMLElement): () => void {
  const graph = row.closest<HTMLElement>(".gitgraph")!;
  const node = row.querySelector(".gg-node")!.getBoundingClientRect();
  const g = graph.getBoundingClientRect();
  const x = node.left + node.width / 2 - g.left - graph.clientLeft;
  const y = node.top + node.height / 2 - g.top - graph.clientTop;
  const fx = h("div", {
    class: "dr-merge",
    "aria-hidden": "true",
    style: `left: ${x}px; top: ${y}px`,
    html: '<svg width="1" height="1"><path pathLength="1" d="M28 -92 C28 -40 26 -6 0 0"/></svg><i></i>',
  });
  graph.append(fx);
  return () => fx.remove();
}

/** La feuille de résultat (en bas sur téléphone, centrée sur ordinateur). `more` : d'autres résultats attendent. */
function resultSheet(r: SealedResult, more: boolean, later: (ms: number, fn: () => void) => void): HTMLDialogElement {
  const { duel } = r;
  const { detail } = duel;
  const still = reducedMotion();
  const race = still ? null : raceTimeline(detail, RACE_MS);
  const v = verdictOf(duel.res === "w" ? true : duel.res === "l" ? false : null, duel.mine === duel.theirs);
  const { name, grid } = themeOf(duel.gridId);

  const total = Math.max(detail.mineWordsMs.length, detail.theirsWordsMs.length);
  const rail = (cls: string, who: string, lane: RaceLane) => {
    const dots = Array.from({ length: total }, () => h("i", { class: "dot" }));
    const gem = h("i", { class: "gem" });
    const steps: [HTMLElement, number][] = [...lane.dots.map((t, i): [HTMLElement, number] => [dots[i], t]), ...(lane.gem === null ? [] : [[gem, lane.gem] as [HTMLElement, number]])];
    return { el: h("div", { class: `dr-rail ${cls}` }, h("span", { class: "who" }, who), h("span", { class: "pts" }, ...dots, gem)), steps };
  };
  const rails = race ? [rail("them", r.pseudo, race.theirs), rail("me", "toi", race.mine)] : [];
  const skip = h("button", { class: "dr-skip", type: "button", onclick: () => reveal() }, "Passer la course");

  const score = (cls: string, who: string, value: number) => {
    const n = h("b", { "aria-hidden": "true" }, still ? fmtNumber(value) : "0");
    return { n, value, el: h("div", { class: cls }, h("small", {}, who), n, h("span", { class: "sr-only" }, fmtNumber(value))) };
  };
  const scores = [score("them", r.pseudo, duel.theirs), score("me", "toi", duel.mine)];
  const time = (ms: number | null) => (ms === null ? "—" : fmtTime(ms));
  const rows = h(
    "div",
    { class: "dr-rows" },
    ...([["Temps", detail.theirsMs, detail.mineMs], ["Merge final", detail.theirsMysteryMs, detail.mineMysteryMs]] as const).map(([label, a, b]) => h("p", {}, h("span", {}, label), h("span", {}, time(a)), h("span", {}, time(b)))),
  );
  const big = h("div", { class: "dr-scores" }, ...scores.map((s) => s.el));
  // La zone « status » existe avant le verdict : il est lu quand il s'y écrit
  const stamp = h("div", { class: `dr-verdict ${duel.res}`, role: "status" });
  const last = r.last.map((x) => RES_LABEL[x]).join(", ");
  const rival = h(
    "div",
    { class: "dr-rival" },
    h("span", {}, `toi ${r.wins} – ${r.losses} ${r.pseudo}`),
    h("span", { class: "sq", role: "img", "aria-label": `Derniers résultats : ${last}` }, ...r.last.map((x) => h("i", { class: x }, GLYPH[x]))),
  );
  const out = h("p", { class: "dr-out", role: "status" });
  const close = h("button", { class: "btn", type: "button", onclick: () => dialog.close() }, more ? "Résultat suivant" : "Fermer");
  const btns = h("div", { class: "dr-btns" }, detail.clientId ? h("button", { class: "btn primary", type: "button", onclick: () => void shareDuel(detail.clientId!, out) }, "Revanche") : null, close);

  const dialog = h(
    "dialog",
    { class: "dr-sheet", "aria-label": `Résultat du défi contre ${r.pseudo}`, tabindex: "-1" },
    h("h2", {}, "merge ", h("span", { class: "dr-them" }, r.pseudo), ` → ${name} ${grid}`),
    race ? h("div", { class: "dr-race", role: "img", "aria-label": "La course rejouée" }, ...rails.map((x) => x.el)) : null,
    race ? skip : null,
    big,
    rows,
    stamp,
    rival,
    btns,
    out,
    h("button", { class: "dr-x", type: "button", "aria-label": "Fermer", onclick: () => dialog.close() }, "✕"),
  );

  const show = (el: HTMLElement) => el.classList.add("sh");
  const showVerdict = () => {
    stamp.append(h("span", { "aria-hidden": "true" }, `${GLYPH[duel.res]} `), v.text);
    show(stamp);
    vibrate(30);
  };
  let revealed = false;
  /** Fin de la course (ou course passée) : scores, lignes, verdict, bilan, boutons. */
  function reveal() {
    if (revealed) return;
    revealed = true;
    rails.forEach((x) => x.steps.forEach(([el]) => show(el)));
    if (document.activeElement === skip) dialog.focus({ preventScroll: true });
    skip.classList.add("off");
    show(big);
    const t0 = performance.now();
    const count = () => {
      const k = Math.min(1, (performance.now() - t0) / COUNT_MS);
      scores.forEach((s) => (s.n.textContent = fmtNumber(s.value * k)));
      if (k < 1) later(33, count);
    };
    count();
    later(900, () => show(rows));
    later(1250, showVerdict);
    later(1700, () => show(rival));
    later(1900, () => show(btns));
  }
  if (still) {
    [big, rows, rival, btns].forEach(show);
    later(0, showVerdict);
  } else if (race) {
    rails.forEach((x) => x.steps.forEach(([el, t]) => later(300 + t, () => show(el))));
    later(300 + RACE_MS + 250, reveal);
    dialog.addEventListener("click", (e) => !(e.target as Element).closest("button") && reveal());
  } else later(300, reveal);
  return dialog;
}
