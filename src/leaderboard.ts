// #347 Classement d'une grille (git log --rank) et historique des essais (git reflog · grille N).
// Chargé à la demande depuis l'écran de fin : le client en ligne ne part qu'à l'ouverture.
import { THEMES } from "./config";
import { h } from "./dom";
import { reducedMotion } from "./fx";
import { duelValue, fmtSigned } from "./duelcore";
import { fmtMetric, fmtTime, fmtNumber, METRICS, SCOPES, reflog, scopeSub, type Metric, type Scope } from "./runcore";
import { loadRunQueue } from "./storage";
import type { Grid } from "./types";

export interface LeaderboardOptions {
  /** Joueurs doublés par ce premier essai : la ligne du joueur remonte (rebase) à l'ouverture. */
  rebase?: number;
  view?: "rank" | "reflog";
}

/** Hauteur d'une ligne (44 px) : la ligne du joueur part de plus bas et remonte. */
const ROW = 44;

export function openLeaderboard(grid: Grid, opts: LeaderboardOptions = {}) {
  const theme = THEMES.find((t) => t.id === grid.theme);
  const where = `${theme?.short ?? grid.theme} · grille ${grid.grid ?? 1}`;
  let view = opts.view ?? "rank";
  let metric: Metric = "score";
  let scope: Scope = "grid";
  let rebase = opts.rebase ?? 0;
  let run = 0; // une réponse tardive d'un ancien affichage est ignorée

  const title = h("h2", { id: "lb-title" });
  const body = h("div", { class: "lb-body" });
  const switchBtn = h("button", { type: "button", class: "btn lb-switch" });
  const dialog = h(
    "dialog",
    { class: "end lb", "aria-labelledby": "lb-title" },
    h("div", { class: "lb-top" }, h("button", { type: "button", class: "lb-back", "aria-label": "Retour", onclick: () => dialog.close() }, "←"), title),
    body,
    h("div", { class: "lb-foot" }, switchBtn),
  );
  dialog.addEventListener("close", () => dialog.remove());
  switchBtn.addEventListener("click", () => {
    view = view === "rank" ? "reflog" : "rank";
    paint();
  });

  const status = (text: string, retry = false) =>
    h("div", { class: "lb-status", role: "status" }, h("p", {}, text), retry ? h("button", { type: "button", class: "btn", onclick: paint }, "Réessayer") : null);

  async function paint() {
    const mine = ++run;
    const first = rebase;
    title.textContent = view === "rank" ? "git log --rank" : `git reflog · ${where}`;
    switchBtn.textContent = view === "rank" ? "Voir mon historique (git reflog)" : "Voir le classement (git log)";
    body.replaceChildren(status("Chargement…"));
    try {
      const online = await import("./online");
      const next = view === "rank" ? await rankView(online) : await reflogView(online);
      if (mine !== run) return;
      body.replaceChildren(...next);
      if (view === "rank" && first > 0 && metric === "score" && scope === "grid") {
        rebase = 0;
        slideUp(body.querySelector<HTMLElement>(".lb-row.me"), first);
      }
    } catch {
      if (mine === run) body.replaceChildren(status("Classement indisponible pour l'instant. Vérifie ta connexion, puis réessaie.", true));
    }
  }

  async function rankView(online: typeof import("./online")): Promise<HTMLElement[]> {
    if (scope === "duels") return duelsView(online);
    const rows = scope === "grid" ? await online.fetchLeaderboard(grid.id, metric) : await online.fetchScope(scope === "branch" ? grid.theme : null, metric);
    const tabs = scopeTabs();
    const chips = h(
      "div",
      { class: "lb-chips", role: "group", "aria-label": "Classer par" },
      ...METRICS.map((m) =>
        h("button", { type: "button", class: "lb-chip", "aria-pressed": String(m.id === metric), onclick: () => ((metric = m.id), paint()) }, m.label),
      ),
    );
    const waiting = loadRunQueue().some((r) => r.gridId === grid.id);
    const note = waiting ? h("p", { class: "lb-sub" }, "Ton dernier essai sera envoyé au retour du réseau.") : null;
    if (!rows.length)
      return [tabs, chips, h("p", { class: "lb-sub" }, scope === "grid" ? "Personne n'a encore classé cette grille. Sois le premier·ère !" : "Personne n'est encore classé ici. Sois le premier·ère !"), note ?? ""].filter(Boolean) as HTMLElement[];
    const sub = h("p", { class: "lb-sub" }, scopeSub(scope, { where, branch: theme?.short ?? grid.theme, grids: rows[0].gridsTotal ?? 0, players: rows[0].total, metric }));
    const items: HTMLElement[] = [];
    rows.forEach((r, i) => {
      // Le joueur est plus bas que la liste : une ligne de coupure avant la sienne
      if (r.isMe && i > 0 && r.rank > rows[i - 1].rank + 1) items.push(h("li", { class: "lb-row gap", "aria-hidden": "true" }, h("span", {}), h("span", {}, "⋮ plus bas")));
      items.push(
        h(
          "li",
          { class: `lb-row${r.isMe ? " me" : ""}${r.rank === 1 ? " p1" : ""}` },
          h("span", { class: "lb-dot", "aria-hidden": "true" }),
          h("span", { class: "lb-rk" }, `#${r.rank}`),
          h("span", { class: "lb-name" }, h("span", { class: "lb-hash" }, r.hash), `${r.pseudo}#${r.tag}`, r.isMe ? h("span", { class: "lb-you" }, " (toi)") : null),
          h("span", { class: "lb-v" }, fmtMetric(metric, r.value)),
        ),
      );
    });
    return [tabs, chips, sub, h("ol", { class: "lb-log", "aria-label": scope === "grid" ? "Classement" : `Classement ${scope === "branch" ? "de la branche" : "général"}` }, ...items), note ?? ""].filter(Boolean) as HTMLElement[];
  }

  const scopeTabs = () =>
    h(
      "div",
      { class: "lb-tabs", role: "tablist", "aria-label": "Périmètre du classement" },
      ...SCOPES.map((t) =>
        h("button", { type: "button", role: "tab", class: "lb-tab", "aria-selected": String(t.id === scope), tabindex: t.id === scope ? "0" : "-1", onclick: () => ((scope = t.id), paint()), onkeydown: tabKeys as EventListener }, t.label),
      ),
    );

  /** #350 Onglet Duels : victoires, puis écart cumulé ; les pastilles de métrique n'ont pas de sens ici (masquées). */
  async function duelsView(online: typeof import("./online")): Promise<HTMLElement[]> {
    const [rows, mine] = await Promise.all([online.fetchDuelBoard(), online.fetchDuelSummary()]);
    const tabs = scopeTabs();
    if (!rows.length)
      return [tabs, h("p", { class: "lb-sub" }, "Aucun duel joué pour l'instant. Défie un·e ami·e avec « Défier un ami » à la fin d'une grille.")];
    const tiles = mine
      ? h(
          "div",
          { class: "lb-bil", role: "group", "aria-label": "Ton bilan de duels" },
          h("div", { class: "g" }, h("b", {}, String(mine.wins)), "victoires"),
          h("div", {}, h("b", {}, String(mine.losses)), "défaites"),
          h("div", { class: mine.gap > 0 ? "g" : mine.gap < 0 ? "r" : "" }, h("b", {}, fmtSigned(mine.gap)), "écart cumulé"),
        )
      : null;
    const sub = h("p", { class: "lb-sub" }, scopeSub("duels", { where, branch: "", grids: 0, players: rows[0].total, metric }));
    const items: HTMLElement[] = [];
    rows.forEach((r, i) => {
      if (r.isMe && i > 0 && r.rank > rows[i - 1].rank + 1) items.push(h("li", { class: "lb-row gap", "aria-hidden": "true" }, h("span", {}), h("span", {}, "⋮ plus bas")));
      items.push(
        h(
          "li",
          { class: `lb-row${r.isMe ? " me" : ""}${r.rank === 1 ? " p1" : ""}` },
          h("span", { class: "lb-dot", "aria-hidden": "true" }),
          h("span", { class: "lb-rk" }, `#${r.rank}`),
          h("span", { class: "lb-name" }, h("span", { class: "lb-hash" }, r.hash), `${r.pseudo}#${r.tag}`, r.isMe ? h("span", { class: "lb-you" }, " (toi)") : null),
          h("span", { class: "lb-v" }, duelValue(r.wins, r.gap)),
        ),
      );
    });
    return [tabs, sub, h("ol", { class: "lb-log", "aria-label": "Classement des duels" }, ...items), ...(tiles ? [tiles] : [])];
  }

  /** Flèches gauche/droite entre les onglets (rôle tablist). */
  function tabKeys(e: KeyboardEvent) {
    const d = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
    if (!d) return;
    e.preventDefault();
    const i = SCOPES.findIndex((t) => t.id === scope);
    scope = SCOPES[(i + d + SCOPES.length) % SCOPES.length].id;
    void paint().then(() => body.querySelector<HTMLElement>('.lb-tab[aria-selected="true"]')?.focus());
  }

  async function reflogView(online: typeof import("./online")): Promise<HTMLElement[]> {
    const attempts = await online.fetchHistory(grid.id);
    const intro = h("p", { class: "lb-sub" }, "Tous tes essais sont gardés. Le classement de la grille retient le premier, ton record reste visible ici.");
    if (!attempts.length) return [intro, h("p", { class: "lb-sub" }, "Aucun essai pour cette grille.")];
    const items = reflog(attempts).map(({ index, attempt: a, tags }) =>
      h(
        "li",
        { class: `lb-row lb-ref${index === 0 ? " me" : ""}` },
        h("span", { class: "lb-dot", "aria-hidden": "true" }),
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
    return [intro, h("ol", { class: "lb-log", "aria-label": "Historique des essais" }, ...items)];
  }

  document.body.append(dialog);
  dialog.showModal();
  void paint();
  return dialog;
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
