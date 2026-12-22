// #405 « Sauvegarder ma progression » : bouton de la barre du haut, carte de l'accueil, feuille de connexion,
// étiquette origin du git graph, messages courts. Jamais pendant une grille ni sur l'écran de fin.
// Le client en ligne n'est chargé qu'au moment d'une connexion ou d'une synchro (import()).
import { h } from "./dom";
import { IS_DEVELOP } from "./env";
import { reducedMotion } from "./fx";
import { posKey, type HeadPos } from "./headcore";
import type { Provider, SignInResult } from "./online";
import { cardDots, gridsText, later, pendingGrids, showButton, showCard } from "./savecardcore";
import { loadProgress, loadRunQueue } from "./storage";
import { SYNC_CHANGE, loadSync, readJson, saveSync, sessionExpired, signedIn } from "./syncstate";

const LABEL = "Sauvegarder ma progression";
const DONE = "Progression sauvegardée";
const OFFLINE = "Hors ligne · envoi au retour du réseau";
/** Le ✓ reste dans la barre, et la carte « git push » dans l'accueil, avant de disparaître. */
const DONE_MS = 3400;
const PUSH_MS = 3600;

const CLOUD =
  '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M7 18a4.5 4.5 0 0 1-.6-9A6 6 0 0 1 18 8.5a4.7 4.7 0 0 1 0 9.5"/><path d="M12 21v-9m-3.5 3.5L12 12l3.5 3.5"/></svg>';
const CLOUD_DOWN = CLOUD.replace("M12 21v-9m-3.5 3.5L12 12l3.5 3.5", "M12 12v9m-3.5-3.5L12 21l3.5-3.5");
const cloud = () => h("span", { class: "sv-ic", "aria-hidden": "true", html: CLOUD });
const GOOGLE =
  '<svg viewBox="0 0 48 48" aria-hidden="true" focusable="false"><path fill="#EA4335" d="M24 9.5c3.5 0 6.7 1.2 9.2 3.6l6.9-6.9C35.9 2.4 30.5 0 24 0 14.6 0 6.5 5.4 2.6 13.2l8 6.2C12.4 13.7 17.7 9.5 24 9.5z"/><path fill="#4285F4" d="M47 24.6c0-1.6-.2-3.1-.4-4.6H24v9h12.9c-.6 3-2.3 5.5-4.8 7.2l7.7 6C44.4 38 47 31.8 47 24.6z"/><path fill="#FBBC05" d="M10.5 28.6c-.5-1.5-.8-3-.8-4.6s.3-3.1.8-4.6l-8-6.2C.9 16.5 0 20.1 0 24s.9 7.5 2.6 10.8l7.9-6.2z"/><path fill="#34A853" d="M24 48c6.5 0 11.9-2.1 15.9-5.8l-7.7-6c-2.2 1.5-4.9 2.3-8.2 2.3-6.3 0-11.6-4.2-13.5-9.9l-8 6.2C6.5 42.6 14.6 48 24 48z"/></svg>';
const GITHUB =
  '<svg viewBox="0 0 16 16" fill="currentColor" aria-hidden="true" focusable="false"><path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27s1.36.09 2 .27c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8z"/></svg>';
export const NAMES: Record<Provider, string> = { google: "Google", github: "GitHub" };
const ICONS: Record<Provider, string> = { google: GOOGLE, github: GITHUB };
/** Google n'est configuré que sur le projet Supabase de production. */
export const PROVIDERS: Provider[] = IS_DEVELOP ? ["github"] : ["google", "github"];

/** Où en est la connexion lancée sur cet appareil : rien, retour en cours, tout juste sauvegardée, ou récupérée (#406). */
let phase: "idle" | "connecting" | "saved" | "pulled" = "idle";
let redraw = () => {};

const grids = () => Object.keys(loadProgress()).length;
const pending = () => pendingGrids(loadProgress(), loadSync().sent);
const changed = () => document.dispatchEvent(new Event(SYNC_CHANGE));

/** Écoute l'état de la sauvegarde tant que `el` est à l'écran. */
function follow(el: HTMLElement, paint: () => void) {
  let seen = false;
  const on = () => {
    if (el.isConnected) seen = true;
    else if (seen) return document.removeEventListener(SYNC_CHANGE, on);
    paint();
  };
  document.addEventListener(SYNC_CHANGE, on);
  paint();
}

// ───────────────────────────── messages courts

/** Un message en bas de l'écran, 3,6 s. */
export function saveToast(text: string, tone: "ok" | "late" = "ok", cls = "") {
  document.querySelector(".sv-toast")?.remove();
  const t = h("p", { class: `sv-toast ${tone} ${cls}`, role: "status", "aria-live": "polite" });
  document.body.append(t);
  t.textContent = text;
  window.setTimeout(() => t.remove(), 3600);
}

/** « Hors ligne » attend que le joueur soit sorti de la grille et de l'écran de fin. */
let offlineDue = false;
const inGame = () => document.querySelector("#app .game, dialog.end") !== null;
function tellOffline() {
  if (!offlineDue || inGame()) return;
  offlineDue = false;
  if (signedIn() && pending()) saveToast(OFFLINE, "late");
}

// ───────────────────────────── synchro

/** Récupère et envoie si le joueur est connecté. `fetch` faux : envoi seul, après une grille. */
export function requestSync(fetch = true): Promise<boolean> {
  // Un incident en cours est relu par son numéro : la synchro attend la fin
  if (!signedIn() || location.hash.startsWith("#/hotfix/")) return Promise.resolve(false);
  const before = pending();
  return import("./sync")
    .then((m) => m.sync(fetch))
    .then(
      (r) => {
        if (r.changed) redraw();
        offlineDue = !r.ok && before > 0;
        tellOffline();
        return r.ok;
      },
      () => false,
    );
}

/** Retour de Google ou GitHub (ou ouverture du jeu) : à appeler avant le premier écran. */
export function startSave(onChange: () => void): Promise<void> {
  redraw = onChange;
  window.addEventListener("online", () => void requestSync());
  let fetched = Date.now();
  document.addEventListener("visibilitychange", () => {
    // Page quittée : envoi de ce qui reste ; retour après 5 min : un autre appareil a pu jouer
    if (document.visibilityState === "hidden") void requestSync(false);
    else if (Date.now() - fetched > 5 * 60_000) {
      fetched = Date.now();
      void requestSync();
    }
  });

  const pendingAuth = readJson<{ hash?: string } | null>("auth-pending:v1", null);
  const query = new URLSearchParams(location.search);
  const params = query.has("code") || query.has("error") ? query : new URLSearchParams(location.hash.slice(1));
  if (!pendingAuth || !(params.has("code") || params.has("error"))) {
    // #406 Rechargé avant d'avoir répondu « Fusionner » ou non : la question revient
    if (!readJson("auth-join:v1", null)) return requestSync().then(() => undefined);
    return connect(() => join());
  }
  // Adresse nettoyée tout de suite : ni code ni erreur dans l'historique, et le joueur retrouve son écran
  history.replaceState(null, "", location.pathname + (pendingAuth.hash ?? ""));
  return connect(async () => {
    const r = await import("./online").then((m) => m.finishSignIn(params));
    if (!r) return;
    if (r.ok) return r.join ? join() : saved();
    phase = "idle";
    // L'identité appartient à un autre joueur : ce compte a déjà une sauvegarde, on propose de la retrouver
    if (r.why === "taken") openSaveSheet(r.provider);
    else saveToast(whyNot(r), "late");
  });
}

/** Le bouton de la barre dit « Connexion… » pendant `work` ; rien n'est perdu si elle échoue. */
function connect(work: () => Promise<void>): Promise<void> {
  phase = "connecting";
  return work()
    .catch(() => {})
    .then(() => {
      if (phase === "connecting") phase = "idle";
      changed();
    });
}

/** Connecté : envoie la progression, puis ✓ dans la barre (et la carte « git push » si elle était là). */
async function saved(as: "saved" | "pulled" = "saved") {
  if (!(await requestSync())) return saveToast("Connecté. L'envoi repartira tout seul.", "late");
  phase = as;
  window.setTimeout(() => {
    phase = "idle";
    changed();
  }, DONE_MS);
  if (as === "saved") saveToast(`✓ ${gridsText(grids())} sauvegardée${grids() > 1 ? "s" : ""}`, "ok", "phone");
}

/** #406 Un autre compte que celui de l'appareil : fusionner, garder le compte, ou annuler (savejoin.ts). */
async function join() {
  const m = await import("./savejoin");
  const how = await m.join();
  if (!how) return;
  // Sans changement, l'accueil derrière la fenêtre n'aurait pas été redessiné (« Garder seulement mon compte »)
  redraw();
  await saved(how === "saved" ? "saved" : "pulled");
  changed();
  if (how === "saved" || !signedIn()) return;
  // Une ligne qui s'efface seule, sur l'accueil
  if (location.hash && location.hash !== "#/") location.hash = "#/";
  saveToast(how === "pulled" ? "$ git pull ✓ Progression récupérée" : "Already up to date.", "ok", "git");
}

function whyNot(r: Extract<SignInResult, { ok: false }>): string {
  const p = NAMES[r.provider];
  if (r.why === "cancelled") return "Connexion annulée. Rien n'a changé.";
  return `Connexion à ${p} impossible pour le moment.`;
}

// ───────────────────────────── barre du haut, menu, réglages

/** Ce que disent le menu de l'avatar et les Réglages. */
export function saveStatus(): { label: string; right?: string; tone: "todo" | "ok" | "late" } {
  if (!signedIn()) return { label: LABEL, tone: "todo" };
  const st = loadSync();
  const n = pending();
  if (st.outdated) return { label: "Mets le jeu à jour pour sauvegarder", tone: "late" };
  if (n || !st.sig) return { label: n ? `↑ ${gridsText(n)} à envoyer` : "↑ Progression à envoyer", right: navigator.onLine ? undefined : "hors ligne", tone: "late" };
  return { label: `✓ ${DONE}`, right: "up to date", tone: "ok" };
}

/** Bouton de la barre, à gauche de la capsule son | profil ; vide une fois connecté. */
export function saveSlot(): HTMLElement {
  const slot = h("div", { class: "sv-slot" });
  const status = h("span", { class: "sv-status", role: "status" });
  slot.append(status);
  let shown = "";
  follow(slot, () => {
    const what = phase === "saved" || phase === "pulled" ? "ok" : phase === "connecting" ? "wait" : showButton(signedIn()) ? "todo" : "";
    if (what === shown) return;
    shown = what;
    slot.querySelector(".sv-btn")?.remove();
    status.replaceChildren();
    if (what === "ok") status.append(h("span", { class: "sv-ok" }, "✓", h("span", { class: "sv-lab" }, ` ${DONE}`)));
    else if (what === "wait") status.append(h("span", { class: "sv-wait" }, cloud(), h("span", { class: "sv-lab" }, "Connexion…")));
    else if (what === "todo") slot.append(h("button", { class: "sv-btn", type: "button", "aria-label": LABEL, "aria-haspopup": "dialog", onclick: () => openSaveSheet() }, cloud(), h("span", { class: "sv-lab" }, LABEL)));
  });
  requestAnimationFrame(tellOffline);
  return slot;
}

/** Réglages · données en ligne : la même ligne que le menu. */
export function saveRow(): HTMLElement {
  const row = h("div", { class: "pf-set sv-row" });
  follow(row, () => {
    const st = saveStatus();
    const right =
      st.tone === "todo"
        ? h("button", { class: "btn", type: "button", "aria-haspopup": "dialog", onclick: () => openSaveSheet() }, LABEL)
        : h("span", { class: `sv-state ${st.tone}`, role: "status" }, st.label);
    row.replaceChildren(h("div", {}, "Sauvegarde", h("small", {}, st.tone === "todo" ? "Facultative, avec Google ou GitHub" : "Retrouve ta progression sur tous tes appareils")), right);
  });
  return row;
}

// ───────────────────────────── feuille de connexion

/**
 * Fenêtre du jeu de sauvegarde : en bas sur téléphone, centrée sur ordinateur. Échap ou un appui sur le fond la ferme ;
 * `onClose` part à chaque fermeture et le focus revient d'où il venait. `data-busy` : une réponse est en route, elle reste ouverte.
 */
export function saveDialog(title: string, onClose: () => void, ...body: (HTMLElement | null)[]): HTMLDialogElement {
  const opener = document.activeElement as HTMLElement | null;
  const dialog = h("dialog", { class: "sv-sheet", "aria-labelledby": "sv-t", "aria-describedby": "sv-d" }, h("h2", { id: "sv-t" }, title), ...body) as HTMLDialogElement;
  dialog.addEventListener("click", (e) => {
    if (e.target === dialog && !dialog.dataset.busy) dialog.close();
  });
  dialog.addEventListener("cancel", (e) => {
    if (dialog.dataset.busy) e.preventDefault();
  });
  dialog.addEventListener("close", () => {
    dialog.remove();
    onClose();
    if (!document.querySelector("dialog[open]")) (opener?.isConnected ? opener : document.querySelector<HTMLElement>(".ab-me, .ab-av"))?.focus({ preventScroll: true });
  });
  document.body.append(dialog);
  dialog.showModal();
  return dialog;
}

let sheet: HTMLDialogElement | null = null;

/**
 * Choix du compte, ouvert par un appui du joueur. `existing` : retrouver une sauvegarde faite ailleurs (#406) ;
 * un fournisseur : la connexion qu'il vient de lancer a répondu que ce compte en a déjà une.
 */
export function openSaveSheet(existing: boolean | Provider = false) {
  if (sheet) return;
  const taken = typeof existing === "string" ? NAMES[existing] : null;
  const out = h("p", { class: "sv-out", role: "status" });
  const go = (provider: Provider) => {
    const b = h("button", { class: `sv-go ${provider}`, type: "button" }, h("span", { class: "sv-ic", "aria-hidden": "true", html: ICONS[provider] }), `Continuer avec ${NAMES[provider]}`);
    b.addEventListener("click", () => {
      buttons.forEach((x) => (x.disabled = true));
      out.textContent = `Ouverture de ${NAMES[provider]}…`;
      void import("./online")
        .then((m) => m.beginSignIn(provider, Boolean(existing)))
        .catch(() => {
          buttons.forEach((x) => (x.disabled = false));
          out.textContent = navigator.onLine ? `Connexion à ${NAMES[provider]} impossible pour le moment. Réessaie plus tard.` : "Tu es hors ligne. Réessaie au retour du réseau.";
          b.focus();
        });
    });
    return b as HTMLButtonElement;
  };
  const buttons = PROVIDERS.map(go);
  const text = existing
    ? [h("p", {}, taken ? `Ce compte ${taken} a déjà une sauvegarde. Continue avec ${taken} pour la retrouver ici.` : "Choisis le compte que tu as utilisé sur ton autre appareil.")]
    : [
        h("p", { class: "sv-cmd" }, h("span", {}, "$"), " git remote add origin"),
        sessionExpired() ? h("p", {}, "Ta session a expiré. Reconnecte-toi pour continuer à sauvegarder.") : null,
        h("p", {}, "Retrouve tes grilles, tes notions et ton grade sur tous tes appareils."),
      ];
  sheet = saveDialog(
    existing ? "Retrouver ta progression" : LABEL,
    () => {
      if (!document.querySelector("dialog.sv-sheet")) sheet = null;
    },
    h("div", { id: "sv-d" }, ...text),
    ...buttons,
    // #406 Seconde entrée de la même feuille : se connecter à un compte déjà sauvegardé ailleurs
    existing || sessionExpired()
      ? null
      : h(
          "button",
          {
            class: "btn sv-restore",
            type: "button",
            onclick: () => {
              sheet?.close();
              sheet = null;
              openSaveSheet(true);
            },
          },
          h("span", { class: "sv-ic", "aria-hidden": "true", html: CLOUD_DOWN }),
          "J'ai déjà une sauvegarde",
        ),
    out,
    h("p", { class: "sv-fine" }, "Ton nom et ton e-mail servent seulement à te reconnaître. Personne ne les voit dans le jeu."),
    h("button", { class: "sv-later", type: "button", onclick: () => sheet?.close() }, "Plus tard"),
  );
}

/** #406 Réglages : `Se déconnecter`, une fois tout envoyé. Vide tant que le joueur n'est pas connecté. */
export function signOutRow(): HTMLElement {
  const row = h("div", { class: "pf-set sv-signout" });
  const open = () => {
    const out = h("p", { class: "sv-out", role: "status" });
    const go = h("button", { class: "btn sv-leave", type: "button" }, "Se déconnecter") as HTMLButtonElement;
    const dialog = saveDialog("Se déconnecter ?", () => {}, h("p", { id: "sv-d" }, "Ta progression reste sur ton compte. Cet appareil repart de zéro."), out, go, h("button", { class: "sv-later", type: "button", onclick: () => dialog.close() }, "Annuler"));
    go.addEventListener("click", () => {
      go.disabled = true;
      out.textContent = "Envoi de ta progression…";
      void leave().then((why) => {
        go.disabled = false;
        out.textContent = why;
      });
    });
  };
  follow(row, () => {
    row.hidden = !signedIn();
    row.replaceChildren(...(row.hidden ? [] : [h("div", {}, "Compte", h("small", {}, "Cet appareil repart de zéro, ta sauvegarde reste")), h("button", { class: "btn", type: "button", "aria-haspopup": "dialog", onclick: open }, "Se déconnecter")]));
  });
  return row;
}

/** Envoie ce qui reste puis vide l'appareil et recharge le jeu. Renvoie pourquoi c'est impossible : rien n'a changé. */
async function leave(): Promise<string> {
  const online = await import("./online").catch(() => null);
  const doc = await import("./savedoc").catch(() => null);
  if (!online || !doc) return "Tu es hors ligne. Réessaie au retour du réseau.";
  await online.flushRuns();
  const ok = await requestSync(false);
  if (!signedIn()) return "Ta session a expiré. Reconnecte-toi avant de te déconnecter.";
  if (loadSync().outdated) return "Mets le jeu à jour avant de te déconnecter.";
  if (!ok || loadRunQueue().length) {
    const n = pending();
    return `${n ? `${gridsText(n)} pas encore envoyée${n > 1 ? "s" : ""}` : "Ta progression n'est pas encore envoyée"} : te déconnecter maintenant l${n > 1 ? "es" : "a"} perdrait. Réessaie au retour du réseau.`;
  }
  await online.closeSession();
  doc.wipeDevice();
  history.replaceState(null, "", `${location.pathname}#/`);
  location.reload();
  return "";
}

// ───────────────────────────── carte de l'accueil

/** Mini graph : les commits, HEAD, et la ligne pointillée jusqu'au nuage origin. */
function miniGraph(n: number, flying: boolean) {
  const dots = cardDots(n);
  const at = (i: number) => (dots === 1 ? 31 : 3 + (28 * i) / (dots - 1));
  return h(
    "div",
    { class: `sv-mg${flying ? " go" : ""}`, "aria-hidden": "true" },
    h("span", { class: "sv-line" }),
    h("span", { class: "sv-dash" }),
    // le plus récent part le premier, les autres suivent à 0,25 s
    ...Array.from({ length: dots }, (_, i) => h("span", { class: "sv-dot", style: `--x: ${at(i).toFixed(1)}%; --d: ${((dots - 1 - i) * 0.25).toFixed(2)}s` })),
    h("span", { class: "sv-head" }, "HEAD"),
    h("span", { class: "sv-cloud" }, cloud(), h("span", {}, "origin")),
  );
}

/** Carte `$ git status` au-dessus du git graph dès 3 grilles finies ; elle devient `$ git push` juste après la connexion. */
export function saveCard(branch: string, grade: number): HTMLElement {
  const box = h("div", { class: "sv-card-slot" });
  const chip = () => h("span", { class: "sv-chip" }, `feature/${branch}`);
  const frame = (cmd: string, ...body: (HTMLElement | null)[]) =>
    h("section", { class: "sv-card", "aria-label": LABEL }, h("div", { class: "sv-top" }, h("span", { class: "sv-cmd" }, h("span", {}, "$"), ` ${cmd}`), chip()), h("div", { class: "sv-body" }, ...body));
  // La carte était là avant la connexion : elle montre l'envoi, sinon rien n'apparaît
  const before = showCard(grids(), false, grade, loadSync().card);
  let shown = "";
  follow(box, () => {
    const what = phase === "saved" && before ? "push" : showCard(grids(), signedIn(), grade, loadSync().card) || (phase === "connecting" && before) ? "status" : "";
    const key = `${what}:${phase === "connecting"}`;
    if (shown.startsWith("push") || key === shown) return; // l'envoi se joue jusqu'au bout
    shown = key;
    const n = grids();
    if (what === "push") {
      const card = frame("git push", miniGraph(n, true), h("div", { class: "sv-log", role: "status" }, h("p", {}, `Writing objects: 100% (${n}/${n})`), h("p", { class: "ok" }, `✓ feature/${branch} → origin`)));
      card.classList.add("push");
      box.replaceChildren(card);
      window.setTimeout(() => card.remove(), PUSH_MS);
    } else if (what === "status") {
      const save = h("button", { class: "btn primary", type: "button", "aria-haspopup": "dialog", onclick: () => openSaveSheet() }, cloud(), phase === "connecting" ? "Connexion…" : LABEL) as HTMLButtonElement;
      const no = h("button", { class: "sv-later", type: "button" }, "Plus tard") as HTMLButtonElement;
      save.disabled = no.disabled = phase === "connecting";
      no.addEventListener("click", () => {
        saveSync({ card: later(loadSync().card, grade) });
        document.querySelector<HTMLElement>(".gitgraph a, .gitgraph button")?.focus({ preventScroll: true });
      });
      box.replaceChildren(
        frame(
          "git status",
          h("p", { class: "sv-lead" }, "Ta branche a ", h("b", { class: "ours" }, `${n} commits`), " d'avance sur ", h("b", { class: "org" }, "origin"), "."),
          miniGraph(n, false),
          h("p", { class: "muted" }, `Tes ${gridsText(n)} n'existent que sur cet appareil.`),
          h("div", { class: "sv-acts" }, save, no),
        ),
      );
    } else box.replaceChildren();
  });
  return box;
}

// ───────────────────────────── étiquette origin du git graph

/** La ligne visible la plus proche d'une grille : la grille, son niveau, sa branche, sinon le commit initial. */
function rowFor(graph: HTMLElement, pos: HeadPos | null): HTMLElement | null {
  const init = graph.querySelector<HTMLElement>(".gg-init");
  if (!pos) return init;
  const level = `[data-theme="${pos.theme}"][data-level="${pos.level}"]`;
  return (
    graph.querySelector<HTMLElement>(`a.level${level}[data-grid="${pos.grid}"]`) ??
    graph.querySelector<HTMLElement>(`button.gg-lvl${level}`) ??
    graph.querySelector<HTMLElement>(`a.level${level}`) ??
    graph.querySelector<HTMLElement>(`[data-head="${pos.theme}"] .gg-row`) ??
    init
  );
}

let originShown: string | null = null;

/**
 * Pose origin dans le git graph : sur le commit initial tant que rien n'est sauvegardé, puis sur la dernière grille envoyée.
 * Quand la position a changé depuis la dernière fois, l'étiquette glisse jusqu'à sa nouvelle ligne (1,5 s).
 */
export function placeOrigin(graph: HTMLElement, posOf: (gridId: string) => HeadPos | null) {
  const tag = h("span", { class: "gg-origin", "aria-hidden": "true" }, cloud(), "origin");
  const target = () => {
    const st = loadSync();
    const pos = signedIn() && st.origin ? posOf(st.origin) : null;
    return { key: posKey(pos), row: rowFor(graph, pos) };
  };
  const put = (row: HTMLElement) => (row.querySelector(".gg-txt") ?? row).append(tag);
  const slide = (from: DOMRect, x: boolean) => {
    const to = tag.getBoundingClientRect();
    if (reducedMotion() || !to.height || !from.height) return;
    tag.animate([{ transform: `translate(${x ? from.left - to.left : 0}px, ${from.top - to.top}px)` }, { transform: "none" }], { duration: 1500, easing: "cubic-bezier(.45, 0, .25, 1)" });
  };
  const start = target();
  const before = originShown;
  originShown = start.key;
  if (start.row) put(start.row);
  // Une grille finie depuis le dernier accueil : l'étiquette part de son ancienne ligne
  if (before !== null && before !== start.key)
    requestAnimationFrame(() => {
      const was = graph.isConnected ? rowFor(graph, posFrom(before)) : null;
      if (was) slide(was.getBoundingClientRect(), false);
    });
  follow(graph, () => {
    const now = target();
    if (now.key === originShown || !now.row || !graph.isConnected) return;
    originShown = now.key;
    const from = tag.getBoundingClientRect();
    put(now.row);
    slide(from, true);
  });
}

const posFrom = (key: string): HeadPos | null => {
  const [theme, level, grid] = key.split(":");
  return theme ? { theme, level: Number(level), grid: Number(grid) } : null;
};
