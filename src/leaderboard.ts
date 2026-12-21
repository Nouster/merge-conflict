// #347 Classement d'une grille et historique des essais (« Mes essais »). #364 Refonte : ta place d'abord,
// le joueur à doubler, une liste courte, et des face-à-face par adversaire dans l'onglet Duels.
// Chargé à la demande depuis l'écran de fin : le client en ligne ne part qu'à l'ouverture.
import { ALL_GRIDS, THEMES } from "./config";
import { h } from "./dom";
import { reducedMotion } from "./fx";
import { duelValue, fmtSigned } from "./duelcore";
import { chaseOf, gapSeconds, opponentHint, opponentLabel, relativeDay, shortList, sortOpponents, topPercent, type DuelRes, type Opponent, type RankLine } from "./rankcore";
import { fmtMetric, fmtTime, fmtNumber, METRICS, SCOPES, reflog, type Metric, type Scope } from "./runcore";
import { loadRunQueue } from "./storage";
import type { Grid } from "./types";

export interface LeaderboardOptions {
  /** Joueurs doublés par ce premier essai : la ligne du joueur remonte (rebase) à l'ouverture. */
  rebase?: number;
  view?: "rank" | "reflog";
  /** #366 Onglet de départ (le menu ouvre « Général »). */
  scope?: Scope;
  /** Identifiant d'envoi du run qui vient d'être joué : sert à « Revanche · Défier … » (lien de duel). */
  clientId?: string;
}

/** Hauteur d'une ligne (44 px) : la ligne du joueur part de plus bas et remonte. */
const ROW = 44;
const ordinal = (n: number) => (n === 1 ? "er" : "e");
const GLYPH: Record<DuelRes, string> = { w: "✓", l: "✗", d: "=" };

export function openLeaderboard(grid: Grid, opts: LeaderboardOptions = {}) {
  const theme = THEMES.find((t) => t.id === grid.theme);
  const where = `${theme?.short ?? grid.theme} · grille ${grid.grid ?? 1}`;
  let view = opts.view ?? "rank";
  let metric: Metric = "score";
  let scope: Scope = opts.scope ?? "grid";
  let sub: "friend" | "all" | null = null; // onglet Duels : détail d'un adversaire, ou classement de tous les duels
  let friend = ""; // pseudo#tag de l'adversaire ouvert
  let intro = true; // décompte et barre à l'ouverture et au changement d'onglet
  let rebase = opts.rebase ?? 0;
  let run = 0; // une réponse tardive d'un ancien affichage est ignorée

  const title = h("h2", { id: "lb-title" });
  const body = h("div", { class: "lb-body" });
  const back = () => {
    if (view === "reflog") view = "rank";
    else if (sub) sub = null;
    else return dialog.close();
    void paint();
  };
  const dialog = h(
    "dialog",
    { class: "end lb", "aria-labelledby": "lb-title" },
    h("div", { class: "lb-top" }, h("button", { type: "button", class: "lb-back", "aria-label": "Retour", onclick: back }, "←"), title),
    body,
  );
  dialog.addEventListener("close", () => dialog.remove());

  const status = (text: string, retry = false) =>
    h("div", { class: "lb-status", role: "status" }, h("p", {}, text), retry ? h("button", { type: "button", class: "btn", onclick: paint }, "Réessayer") : null);

  const titleText = () => (view === "reflog" ? `Mes essais · ${where}` : scope === "duels" && sub === "friend" ? `Duels · ${friend}` : scope === "duels" && sub === "all" ? "Classement des duels" : "Classement");

  async function paint() {
    const mine = ++run;
    const first = rebase;
    title.textContent = titleText();
    body.replaceChildren(status("Chargement…"));
    try {
      const online = await import("./online");
      const next = view === "reflog" ? await reflogView(online) : await rankView(online);
      if (mine !== run) return;
      body.replaceChildren(...next);
      if (view === "rank" && intro) {
        intro = false;
        playIn(body);
      }
      if (view === "rank" && first > 0 && metric === "score" && scope === "grid") {
        rebase = 0;
        slideUp(body.querySelector<HTMLElement>(".lb-row.me"), first);
      }
    } catch {
      if (mine === run) body.replaceChildren(status("Classement indisponible pour l'instant. Vérifie ta connexion, puis réessaie.", true));
    }
  }

  const historyLink = () => h("button", { type: "button", class: "lb-link", onclick: () => ((view = "reflog"), void paint()) }, "Mes essais (historique)");

  async function rankView(online: typeof import("./online")): Promise<HTMLElement[]> {
    if (scope === "duels") return duelsView(online);
    const fetched = scope === "grid" ? await online.fetchLeaderboard(grid.id, metric) : await online.fetchScope(scope === "branch" ? grid.theme : null, metric);
    const rows: RankLine[] = fetched.map((r) => ({ rank: r.rank, pseudo: r.pseudo, tag: r.tag, value: r.value, isMe: r.isMe, total: r.total }));
    const tabs = scopeTabs();
    const waiting = loadRunQueue().some((r) => r.gridId === grid.id);
    const note = waiting ? h("p", { class: "lb-sub" }, "Ton dernier essai sera envoyé au retour du réseau.") : null;
    const out: (HTMLElement | null)[] = [tabs];
    const me = rows.find((r) => r.isMe);
    if (me) {
      out.push(rankCard(me), chaseCard(rows));
    }
    out.push(metricRow());
    if (!rows.length) out.push(h("p", { class: "lb-sub" }, scope === "grid" ? "Personne n'a encore classé cette grille. Sois le premier·ère !" : "Personne n'est encore classé ici. Sois le premier·ère !"));
    else {
      if (!me) out.push(h("p", { class: "lb-sub" }, metric === "score" ? "Tu n'es pas encore classé·e ici : joue pour entrer dans la liste." : "Pas encore de temps pour toi ici : joue pour entrer dans la liste."));
      const rival = chaseOf(rows, metric)?.rival;
      const items = shortList(rows).map((r) =>
        r === null
          ? h("li", { class: "lb-row gap", "aria-hidden": "true" }, h("span", {}), h("span", {}, "⋮"))
          : h(
              "li",
              { class: `lb-row${r.isMe ? " me" : ""}${r.rank === 1 ? " p1" : ""}${r === rival ? " rival" : ""}` },
              h("span", { class: "lb-rk" }, r.rank === 1 ? "🥇" : `#${r.rank}`),
              h("span", { class: "lb-name" }, `${r.pseudo}#${r.tag}`, r.isMe ? h("span", { class: "lb-you" }, " (toi)") : null),
              h("span", { class: "lb-v" }, fmtMetric(metric, r.value), r === rival ? h("span", { class: "lb-chase-tag" }, " ◂ à doubler") : null),
            ),
      );
      out.push(h("ol", { class: "lb-log short", "aria-label": scope === "grid" ? "Classement" : `Classement ${scope === "branch" ? "de la branche" : "général"}` }, ...items));
    }
    out.push(note, historyLink());
    return out.filter(Boolean) as HTMLElement[];
  }

  /** TA PLACE : 12e / 248 et « Top 5 % ». Le décompte est visuel (aria-hidden) : le lecteur d'écran lit la phrase finale. */
  function rankCard(me: RankLine) {
    const pct = topPercent(me.rank, me.total);
    return h(
      "div",
      { class: "lb-hero", role: "status" },
      h("span", { class: "sr-only" }, `Ta place : ${me.rank}${ordinal(me.rank)} sur ${fmtNumber(me.total)}, Top ${pct} %`),
      h("div", { class: "k", "aria-hidden": "true" }, "TA PLACE"),
      h("div", { class: "big", "aria-hidden": "true" }, h("span", { class: "lb-cnt", "data-rank": me.rank, "data-total": me.total }, String(me.rank)), h("sup", {}, ordinal(me.rank)), " ", h("small", {}, `/ ${fmtNumber(me.total)}`)),
      h("span", { class: "pill", "aria-hidden": "true" }, `Top ${pct} %`),
    );
  }

  /** À doubler : le joueur juste devant, une barre et ce qui manque. Premier : « Tu es en tête ». */
  function chaseCard(rows: RankLine[]) {
    const me = rows.find((r) => r.isMe)!;
    if (me.rank === 1) return h("div", { class: "lb-chase lead" }, "Tu es en tête");
    const c = chaseOf(rows, metric);
    if (!c) return null;
    const left = c.gap <= 0 ? "Joue plus de grilles pour le doubler" : `Plus que ${metric === "score" ? `${fmtNumber(c.gap)} pts` : `${gapSeconds(c.gap)} s`} · rejoue pour tenter ton record`;
    return h(
      "div",
      { class: "lb-chase" },
      "À doubler : ",
      h("b", {}, `${c.rival.pseudo}#${c.rival.tag}`),
      h("div", { class: "bar", "aria-hidden": "true" }, h("i", { "data-w": Math.round(c.ratio * 100), style: `width:${Math.round(c.ratio * 100)}%` })),
      left,
    );
  }

  /** « Classé par Score ▾ » : le menu des trois métriques s'ouvre sous la puce (sans recharger). */
  function metricRow() {
    const menu = h(
      "div",
      { class: "lb-chips", role: "group", "aria-label": "Classer par", hidden: true },
      ...METRICS.map((m) => h("button", { type: "button", class: "lb-chip", "aria-pressed": String(m.id === metric), onclick: () => ((metric = m.id), paint()) }, m.label)),
    );
    const label = METRICS.find((m) => m.id === metric)!.label;
    const chip = h("button", { type: "button", class: "lb-chip", "aria-haspopup": "true", "aria-expanded": "false", onclick: () => {
      const open = menu.hidden;
      menu.hidden = !open;
      chip.setAttribute("aria-expanded", String(open));
    } }, `${label} ▾`);
    const context = scope === "grid" ? "1er essai" : metric === "score" ? "somme des 1ers essais" : "plus de grilles, puis temps cumulé";
    return h("div", { class: "lb-metric" }, h("div", { class: "lb-metric-row" }, "Classé par ", chip, h("span", { class: "lb-mu" }, `· ${context}`)), menu);
  }

  const scopeTabs = () =>
    h(
      "div",
      { class: "lb-tabs", role: "tablist", "aria-label": "Périmètre du classement" },
      ...SCOPES.map((t) =>
        h("button", { type: "button", role: "tab", class: "lb-tab", "aria-selected": String(t.id === scope), tabindex: t.id === scope ? "0" : "-1", onclick: () => selectScope(t.id), onkeydown: tabKeys as EventListener }, t.label),
      ),
    );

  function selectScope(next: Scope) {
    scope = next;
    sub = null;
    intro = true;
    return paint();
  }

  /** #364 Onglet Duels : mes adversaires, les plus serrés d'abord ; un clic ouvre le détail. */
  async function duelsView(online: typeof import("./online")): Promise<HTMLElement[]> {
    if (sub === "all") return allDuelsView(online);
    const list = sortOpponents(await online.fetchDuelOpponents());
    if (sub === "friend") {
      const o = list.find((x) => `${x.pseudo}#${x.tag}` === friend);
      if (o) return friendView(o);
      sub = null;
      title.textContent = titleText();
    }
    const tabs = scopeTabs();
    const all = h("button", { type: "button", class: "lb-link", onclick: () => ((sub = "all"), void paint()) }, "Classement de tous les duels ›");
    if (!list.length)
      return [tabs, h("p", { class: "lb-sub" }, "Aucun duel joué pour l'instant. Défie un·e ami·e avec « Défier un ami » à la fin d'une grille."), all];
    const rows = list.map((o) => {
      const hint = opponentHint(o);
      return h(
        "button",
        { type: "button", class: "lb-rv", "aria-label": opponentLabel(o), onclick: () => ((friend = `${o.pseudo}#${o.tag}`), (sub = "friend"), void paint()) },
        h("span", { class: "av", "aria-hidden": "true" }, o.pseudo.slice(0, 1).toUpperCase()),
        h("span", { class: "who", "aria-hidden": "true" }, `${o.pseudo}#${o.tag}`, h("span", { class: "lb-dots" }, ...o.last.map((r) => h("i", { class: r }, GLYPH[r])))),
        h("span", { class: "wl", "aria-hidden": "true" }, h("b", {}, h("span", { class: "w" }, String(o.wins)), " – ", h("span", { class: "l" }, String(o.losses))), hint ? h("span", { class: "lb-mu" }, hint) : null),
      );
    });
    return [tabs, h("p", { class: "lb-sub" }, "Tes face-à-face, ami par ami. Le plus proche d'abord."), ...rows, all];
  }

  const gridLabel = (id: string) => {
    const g = ALL_GRIDS.find((x) => x.id === id);
    return g ? `${THEMES.find((t) => t.id === g.theme)?.short ?? g.theme} · grille ${g.grid ?? 1}` : id;
  };

  /** Détail d'un adversaire : « toi 3 – 2 kira#42 », un duel par ligne, et la revanche. */
  function friendView(o: Opponent): HTMLElement[] {
    const handle = `${o.pseudo}#${o.tag}`;
    const out = h("p", { class: "lb-sub", role: "status" });
    const vs = h(
      "div",
      { class: "lb-vs", role: "group", "aria-label": `Toi ${o.wins}, ${handle} ${o.losses}` },
      h("div", {}, h("span", { class: "nm" }, "toi"), h("span", { class: "n w" }, String(o.wins))),
      h("span", { class: "lb-mu" }, "victoires"),
      h("div", {}, h("span", { class: "nm" }, handle), h("span", { class: "n l" }, String(o.losses))),
    );
    const lines = o.duels.map((d) =>
      h(
        "li",
        { class: "lb-du" },
        h("span", { class: `r ${d.res}`, role: "img", "aria-label": d.res === "w" ? "Victoire" : d.res === "l" ? "Défaite" : "Égalité" }, GLYPH[d.res]),
        h("span", {}, gridLabel(d.gridId), h("br"), h("span", { class: "lb-mu" }, `${fmtNumber(d.mine)} vs ${fmtNumber(d.theirs)}`)),
        h("span", { class: "lb-mu" }, relativeDay(d.at)),
      ),
    );
    const rematch = opts.clientId
      ? h("button", { type: "button", class: "btn primary lb-rematch", onclick: () => void import("./duel").then((m) => m.shareDuel(opts.clientId!, out)) }, `Revanche · Défier ${handle}`)
      : null;
    return [vs, h("ul", { class: "lb-duels", "aria-label": `Duels contre ${handle}` }, ...lines), rematch, out].filter(Boolean) as HTMLElement[];
  }

  /** Le classement de tous les duels (victoires, puis écart cumulé) et les trois tuiles du bilan. */
  async function allDuelsView(online: typeof import("./online")): Promise<HTMLElement[]> {
    const [rows, mine] = await Promise.all([online.fetchDuelBoard(), online.fetchDuelSummary()]);
    if (!rows.length) return [h("p", { class: "lb-sub" }, "Aucun duel joué pour l'instant.")];
    const tiles = mine
      ? h(
          "div",
          { class: "lb-bil", role: "group", "aria-label": "Ton bilan de duels" },
          h("div", { class: "g" }, h("b", {}, String(mine.wins)), "victoires"),
          h("div", {}, h("b", {}, String(mine.losses)), "défaites"),
          h("div", { class: mine.gap > 0 ? "g" : mine.gap < 0 ? "r" : "" }, h("b", {}, fmtSigned(mine.gap)), "écart cumulé"),
        )
      : null;
    const items: HTMLElement[] = [];
    rows.forEach((r, i) => {
      if (r.isMe && i > 0 && r.rank > rows[i - 1].rank + 1) items.push(h("li", { class: "lb-row gap", "aria-hidden": "true" }, h("span", {}), h("span", {}, "⋮")));
      items.push(
        h(
          "li",
          { class: `lb-row${r.isMe ? " me" : ""}${r.rank === 1 ? " p1" : ""}` },
          h("span", { class: "lb-rk" }, r.rank === 1 ? "🥇" : `#${r.rank}`),
          h("span", { class: "lb-name" }, `${r.pseudo}#${r.tag}`, r.isMe ? h("span", { class: "lb-you" }, " (toi)") : null),
          h("span", { class: "lb-v" }, duelValue(r.wins, r.gap)),
        ),
      );
    });
    return [h("p", { class: "lb-sub" }, `Victoires, puis écart cumulé (score A − score B) · ${fmtNumber(rows[0].total)} joueur·se${rows[0].total > 1 ? "·s" : ""}`), h("ol", { class: "lb-log short", "aria-label": "Classement des duels" }, ...items), ...(tiles ? [tiles] : [])];
  }

  /** Flèches gauche/droite entre les onglets (rôle tablist). */
  function tabKeys(e: KeyboardEvent) {
    const d = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
    if (!d) return;
    e.preventDefault();
    const i = SCOPES.findIndex((t) => t.id === scope);
    void selectScope(SCOPES[(i + d + SCOPES.length) % SCOPES.length].id).then(() => body.querySelector<HTMLElement>('.lb-tab[aria-selected="true"]')?.focus());
  }

  async function reflogView(online: typeof import("./online")): Promise<HTMLElement[]> {
    const attempts = await online.fetchHistory(grid.id);
    const lead = h("p", { class: "lb-sub" }, "Tous tes essais sont gardés. Le classement de la grille retient le premier, ton record reste visible ici.");
    if (!attempts.length) return [lead, h("p", { class: "lb-sub" }, "Aucun essai pour cette grille.")];
    const items = reflog(attempts).map(({ index, attempt: a, tags }) =>
      h(
        "li",
        { class: `lb-row lb-ref${index === 0 ? " me" : ""}` },
        h(
          "span",
          { class: "lb-name" },
          `HEAD@{${index}} ${a.isDuel ? "Duel" : `Essai ${a.attempt}`}`,
          ...tags.map((t) => h("span", { class: `lb-tag ${t === "classé" ? "rk" : t === "record" ? "pb" : "du"}` }, t)),
          a.pending ? h("span", { class: "lb-tag wait" }, "en attente") : null,
          h("br"),
          h("span", { class: "lb-mu" }, `${fmtTime(a.durationMs)} · merge final ${a.mysteryMs === null ? "—" : fmtTime(a.mysteryMs)}`),
        ),
        h("span", { class: "lb-v" }, fmtNumber(a.score)),
      ),
    );
    return [lead, h("ol", { class: "lb-log", "aria-label": "Historique des essais" }, ...items)];
  }

  document.body.append(dialog);
  dialog.showModal();
  void paint();
  return dialog;
}

/** Ouverture : la place décompte du total jusqu'au rang du joueur (0,9 s) et la barre se remplit (1 s). Mouvement réduit : tout est déjà à sa place. */
function playIn(root: HTMLElement) {
  const bars = root.querySelectorAll<HTMLElement>(".lb-chase .bar i");
  const fill = () => bars.forEach((i) => (i.style.width = `${i.dataset.w}%`));
  if (reducedMotion()) return;
  bars.forEach((i) => {
    i.style.transition = "none";
    i.style.width = "0";
    i.getBoundingClientRect();
    i.style.transition = "";
  });
  requestAnimationFrame(() => requestAnimationFrame(fill));
  const cnt = root.querySelector<HTMLElement>(".lb-cnt");
  if (!cnt) return;
  const rank = Number(cnt.dataset.rank), total = Number(cnt.dataset.total);
  const t0 = performance.now();
  const step = (t: number) => {
    const k = Math.min(1, (t - t0) / 900);
    cnt.textContent = String(Math.round(total - (total - rank) * (1 - (1 - k) ** 3)));
    if (k < 1 && cnt.isConnected) requestAnimationFrame(step);
  };
  cnt.textContent = String(total);
  requestAnimationFrame(step);
}

/** Rebase : la ligne du joueur remonte de quelques rangs ; sans animation avec le mouvement réduit (les lignes changent d'un coup). */
function slideUp(row: HTMLElement | null, beaten: number) {
  if (!row || reducedMotion() || typeof row.animate !== "function") return;
  row.classList.add("lb-rebase");
  const from = Math.min(beaten, 5) * ROW;
  row.animate([{ transform: `translateY(${from}px)` }, { transform: "translateY(0)" }], { duration: 650, easing: "cubic-bezier(.3,1.3,.5,1)" }).finished.then(
    () => row.classList.remove("lb-rebase"),
    () => row.classList.remove("lb-rebase"),
  );
}
