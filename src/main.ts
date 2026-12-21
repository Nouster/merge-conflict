import "./style.css";
import { ALL_GRIDS, LEVELS, THEMES, gridAt, gridsOf } from "./config";
import { h } from "./dom";
import { duelHash, parseDuelHash, type DuelLookup, type DuelResult, type Ghost } from "./duelcore";
import { duelEnd, duelHud, duelLoadingScreen, duelMessageScreen, shareDuel, shareResult } from "./duel";
import { GRID_VERSION } from "./scorecore";
import { forkIcon } from "./forkicon";
import { COMMIT, IS_DEVELOP } from "./env";
import { playIntro, shouldPlayIntro } from "./intro";
import { sound } from "./audio";
import { Game } from "./game";
import { ficheExists, fichesOf, openFiche } from "./fiche";
import { loadDefis, releaseDefis } from "./defis";
import { ctaText, gridSummary } from "./defiscore";
import { playGraphIntro } from "./ggintro";
import { gitGraph, headSpark, levelsOf, nextLevel, takeGraphDraw } from "./graph";
import { resolveHead, posKey } from "./headcore";
import { levelInfo, levelUnlocked, ringLabel, visibleGrids } from "./levelcore";
import { patchNotesBanner, patchNotesPage } from "./patchnotes";
import { ensureReadState, isNotionUnlocked } from "./notions";
import { notionsPage, saveBranch } from "./notionspage";
import { ensureStickersSeen, nextBadgeLine } from "./badges";
import { ensureGradeSeen, markGridStart, nextGradeBlock, takeVersionBump } from "./grades";
import { clearGridSave, discoverTrack, getHead, loadProgress, saveResult, setHead, takeHeadShown, takeHomeChanges } from "./storage";
import { branchName, identityNotice, profilePage, settingsPage, statsPage, stickersPage } from "./profile";
import { closeProfileMenu, homeBar, screenBar } from "./appbar";
import { muteButton } from "./mute";
import { applyPrefs } from "./settings";
import { reducedMotion } from "./fx";
import { octicon } from "./octicons";
import { ciRun } from "./endscreen";
import { checkRow } from "./checks";
import { startOffline } from "./offline";
import { installButton, startInstall } from "./install";
import { closeBubble, gameTips } from "./tips";
import { needsInit, loadOnboarding } from "./onboarding";
import { playInit, showHomeTip, takeInitHomeTip } from "./gitinit";
import { HotfixRun, graphIncidents, hotfixHome, markShown, openHotfix, syncHotfix } from "./hotfix";
import type { Grid, Result } from "./types";
import { migrateWordHistory } from "./wordhistory";
import { initSound } from "./mute";
import { loadRunQueue, queueResult } from "./runqueue";
import { rebaseMessage } from "./runcore";

const app = document.getElementById("app")!;
applyPrefs();
ensureReadState(); // #169 notions déjà débloquées avant cette version : comptées comme lues
ensureGradeSeen(); // #170 grade déjà atteint : pas de promotion rejouée
ensureStickersSeen(); // #300 stickers déjà gagnés : pas de « +N » d'un coup
initSound(); // #203 le son démarre au premier geste
migrateWordHistory(); // #176 mots déjà débloqués : une entrée d'historique au résultat inconnu
startOffline();
startInstall();
let game: Game | null = null;
let hotfix: HotfixRun | null = null;
let homeWatch = 0;

function route() {
  // #173 Quitter un hotfix en cours (retour du navigateur) : confirmation d'abord, on reste sur la partie
  if (hotfix?.active && location.hash !== hotfixHash) {
    history.pushState(null, "", hotfixHash);
    hotfix.guard();
    return;
  }
  hotfix?.destroy();
  hotfix = null;
  closeBubble(); // #174 une bulle appartient à son écran
  document.querySelector(".ib-overlay")?.remove();
  game?.destroy();
  game = null;
  window.clearInterval(homeWatch);
  closeProfileMenu(); // #239 le menu du profil ne survit pas à un changement d'écran
  const hf = location.hash.match(/^#\/hotfix\/(\d+)$/);
  // #262 #/<branche>/<niveau> (grille 1) ou #/<branche>/<niveau>/<grille>
  const m = location.hash.match(/^#\/([a-z]+)\/(\d)(?:\/(\d+))?$/);
  const grid = m ? gridAt(m[1], Number(m[2]), m[3] ? Number(m[3]) : 1) : undefined;
  const duelCode = parseDuelHash(location.hash);
  if (hf) playHotfix(Number(hf[1]));
  else if (duelCode) openDuel(duelCode);
  else if (location.hash === "#/init") init();
  else if (grid) play(grid);
  else if (location.hash === "#/notions") notions();
  else if (SCREENS[location.hash]) {
    // #300 Profil, Stickers, Stats, Réglages : un écran court chacun, depuis le menu de l'avatar
    const [title, page] = SCREENS[location.hash];
    sound.leaveMusic();
    document.title = `${IS_DEVELOP ? "[develop] " : ""}${title} · Merge Conflict`;
    const main = page(); // d'abord l'écran (stickers vus), puis la barre et le point de l'avatar
    app.replaceChildren(screenBar(title, muteButton()), main);
  }
  else if (location.hash === "#/patch-notes") {
    sound.leaveMusic();
    document.title = `${IS_DEVELOP ? "[develop] " : ""}Patch notes · Merge Conflict`;
    app.replaceChildren(screenBar("Patch notes", muteButton()), patchNotesPage());
  }
  else home();
  window.scrollTo(0, 0);
}

let hotfixHash = "";
let duelSeq = 0;

/** #349 Un lien de duel `#/pr/<code>` : charge le run de l'ami·e, puis ouvre la grille avec son fantôme. */
function openDuel(code: string) {
  const mine = ++duelSeq;
  document.title = `${IS_DEVELOP ? "[develop] " : ""}Duel · Merge Conflict`;
  sound.leaveMusic();
  app.replaceChildren(...duelLoadingScreen(muteButton()));
  const show = (r: DuelLookup) => {
    if (mine !== duelSeq || location.hash !== duelHash(code)) return; // le joueur est parti ailleurs entre-temps
    if (r.status !== "open") return void app.replaceChildren(screenBar("Duel", muteButton()), duelMessageScreen(r.status, r.owner, () => openDuel(code)));
    const grid = ALL_GRIDS.find((g) => g.id === r.ghost.gridId);
    if (!grid || r.ghost.version !== GRID_VERSION) return show({ status: "outdated" });
    play(grid, r.ghost);
  };
  void import("./online").then((m) => m.fetchDuel(code)).then(show, () => show({ status: "offline" }));
}

const SCREENS: Record<string, [string, () => HTMLElement]> = {
  "#/profil": ["Profil", profilePage],
  "#/stickers": ["Stickers", stickersPage],
  "#/stats": ["Stats", statsPage],
  "#/reglages": ["Réglages", settingsPage],
};

/** #173 Lance le hotfix n ; s'il n'est plus jouable (déjà joué, expiré), retour à l'accueil. */
function playHotfix(n: number) {
  document.title = `${IS_DEVELOP ? "[develop] " : ""}Incident #${n} · Merge Conflict`;
  hotfixHash = `#/hotfix/${n}`;
  sound.leaveMusic(); // #204 le Hotfix a sa propre musique
  hotfix = openHotfix(app, n);
  if (!hotfix) {
    history.replaceState(null, "", "#/");
    home();
  }
}

/** #174 git init : le tutoriel (premier lancement, ou git init --replay). */
function init() {
  document.title = `${IS_DEVELOP ? "[develop] " : ""}git init · Merge Conflict`;
  game = playInit(app);
}

function home() {
  // #174 Premier lancement : git init, après l'intro si elle se joue
  if (needsInit()) {
    if (!shouldPlayIntro()) {
      history.replaceState(null, "", "#/init");
      return init();
    }
    const html = document.documentElement;
    const mo = new MutationObserver(() => {
      if (html.classList.contains("intro-on") || shouldPlayIntro()) return;
      mo.disconnect();
      if (location.hash === "#/" || location.hash === "") location.hash = "#/init";
    });
    mo.observe(html, { attributes: true, attributeFilter: ["class"] });
  }
  document.title = `${IS_DEVELOP ? "[develop] " : ""}Merge Conflict · mots croisés pour devs`;
  sound.startMusic("home"); // #221 la piste de l'accueil, la plus calme
  const progress = loadProgress();
  // #173 Incidents de prod : ceux qui viennent de tomber, et une vérification régulière tant que l'accueil est ouvert
  const { state: hfState } = syncHotfix();
  const hf = hotfixHome(hfState);
  homeWatch = window.setInterval(() => {
    if (syncHotfix().created.length) route();
  }, 15_000);

  const hero = h(
    "header",
    { class: "hero" },
    h(
      "pre",
      { class: "markers", "aria-hidden": "true" },
      h("span", { class: "ours" }, "<<<<<<< HEAD"),
      "\n",
      h("span", { class: "sep" }, "======="),
      "\n",
      h("span", { class: "theirs" }, `>>>>>>> feature/${branchName()}`),
    ),
    h("div", { class: "hero-title" }, h("h1", {}, "Merge ", h("span", { class: "accent" }, "Conflict"))),
    tagline(),
    h("nav", { class: "homenav" }, h("a", { class: "btn", href: "#/notions" }, "📚 Notions ", h("small", { class: "muted" }, notionCount())), installButton()),
    patchNotesBanner(),
    identityNotice(),
    hf.top,
  );

  // Ordinateur : un clic sélectionne le commit et ouvre le détail ; un second clic (ou le bouton) lance le niveau.
  // Téléphone : pas de panneau, le lien lance directement le niveau.
  const wide = () => matchMedia("(min-width: 900px)").matches;
  const detail = h("aside", { class: "gg-detail", "aria-live": "polite" });
  const select = (theme: string, level: number, k = 1) => {
    const g = gridAt(theme, level, k);
    const t = THEMES.find((x) => x.id === theme);
    if (!g || !t) return;
    detail.classList.remove("hf-side");
    graph.querySelectorAll(".sel").forEach((a) => {
      a.classList.remove("sel");
      a.removeAttribute("aria-current");
    });
    const multi = gridsOf(theme, level).length > 1;
    const row = graph.querySelector<HTMLElement>(`a.level[data-theme="${theme}"][data-level="${level}"]${multi ? `[data-grid="${k}"]` : ""}`);
    row?.classList.add("sel");
    row?.setAttribute("aria-current", "true");
    selected = { theme, level, k };
    const p = progress[g.id];
    const words = [...g.words.map((w) => w.answer), g.mystery.answer];
    const unlocked = words.filter((m) => isNotionUnlocked(theme, m)).length;
    detail.style.setProperty("--c", t.color);
    const lv = levelInfo(gridsOf(theme, level).map((x) => x.id), (id) => Boolean(progress[id]));
    const levelLines = (th: string, l: number): HTMLElement[] => {
      const out: (HTMLElement | null)[] = [];
      if (!multi) return [];
      const nextInfo = gridsOf(th, l + 1).length ? levelInfo(gridsOf(th, l + 1).map((x) => x.id), (id) => Boolean(progress[id])) : null;
      out.push(
        h("p", { class: "gg-d-gauge", role: "img", "aria-label": ringLabel(lv) }, ...lv.ids.map((_, i) => h("span", { class: i < lv.done ? "on" : "" }))),
        h("p", { class: "muted small" }, `${lv.done}/${lv.total} grilles jouées`),
        nextInfo ? h("p", { class: "muted small" }, levelUnlocked(lv, nextInfo) ? `Niveau ${l + 1} débloqué` : `Niveau ${l + 1} : encore ${lv.total - lv.done} grille${lv.total - lv.done > 1 ? "s" : ""} de ce niveau`) : null,
      );
      return out.filter((x): x is HTMLElement => x !== null);
    };
    const href = k > 1 ? `#/${theme}/${level}/${k}` : `#/${theme}/${level}`;
    detail.replaceChildren(
      h("p", { class: "gg-d-ref" }, `${t.branch} · ${t.name}`),
      h("h3", {}, multi ? `Niveau ${level} · grille ${k} · ${g.title}` : `Niveau ${level} · ${g.title}`),
      h("p", { class: "gg-d-checks" }, checkRow(p?.stars ?? 0), " ", h("small", { class: "muted" }, p ? `${p.stars}/3 checks · record ${p.best} · ${p.plays} partie${p.plays > 1 ? "s" : ""}` : "pas encore joué")),
      h("p", { class: "muted small" }, LEVELS.find((l) => l.level === level)?.summary ?? ""),
      h("p", { class: "muted small" }, `${unlocked}/${words.length} notions débloquées sur cette grille`),
      ...levelLines(theme, level),
      ...[nextBadgeLine(theme) ?? []].flat(),
      h("a", { class: "btn primary gg-play", href }, p ? "Rejouer" : multi && lv.next === k - 1 ? `Jouer la suivante · grille ${k}` : "git checkout → Jouer"),
    );
  };
  // #262 Niveaux dépliés sur le graph : par défaut, le niveau en cours
  // #319 HEAD : la dernière grille jouée (repli : la prochaine à jouer, pour les anciennes sauvegardes)
  const headInfo = resolveHead(getHead(), ALL_GRIDS, nextLevel(progress), (t, l) => {
    const ls = levelsOf(t, (id) => Boolean(progress[id]));
    const i = ls.findIndex((x) => x.level === l);
    return i >= 0 && levelUnlocked(i > 0 ? ls[i - 1].info : null, ls[i].info);
  });
  const first = headInfo.pos;
  let headFrom: string | null = takeHeadShown(posKey(first));
  const open = new Set<string>(first ? [`${first.theme}:${first.level}`] : []);
  const showAll = new Set<string>();
  // la grille de HEAD est déjà jouée et repliée dans le résumé : on la montre
  if (first) {
    const hi = levelInfo(gridsOf(first.theme, first.level).map((x) => x.id), (id) => Boolean(progress[id]));
    if (hi.total > 1 && !visibleGrids(hi, false).includes(first.grid - 1)) showAll.add(`${first.theme}:${first.level}`);
  }
  let selected = { theme: first?.theme ?? THEMES[0].id, level: first?.level ?? 1, k: first?.grid ?? 1 };
  let drawNow = takeGraphDraw();
  let since = takeHomeChanges(progress);
  const build = (): HTMLElement =>
    gitGraph(progress, {
      initDone: loadOnboarding().init === "done",
      incidents: graphIncidents(hfState),
      onIncident: (n, el) => {
        const card = hf.card(n, () => {
          detail.classList.remove("hf-side");
          if (wide()) select(selected.theme, selected.level, selected.k);
          else detail.replaceChildren();
          el.classList.remove("sel");
          el.removeAttribute("aria-current");
          el.focus({ preventScroll: true });
        });
        if (!card) return;
        graph.querySelectorAll(".sel").forEach((a) => {
          a.classList.remove("sel");
          a.removeAttribute("aria-current");
        });
        el.classList.add("sel");
        el.setAttribute("aria-current", "true");
        detail.style.setProperty("--c", "#f85149");
        detail.classList.add("hf-side");
        detail.replaceChildren(card);
        if (!wide()) detail.scrollIntoView({ block: "center" });
        card.querySelector<HTMLElement>(".hf-go")?.focus({ preventScroll: true });
      },
      draw: drawNow,
      head: { ...headInfo, from: headFrom },
      progressSince: since,
      open,
      showAll,
      onToggle: (key, what) => {
        const set = what === "open" ? open : showAll;
        if (!set.delete(key)) set.add(key);
        // le graph se redessine sans rejouer l'ouverture ni les animations de progression
        drawNow = false;
        headFrom = null; // le déplacement de HEAD ne se rejoue pas
        since = { just: [], before: progress };
        const y = window.scrollY;
        const fresh = build();
        graph.replaceWith(fresh);
        graph = fresh;
        hf.watch();
        window.scrollTo({ top: y });
        const [t, l] = key.split(":");
        graph.querySelector<HTMLElement>(`button.gg-lvl[data-theme="${t}"][data-level="${l}"]`)?.focus();
        select(selected.theme, selected.level, selected.k);
      },
      onLevel: (theme, level, el, e, k) => {
        if (!wide() || el.classList.contains("sel")) return; // second clic : on joue
        e.preventDefault();
        select(theme, level, k);
      },
    });
  let graph = build();
  markShown(hfState);
  const themes = h("section", { class: "themes" }, h("h2", { class: "forkTitle" }, forkIcon(), h("span", { class: "fk-word" }, "Branches")), h("div", { class: "gg-layout" }, graph, detail));
  const start = first ?? { theme: THEMES[0].id, level: 1, grid: 1 };
  select(start.theme, start.level, start.grid);
  // #262 Un niveau ou une branche vient de se terminer : le petit arpège
  const evs = (graph.dataset.events ?? "").split(" ");
  if (evs.includes("merge") || evs.includes("branch")) sound.sfx("lvmerge", 1);

  // #148 Le niveau qui vient de changer s'anime : on l'amène à l'écran s'il est plus bas (après le retour en haut de route())
  const justRow = graph.querySelector<HTMLElement>(".gg-just");
  if (justRow)
    requestAnimationFrame(() => {
      const r = justRow.getBoundingClientRect();
      if (r.bottom > window.innerHeight || r.top < 0) justRow.scrollIntoView({ block: "center", behavior: reducedMotion() ? "auto" : "smooth" });
    });

  app.replaceChildren(
    homeBar(muteButton(), hf.pill), // #239 #300 barre façon app : son et profil
    h("main", { class: "home" }, hero, nextGradeBlock(), themes),
  );
  hf.watch();
  // #331 ouverture animée (Motion), puis l'étincelle de HEAD (#319) une fois le premier écran posé
  const intro = graph.classList.contains("gg-motion") ? playGraphIntro(graph, reducedMotion()) : Promise.resolve();
  const g0 = graph;
  void intro.then(() => g0.isConnected && headSpark(g0, headFrom)); // #319 l'étincelle suit le chemin de HEAD, de l'ancienne grille à la nouvelle
  // #174 Juste après git init : la dernière bulle désigne le commit initial sur main
  if (takeInitHomeTip()) {
    const row = graph.querySelector<HTMLElement>(".gg-init");
    showHomeTip(row, () => (location.hash = `#/${start.theme}/${start.level}${start.grid > 1 ? `/${start.grid}` : ""}`));
  }
}

/** « 12 / 34 » : notions débloquées sur l'ensemble des thèmes disponibles. */
function notionCount() {
  const all = THEMES.filter((t) => t.available).flatMap((t) => fichesOf(t.id).map((f) => isNotionUnlocked(t.id, f.mot)));
  return `${all.filter(Boolean).length} / ${all.length}`;
}

/** Page Notions (#169) : une branche et un niveau à la fois. */
function notions() {
  document.title = `${IS_DEVELOP ? "[develop] " : ""}Notions · Merge Conflict`;
  sound.leaveMusic();
  app.replaceChildren(screenBar("Notions", muteButton()), notionsPage());
}

function play(grid: Grid, ghost?: Ghost) {
  document.title = `${IS_DEVELOP ? "[develop] " : ""}${grid.title} · Merge Conflict`;
  setHead(grid.id, grid.theme);
  markGridStart(); // #272 version de départ, pour « release vA → vB » à la fin
  // #349 Duel : pas de reprise (le chrono repart de zéro, comme celui du fantôme) et les pistes au-dessus de la grille
  game = new Game(grid, (r) => end(grid, r, ghost?.code), undefined, ghost ? { onEvent: gameTips(() => game), duel: duelHud(ghost, grid.words.length) } : { onEvent: gameTips(() => game), resume: true });
  game.mount(app);
  // #221 Première ouverture de la branche : sa piste est découverte
  const found = discoverTrack(grid.theme);
  if (found) trackToast(found);
}

/** #221 « ♪ Nouvelle piste : feature/<branche> » en haut de l'écran, 3,5 s, sans bloquer le jeu. */
function trackToast(track: string) {
  document.querySelector(".track-toast")?.remove();
  const t = h("p", { class: "track-toast", role: "status", "aria-live": "polite" }, "♪ Nouvelle piste : ", h("b", {}, `feature/${track}`));
  document.body.append(t);
  window.setTimeout(() => t.remove(), 3500);
}

/** Écran de fin (#145) : un run de CI dont les 3 jobs sont les 3 checks, puis le récapitulatif et les boutons. */
function end(grid: Grid, r: Result, duelCode?: string) {
  if (!duelCode) clearGridSave(grid.id); // #273 grille finie : plus rien à reprendre (un duel ne touche pas à la partie en cours)
  const { newBest } = saveResult(grid.id, r);
  const sent = queueResult(grid.id, r, duelCode); // #347 le run part au classement (gardé hors ligne s'il ne peut pas partir)
  const lb = { rebase: 0 };
  sound.sfx("end", 0, r.stars);
  releaseDefis(); // #214 les fiches ratées reviennent à cette fin de grille
  // #262 Grille suivante du niveau, ou premier niveau suivant s'il est débloqué
  const nextGrid = gridAt(grid.theme, grid.level, (grid.grid ?? 1) + 1);
  const nextLvl = gridAt(grid.theme, grid.level + 1, 1);
  const prog = loadProgress();
  const lvInfo = levelInfo(gridsOf(grid.theme, grid.level).map((x) => x.id), (id) => Boolean(prog[id]));
  const nextLvlOpen = nextLvl ? levelUnlocked(lvInfo, levelInfo(gridsOf(grid.theme, grid.level + 1).map((x) => x.id), (id) => Boolean(prog[id]))) : false;
  const run = ciRun(grid, r, { build: loadProgress()[grid.id]?.plays ?? 1, newBest, release: takeVersionBump() });
  const duelOut = h("div", { class: "duel-out", role: "status", "aria-live": "polite" }, duelCode ? "Résultat du duel…" : "");
  const after = h(
    "div",
    { class: "ci-after", hidden: true },
    run.summary,
    duelOut,
    defisCta(grid),
    h(
      "details",
      { class: "facts" },
      h("summary", {}, `Relire les anecdotes (${grid.words.length + 1})`),
      h(
        "dl",
        {},
        h("dt", {}, `Merge final : ${grid.mystery.answer}`),
        h("dd", {}, grid.mystery.fact),
        ...grid.words.flatMap((w) => [h("dt", {}, w.answer), h("dd", {}, w.fact)]),
      ),
    ),
    h(
      "div",
      { class: "actions" },
      nextGrid ? h("a", { class: "btn primary", href: `#/${nextGrid.theme}/${nextGrid.level}/${nextGrid.grid ?? 2}` }, `Grille ${nextGrid.grid ?? 2} →`) : null,
      nextLvl && nextLvlOpen ? h("a", { class: nextGrid ? "btn" : "btn primary", href: `#/${nextLvl.theme}/${nextLvl.level}` }, `Niveau ${nextLvl.level} →`) : null,
      sent && !duelCode ? h("button", { class: "btn", type: "button", onclick: () => void shareDuel(sent.clientId, duelOut) }, "Défier un ami") : null,
      sent ? h("button", { class: "btn", type: "button", onclick: () => void import("./leaderboard").then((m) => m.openLeaderboard(grid, { rebase: lb.rebase, clientId: sent.clientId })) }, "Classement") : null,
      h("button", { class: "btn", onclick: () => { dialog.close(); route(); } }, "Rejouer"),
      h("a", { class: "btn", href: "#/notions", onclick: () => saveBranch(grid.theme) }, "Voir les notions débloquées"),
      h("a", { class: "btn", href: "#/" }, "Accueil"),
    ),
  );
  const dialog = h("dialog", { class: "end", "aria-label": `Fin de partie : ${grid.title}` }, run.el, after);
  dialog.addEventListener("close", () => dialog.remove());
  dialog.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => dialog.close()));
  document.body.append(dialog);
  dialog.showModal();
  run.play(() => {
    after.hidden = false;
  });
  if (sent) announceRun(dialog, sent.clientId, lb, duelOut, duelCode);
}

/**
 * #347 Envoie les runs en attente (le serveur n'est chargé qu'ici). Un premier essai qui double des joueurs affiche
 * « rebase +N ↑ tu doubles <pseudo> » quelques secondes ; le classement ouvert ensuite fait remonter la ligne.
 */
function announceRun(dialog: HTMLDialogElement, clientId: string, lb: { rebase: number }, duelOut: HTMLElement, duelCode?: string) {
  void import("./online")
    .then((m) => m.flushRuns())
    .then((sent) => {
      const mine = sent.find((s) => s.run.clientId === clientId);
      if (duelCode) void showDuelEnd(duelOut, clientId, duelCode, mine?.duel, Boolean(mine));
      const text = mine && rebaseMessage(mine.reply);
      if (!mine || !text || !dialog.isConnected) return;
      lb.rebase = mine.reply.beaten ?? 0;
      const toast = h("p", { class: "rebase-toast", role: "status", "aria-live": "polite" }, text);
      dialog.append(toast);
      window.setTimeout(() => toast.remove(), 2400);
    })
    .catch(() => undefined);
}

/** #350 Le diff de fin de duel (ou pourquoi il n'est pas là : refusé par le serveur, ou en attente de réseau). */
async function showDuelEnd(out: HTMLElement, clientId: string, code: string, result: DuelResult | null | undefined, reached: boolean) {
  if (!result) {
    out.textContent = reached ? "Ce duel n'a pas pu être enregistré : le lien a expiré ou a déjà été joué." : "Duel gardé : le résultat s'affichera dès que le réseau revient.";
    return;
  }
  const online = await import("./online");
  const summary = await online.fetchDuelSummary(code);
  const note = h("p", { class: "duel-rematch", role: "status", "aria-live": "polite" });
  out.replaceChildren(duelEnd(result, summary, { rematch: () => void shareDuel(clientId, note), share: () => void shareResult(result, note) }), note);
}

/** #347 Runs restés en file (hors ligne) : envoyés au retour du réseau et à l'ouverture du jeu. */
function flushQueuedRuns() {
  if (loadRunQueue().length) void import("./online").then((m) => m.flushRuns()).catch(() => undefined);
}
window.addEventListener("online", flushQueuedRuns);

/** #214 Fin de grille : « ◆ N fiches à tester › » ouvre les fiches de la grille, une après l'autre. */
function defisCta(grid: Grid): HTMLElement | null {
  const keys = [...grid.words.map((w) => w.answer), grid.mystery.answer]
    .filter((m, i, a) => a.indexOf(m) === i && ficheExists(grid.theme, m) && isNotionUnlocked(grid.theme, m))
    .map((m) => `${grid.theme}/${m}`);
  const box = h("div", { class: "defi-cta-box" });
  const paint = () => {
    if (!box.isConnected && box.dataset.on) return window.removeEventListener("merge-conflict:fiche-closed", paint);
    box.dataset.on = "1";
    const sum = gridSummary(loadDefis(), keys);
    const txt = ctaText(sum);
    if (!txt) return box.replaceChildren();
    const open = (key: string) => openFiche(grid.theme, key.split("/")[1], { defi: { from: "fin", keys, open } });
    box.replaceChildren(
      sum.todo.length
        ? h("button", { class: "btn defi-cta", type: "button", onclick: () => open(sum.todo[0]) }, `${txt} ›`)
        : h("p", { class: "defi-cta done" }, txt),
    );
  };
  paint();
  window.addEventListener("merge-conflict:fiche-closed", paint);
  return box;
}

/** Site de test : bandeau en haut de page et étiquette toujours visible. */
function developBanner() {
  if (!IS_DEVELOP) return;
  document.documentElement.classList.add("env-develop");
  document.body.prepend(
    h(
      "div",
      { class: "envbar", role: "note" },
      h("strong", {}, "Environnement de test · develop"),
      COMMIT ? h("code", {}, COMMIT) : null,
      h("span", { class: "muted" }, "Progression séparée de la production."),
      h("a", { href: "../" }, "Aller à la production →"),
    ),
    h("div", { class: "envtag", "aria-hidden": "true" }, "develop"),
  );
}

let taglineBell = false; // #337 (avant le premier route())
window.addEventListener("hashchange", route);
developBanner();
route();
flushQueuedRuns();
if (shouldPlayIntro()) playIntro();

// #302 Accroche animée de l'accueil : « conflits » se résout, « merge » s'allume, une seule fois puis statique
function tagline(): HTMLElement {
  const box = h(
    "div",
    { class: "tagline" },
    h("p", { class: "tl-kicker" }, "mots croisés · pour devs"),
    h(
      "p",
      { class: "tl-line" },
      "Résous les ",
      h("span", { class: "tl-conf" }, h("span", { class: "tl-mk", "aria-hidden": "true" }, "<<<"), h("span", { class: "tl-w" }, "conflits"), h("span", { class: "tl-mk", "aria-hidden": "true" }, ">>>"), h("span", { class: "tl-ok", "aria-hidden": "true" }, " ✓")),
      ", trouve le ",
      h("span", { class: "tl-merge" }, "merge", h("span", { class: "tl-ico", "aria-hidden": "true", html: octicon("git-merge") })),
      ".",
    ),
  );
  if (reducedMotion()) box.classList.add("tl-done", "tl-static");
  else {
    box.classList.add("tl-play");
    window.setTimeout(() => box.classList.replace("tl-play", "tl-done"), 2500);
    // #337 clochette quand l'icône merge apparaît : une fois par session, effets activés et audio débloqué
    if (!taglineBell)
      window.setTimeout(() => {
        if (taglineBell || !box.isConnected || !sound.unlocked()) return;
        taglineBell = true;
        sound.sfx("tagline");
      }, 2325);
  }
  return box;
}
