// #370 Classement face-à-face : un seul écran, sans onglets, avec les adversaires de duel (« git log --duels »).
// Tout vient des duels déjà joués (duel_opponents). Chargé à la demande : le client en ligne ne part qu'à l'ouverture.
import { signedIn } from "./syncstate";
import { ALL_GRIDS, THEMES } from "./config";
import { h } from "./dom";
import { reducedMotion } from "./fx";
import { fmtNumber } from "./runcore";
import { duelButton } from "./duel";
import { octicon, type Octicon } from "./octicons";
import { DUEL_PAGE, diffSquares, lastFive, opponentHint, opponentLabel, relativeDay, shortHash, sortOpponents, sumOpponents, visibleDuels, type DuelRes, type Opponent, draws, moreLabel } from "./rankcore";

export interface LeaderboardOptions {
  /** Identifiant d'envoi du run qui vient d'être joué : sert à « Revanche · Défier … » et à « Défier un ami » (lien de duel). */
  clientId?: string;
  /** Score du run qui vient d'être joué (écran de fin) : « Défier un ami · 2 480 pts » quand aucun duel n'existe encore. */
  score?: number;
}

const GLYPH: Record<DuelRes, string> = { w: "✓", l: "✗", d: "=" };
const RES_LABEL: Record<DuelRes, string> = { w: "Victoire", l: "Défaite", d: "Égalité" };
const ico = (name: Octicon, cls = "oc") => h("span", { class: cls, "aria-hidden": "true", html: octicon(name) });

/** #406 ✓ Verified : joueur connecté avec Google ou GitHub (jamais lequel). */
const verified = (on: boolean | undefined) => (on ? h("span", { class: "lb-ok", title: "Connecté avec Google ou GitHub" }, "✓ Verified") : null);

const gridLabel = (id: string) => {
  const g = ALL_GRIDS.find((x) => x.id === id);
  return g ? `${THEMES.find((t) => t.id === g.theme)?.short ?? g.theme} · niveau ${g.level} · grille ${g.grid ?? 1}` : id;
};

export function openLeaderboard(opts: LeaderboardOptions = {}) {
  let friend = ""; // pseudo#tag de l'adversaire ouvert (détail), vide sur la liste
  let pages = 1; // détail : 10 duels, puis 10 de plus
  let run = 0; // une réponse tardive d'un ancien affichage est ignorée
  let loaded: Opponent[] | null = null; // chargés une fois : détail et pagination ne rappellent pas le serveur

  const title = h("h2", { id: "lb-title" });
  const cmd = h("span", { class: "lb-cmd" });
  const body = h("div", { class: "lb-body" });
  const back = () => {
    if (friend) {
      friend = "";
      pages = 1;
      void paint();
    } else dialog.close();
  };
  const dialog = h(
    "dialog",
    { class: "lb", "aria-labelledby": "lb-title" },
    h("div", { class: "lb-top" }, h("button", { type: "button", class: "lb-back", "aria-label": "Retour", onclick: back }, "←"), h("div", { class: "lb-ttl" }, title, cmd)),
    body,
  );
  dialog.addEventListener("close", () => dialog.remove());

  const setTitle = (t: string | (string | HTMLElement)[], c: string) => {
    title.replaceChildren(...(typeof t === "string" ? [t] : t));
    cmd.textContent = c;
  };

  async function paint() {
    const mine = ++run;
    body.replaceChildren(h("div", { class: "lb-status", role: "status" }, h("p", {}, "Chargement…")));
    if (!friend) setTitle([ico("git-compare"), "Classement"], "git log --duels");
    try {
      const online = await import("./online");
      const list = loaded ?? sortOpponents(await online.fetchDuelOpponents());
      if (mine !== run) return;
      loaded = list;
      const o = friend ? list.find((x) => `${x.pseudo}#${x.tag}` === friend) : undefined;
      if (!o) friend = "";
      if (o) {
        setTitle(`toi ⇄ ${friend}`, `git log toi..${friend}`);
        body.replaceChildren(...friendView(o));
      } else {
        setTitle([ico("git-compare"), "Classement"], "git log --duels");
        body.replaceChildren(...(list.length ? listView(list) : emptyView()));
      }
      playIn(body);
    } catch {
      if (mine === run) body.replaceChildren(offlineView());
    }
  }

  const rematch = (handle: string, out: HTMLElement) =>
    h("button", { type: "button", class: "btn primary lb-rematch", onclick: () => void import("./duel").then((m) => m.shareDuel(opts.clientId!, out)) }, ico("git-compare"), ` Revanche · Défier ${handle}`);

  /** Hors ligne : le classement des duels a besoin du serveur. */
  function offlineView() {
    return h(
      "div",
      { class: "lb-empty", role: "status" },
      ico("cloud-offline", "oc big"),
      h("p", { class: "lb-cmd err" }, "fatal: unable to access remote"),
      h("p", {}, "Pas de réseau : le classement des duels a besoin d'une connexion."),
      h("button", { type: "button", class: "btn lb-retry", onclick: () => ((loaded = null), void paint()) }, ico("sync"), " Réessayer"),
    );
  }

  /** Aucun duel : invitation à défier, depuis l'écran de fin seulement (il faut un run à partager). */
  function emptyView() {
    const out = h("p", { class: "lb-sub", role: "status" });
    const challenge = opts.clientId && opts.score !== undefined ? duelButton({ clientId: opts.clientId, score: opts.score, out }) : null;
    return [
      h(
        "div",
        { class: "lb-empty" },
        ico("people", "oc big"),
        h("p", { class: "lb-cmd" }, h("b", {}, "0 duel"), " · rien à comparer"),
        h("p", {}, challenge ? "Défie quelqu'un sur la grille que tu viens de finir : son score apparaîtra ici face au tien." : "Finis une grille, puis défie quelqu'un : son score apparaîtra ici face au tien."),
        challenge,
        out,
      ),
    ];
  }

  /** Bilan diffstat puis une ligne par adversaire, les plus serrés d'abord. */
  function listView(list: Opponent[]): HTMLElement[] {
    const { wins, losses } = sumOpponents(list);
    const sq = diffSquares(wins, losses);
    const squares = h("span", { class: "lb-ds", "aria-hidden": "true" }, ...Array.from({ length: 5 }, (_, i) => h("i", { class: i < sq.w ? "a" : i < sq.w + sq.l ? "r" : "", style: `--i:${i}` })));
    const n = list.length;
    const summary = h(
      "div",
      { class: "lb-bil", role: "group", "aria-label": `Bilan : ${wins} victoire${wins > 1 ? "s" : ""}, ${losses} défaite${losses > 1 ? "s" : ""}, ${n} adversaire${n > 1 ? "s" : ""}` },
      h("span", { class: "p", "aria-hidden": "true" }, `+${wins}`),
      h("span", { class: "m", "aria-hidden": "true" }, `−${losses}`),
      squares,
      h("span", { class: "mu", "aria-hidden": "true" }, `${n} adversaire${n > 1 ? "s" : ""}`, h("br"), "le plus serré d'abord"),
    );
    const rows = list.map((o, i) => {
      const hint = opponentHint(o);
      const handle = `${o.pseudo}#${o.tag}`;
      return h(
        "button",
        {
          type: "button",
          class: `lb-rv${o.wins <= o.losses ? " hot" : ""}`,
          style: `--r:${i}`,
          "aria-label": opponentLabel(o),
          onclick: () => ((friend = handle), (pages = 1), void paint()),
        },
        h("span", { class: "av", "aria-hidden": "true" }, o.pseudo.slice(0, 1).toUpperCase()),
        h("span", { class: "who", "aria-hidden": "true" }, h("span", { class: "nm" }, handle, verified(o.verified)), graph(lastFive(o), i)),
        h("span", { class: "wl", "aria-hidden": "true" }, h("b", {}, ...score(o)), hint ? h("span", { class: "lb-tag" }, hint) : null),
      );
    });
    return [summary, ...rows];
  }

  /** « +3 −2 », avec « =1 » pour les nuls ; des nuls seuls n'affichent pas « +0 −0 ». */
  const score = (o: Opponent): (string | HTMLElement)[] => {
    const d = draws(o);
    const tie = d ? h("span", { class: "d" }, `=${d}`) : null;
    if (tie && !o.wins && !o.losses) return [tie];
    return [h("span", { class: "w" }, `+${o.wins}`), " ", h("span", { class: "l" }, `−${o.losses}`), ...(tie ? [" ", tie] : [])];
  };

  /** Mini graphe git : un trait et des commits ✓ / ✗ / = (jamais la couleur seule). */
  const graph = (last: DuelRes[], row: number) =>
    h("span", { class: "lb-gr", style: `--r:${row}` }, ...last.map((r, i) => h("i", { class: `${r}${i === last.length - 1 ? " new" : ""}`, style: `--i:${i}` }, GLYPH[r])));

  /** Détail d'un adversaire : toi ⇄ lui, le log des 10 derniers duels (puis 10 de plus) et la revanche. */
  function friendView(o: Opponent): HTMLElement[] {
    const handle = `${o.pseudo}#${o.tag}`;
    const out = h("p", { class: "lb-sub", role: "status" });
    const vs = h(
      "div",
      { class: "lb-vs", role: "group", "aria-label": `Toi${signedIn() ? ", compte vérifié" : ""} ${o.wins}, ${handle}${o.verified ? ", compte vérifié" : ""} ${o.losses}` },
      h("div", {}, h("span", { class: "nm" }, "toi", verified(signedIn())), h("span", { class: "n w" }, String(o.wins))),
      ico("git-compare", "oc mid"),
      h("div", {}, h("span", { class: "nm" }, handle, verified(o.verified)), h("span", { class: "n l" }, String(o.losses))),
    );
    const shown = visibleDuels(o.duels.length, pages);
    const lines = o.duels.slice(0, shown).map((d, i) =>
      h(
        "li",
        { class: "lb-du", style: `--i:${i % DUEL_PAGE}` },
        h("span", { class: `r ${d.res}`, role: "img", "aria-label": RES_LABEL[d.res] }, GLYPH[d.res]),
        h("span", {}, h("span", { class: "hash" }, shortHash(d)), ` ${gridLabel(d.gridId)}`, h("br"), h("span", { class: "lb-mu" }, `${fmtNumber(d.mine)} vs ${fmtNumber(d.theirs)}`)),
        h("span", { class: "lb-mu" }, relativeDay(d.at)),
      ),
    );
    const left = o.duels.length - shown;
    const more =
      left > 0
        ? h("button", { type: "button", class: "lb-link", onclick: () => (pages++, void paint()) }, moreLabel(left))
        : null;
    return [vs, h("ul", { class: "lb-duels", "aria-label": `Duels contre ${handle}` }, ...lines), more, opts.clientId ? rematch(handle, out) : null, out].filter(Boolean) as HTMLElement[];
  }

  document.body.append(dialog);
  dialog.showModal();
  void paint();
  return dialog;
}

/** Ouverture (≈ 1 s) : les animations sont en CSS (`.lb-anim`) ; avec le mouvement réduit tout est déjà à sa place. */
function playIn(root: HTMLElement) {
  root.classList.toggle("lb-anim", !reducedMotion());
}
