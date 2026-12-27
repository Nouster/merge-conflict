import "./style.css";
import "./setup.css";
import "./setupfx.css";
import "./exam.css";
import "./wonworlds.css";
import { setupPage, setupButton } from "./setuppage";
import { dress, kit, setWonGrade, storedSetup, writeStoredSetup } from "./setupkit";
import { applyUni, seedCells } from "./univers";
import { ALL_GRIDS, LEVELS, THEMES, gridAt, gridsOf } from "./config";
import { h } from "./dom";
import { challengeText, duelHash, parseDuelHash, type DuelLookup, type DuelResult, type Ghost } from "./duelcore";
import { duelButton, duelEnd, duelHud, duelLoadingScreen, duelMessageScreen, shareDuel, shareResult } from "./duel";
import { GRID_VERSION } from "./scorecore";
import { forkIcon } from "./forkicon";
import { COMMIT, IS_DEVELOP } from "./env";
import { playIntro, shouldPlayIntro } from "./intro";
import { sound } from "./audio";
import { Game } from "./game";
import { fichesOf } from "./fiche";
import { releaseDefis } from "./defis";
import { nextCounter, nextTarget } from "./endcore";
import { endPage } from "./endscreen";
import { playGraphIntro } from "./ggintro";
import { duelResultsBusy, leaveDuelResults, showDuelResults } from "./duelresult";
import { bounce, collapse, expand } from "./fold";
import { initFolds } from "./foldcore";
import { gitGraph, headSpark, levelsOf, nextLevel, rowOf, takeGraphDraw } from "./graph";
import { resolveHead, posKey } from "./headcore";
import { levelInfo, ringLabel, visibleGrids } from "./levelcore";
import { canPlayLevel, testGrade } from "./testmode";
import { testGameBar } from "./testpanel";
import { patchNotesBanner, patchNotesPage } from "./patchnotes";
import { ensureReadState, isNotionUnlocked } from "./notions";
import { hasToTest, notionsPage } from "./notionspage";
import { notionsButton } from "./notionsbutton";
import { ensureStickersSeen, nextBadgeLine } from "./badges";
import { xpCard, xpScreen, xpSequenceOff } from "./xpscreen";
import "./xp.css";
import { GRADES, ensureGradeSeen, gradeState, markGridStart, nextGradeBlock, takeGridNotions, takeVersionBump } from "./grades";
import { clearGridSave, currentRefusals, discoverTrack, resetPointsOnce, getHead, loadDuelNews, loadFolds, loadProgress, saveFolds, saveResult, setHead, takeHeadShown, takeHomeChanges } from "./storage";
import { branchName, identityNotice, profilePage, settingsPage, statsPage, stickersPage } from "./profile";
import { closeProfileMenu, homeBar, screenBar } from "./appbar";
import { muteButton } from "./mute";
import { applyPrefs } from "./settings";
import { reducedMotion } from "./fx";
import { octicon } from "./octicons";
import { checkRow } from "./checks";
import { startOffline } from "./offline";
import { installButton, startInstall } from "./install";
import { closeBubble, gameTips, tipOnce } from "./tips";
import { needsInit, loadOnboarding, markMet } from "./onboarding";
import { countFirstGrid } from "./funnel";
import { menuHint, playInit, showHomeTip, takeInitHomeTip } from "./gitinit";
import { openExam, type ExamRun } from "./exam";
import { countForExam, examCard, examRow, examWait } from "./examcard";
import { announcement, forgetAfter, keepAfter, keepsAfter } from "./examafter";
import { examReveal } from "./examnext";
import { HotfixRun, graphIncidents, hotfixHome, markShown, openHotfix, syncHotfix } from "./hotfix";
import type { Grid, Result } from "./types";
import { migrateWordHistory } from "./wordhistory";
import { initSound } from "./mute";
import { loadRunQueue, queueResult } from "./runqueue";
import { rebaseMessage } from "./runcore";
import { requestSync, saveCard, startSave } from "./saveui";

const app = document.getElementById("app")!;
applyPrefs();
// #633 Barème v5 : les points et les achats du Setup d'un ancien barème repartent de zéro, avant toute synchro
if (resetPointsOnce()) writeStoredSetup({ owned: {}, plugged: storedSetup().plugged });
ensureReadState(); // #169 notions déjà débloquées avant cette version : comptées comme lues
ensureGradeSeen(); // #170 grade déjà atteint : pas de promotion rejouée
ensureStickersSeen(); // #300 stickers déjà gagnés : pas de « +N » d'un coup
initSound(); // #203 le son démarre au premier geste
migrateWordHistory(); // #176 mots déjà débloqués : une entrée d'historique au résultat inconnu
startOffline();
startInstall();
let game: Game | null = null;
let hotfix: HotfixRun | null = null;
let exam: ExamRun | null = null;
let homeWatch = 0;

let lastHash = location.hash;
function route() {
  // #173 Quitter un hotfix en cours (retour du navigateur) : confirmation d'abord, on reste sur la partie
  if (hotfix?.active && location.hash !== hotfixHash) {
    history.pushState(null, "", hotfixHash);
    hotfix.guard();
    return;
  }
  const from = lastHash;
  lastHash = location.hash;
  kit.trial = {}; // un essai ne quitte pas le Setup
  setWonGrade(gradeState().index); // #551 les univers gagnés aux examens
  applyUni();
  hotfix?.destroy();
  hotfix = null;
  document.querySelectorAll(".exam-ov").forEach((el) => el.remove());
  if (exam) {
    exam.destroy(); // #550 quitter un examen le met en pause
    exam = null;
    void requestSync(false);
  }
  closeBubble(); // #174 une bulle appartient à son écran
  document.querySelector(".ib-overlay")?.remove();
  if (game) {
    game.destroy();
    game = null;
    void requestSync(false); // la partie en pause part avec le compte
  }
  window.clearInterval(homeWatch);
  leaveDuelResults(); // #384 la carte et la feuille de résultat appartiennent à l'accueil
  closeProfileMenu(); // #239 le menu du profil ne survit pas à un changement d'écran
  if (!keepsAfter(location.hash)) forgetAfter(); // #690 une grille ouverte ou l'accueil : plus rien n'attend
  const hf = location.hash.match(/^#\/hotfix\/(\d+)$/);
  // #262 #/<branche>/<niveau> (grille 1) ou #/<branche>/<niveau>/<grille>
  const m = location.hash.match(/^#\/([a-z]+)\/(\d)(?:\/(\d+))?$/);
  const grid = m ? gridAt(m[1], Number(m[2]), m[3] ? Number(m[3]) : 1) : undefined;
  const duelCode = parseDuelHash(location.hash);
  if (hf) playHotfix(Number(hf[1]));
  else if (duelCode) openDuel(duelCode);
  else if (location.hash === "#/examen") playExam();
  else if (location.hash === "#/init") init();
  else if (grid) play(grid);
  else if (location.hash === "#/notions") notions();
  else if (location.hash === "#/setup") {
    menuMusic();
    document.title = `${IS_DEVELOP ? "[develop] " : ""}Setup · Merge Conflict`;
    app.replaceChildren(screenBar("Setup", muteButton()), setupPage());
  }
  else if (SCREENS[location.hash]) {
    // #300 Profil, Stickers, Stats, Réglages : un écran court chacun, depuis le menu de l'avatar
    const [title, page] = SCREENS[location.hash];
    menuMusic();
    document.title = `${IS_DEVELOP ? "[develop] " : ""}${title} · Merge Conflict`;
    const main = page(); // d'abord l'écran (stickers vus), puis la barre et le point de l'avatar
    // #493 Stats ouvert depuis le solde du Setup : la flèche y ramène
    app.replaceChildren(screenBar(title, muteButton(), location.hash === "#/stats" && from === "#/setup" ? "#/setup" : "#/"), main);
  }
  else if (location.hash === "#/patch-notes") {
    menuMusic();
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

/** #482 Dans les menus (Notions, Setup, Profil…), la piste de l'accueil continue, adoucie. */
function menuMusic() {
  sound.mood("page", 0.6);
  sound.startMusic("home");
}

/** #173 Lance le hotfix n ; s'il n'est plus jouable (déjà joué, expiré), retour à l'accueil. */
function playHotfix(n: number) {
  document.title = `${IS_DEVELOP ? "[develop] " : ""}Incident #${n} · Merge Conflict`;
  hotfixHash = `#/hotfix/${n}`;
  sound.leaveMusic(); // #204 le Hotfix a sa propre musique
  hotfix = openHotfix(app, n);
  if (IS_DEVELOP && hotfix) testGameBar(hotfix.game, app, true);
  if (!hotfix) {
    history.replaceState(null, "", "#/");
    home();
  }
}

/** #550 Lance ou reprend l'examen du grade suivant ; s'il n'est pas ouvert, retour à l'accueil. */
function playExam() {
  document.title = `${IS_DEVELOP ? "[develop] " : ""}Examen · Merge Conflict`;
  sound.leaveMusic();
  exam = openExam(app, () => void requestSync(false));
  if (exam) {
    if (IS_DEVELOP) testGameBar(exam.game, app, true);
    dress(app.querySelector<HTMLElement>(".game") ?? app);
    return;
  }
  history.replaceState(null, "", "#/");
  home();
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
  sound.mood("home", 0.6); // #482 retour de Notions : la musique reprend ses couleurs, sans bruit
  sound.startMusic("home"); // #221 la piste de l'accueil, la plus calme
  const progress = loadProgress();
  // #173 Incidents de prod : ceux qui viennent de tomber, et une vérification régulière tant que l'accueil est ouvert
  const { state: hfState } = syncHotfix();
  const hf = hotfixHome(hfState);
  homeWatch = window.setInterval(() => {
    if (!duelResultsBusy() && syncHotfix().created.length) route(); // jamais au milieu d'un résultat de défi
  }, 15_000);

  const { unlocked, total } = notionCount();
  const notionsLink = notionsButton(unlocked, total, nextGoal(), hasToTest());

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
    h("nav", { class: "homenav" }, notionsLink, setupButton(), installButton()),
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
        nextInfo ? h("p", { class: "muted small" }, canPlayLevel(lv, nextInfo) ? `Niveau ${l + 1} débloqué` : `Niveau ${l + 1} : encore ${lv.total - lv.done} grille${lv.total - lv.done > 1 ? "s" : ""} de ce niveau`) : null,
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
    return i >= 0 && canPlayLevel(i > 0 ? ls[i - 1].info : null, ls[i].info);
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
  // #374 Branches pliables : seule celle de HEAD est dépliée au départ, puis chaque branche garde son état
  const branches = THEMES.filter((t) => t.available && levelsOf(t.id, () => false).length).map((t) => t.id);
  const folds = initFolds(loadFolds(), branches, first?.theme);
  saveFolds(folds);
  const incidents = graphIncidents(hfState);
  // un incident à corriger ou à voir se merger : sa branche reste montrée le temps de cette visite
  const forced = new Set(incidents.filter((i) => i.playable || i.fresh).map((i) => i.theme));
  const isFolded = (id: string) => folds[id] && !forced.has(id);
  // grille gagnée dans une branche pliée : elle se déplie toute seule
  const wonIn = branches.filter((id) => isFolded(id) && since.just.some((g) => ALL_GRIDS.some((x) => x.id === g && x.theme === id)));
  const build = (): HTMLElement => {
    const el = gitGraph(progress, {
      initDone: loadOnboarding().init === "done",
      incidents: graphIncidents(hfState),
      folded: new Set(branches.filter(isFolded)),
      onFold: (id) => {
        void setFolded([id], !isFolded(id)).then(() => graph.querySelector<HTMLElement>(`[data-head="${id}"] button`)?.focus({ preventScroll: true }));
      },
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
      duelMarks: loadDuelNews()?.marks,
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
    return el;
  };
  let graph = build();
  markShown(hfState);
  /** Redessine le graph sans rejouer l'ouverture (`keep` : en gardant l'animation du niveau qui vient de changer). */
  const redraw = (keep = false) => {
    drawNow = false;
    headFrom = null;
    if (!keep) since = { just: [], before: progress };
    const y = window.scrollY;
    const fresh = build();
    graph.replaceWith(fresh);
    graph = fresh;
    hf.watch();
    window.scrollTo({ top: y });
    select(selected.theme, selected.level, selected.k);
    paintFoldAll();
  };
  let folding = false;
  const setFolded = async (ids: string[], fold: boolean, keep = false) => {
    const set = new Set(ids.filter((id) => isFolded(id) !== fold));
    if (!set.size || folding) return;
    folding = true;
    try {
      const reduced = reducedMotion();
      if (fold && !reduced) await collapse(graph, set);
      if (!graph.isConnected) return; // on a quitté l'accueil pendant l'animation
      set.forEach((id) => {
        folds[id] = fold;
        forced.delete(id);
      });
      saveFolds(folds);
      redraw(keep);
      if (reduced) graph.animate([{ opacity: 0 }, { opacity: 1 }], 250);
      else if (fold) bounce(graph, set);
      else await expand(graph, set);
    } finally {
      folding = false;
    }
  };
  const foldAll = h("button", { class: "gg-foldall", type: "button" });
  const paintFoldAll = () => {
    const any = branches.some((id) => !isFolded(id));
    foldAll.innerHTML = octicon(any ? "fold" : "unfold");
    foldAll.setAttribute("aria-label", any ? "Tout plier" : "Tout déplier");
  };
  paintFoldAll();
  foldAll.addEventListener("click", () => {
    if (folding) return;
    const any = branches.some((id) => !isFolded(id));
    document.querySelector(".stash-toast")?.remove();
    const toast = h("p", { class: "rebase-toast stash-toast", role: "status" }, any ? "git stash" : "git stash pop");
    document.body.append(toast);
    window.setTimeout(() => toast.remove(), 1600);
    void setFolded(branches, any);
  });
  const themes = h("section", { class: "themes" }, h("div", { class: "branches-head" }, h("h2", { class: "forkTitle" }, forkIcon(), h("span", { class: "fk-word" }, "Branches")), foldAll), saveCard(branchName(), gradeState().index), h("div", { class: "gg-layout" }, graph, detail));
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
    h(
      "main",
      { class: "home" },
      hero,
      examCard() ?? nextGradeBlock(),
      themes,
      // Google OAuth attend un lien vers la politique de confidentialité depuis l'accueil
      h("p", { class: "muted small pf-foot" }, h("a", { href: "./confidentialite.html" }, "Confidentialité")),
    ),
  );
  hf.watch();
  void requestSync(false); // #405 notions lues, hotfix, profil : ce qui a changé depuis le dernier envoi
  // #384 Résultats de défi à ouvrir ; « git pull » déplie la branche et le niveau de la grille, puis l'amène à l'écran
  showDuelResults({
    reveal: async (gridId) => {
      const g = ALL_GRIDS.find((x) => x.id === gridId);
      if (!g) return null;
      const key = `${g.theme}:${g.level}`;
      const info = levelInfo(gridsOf(g.theme, g.level).map((x) => x.id), (id) => Boolean(progress[id]));
      open.add(key);
      if (!visibleGrids(info, false).includes((g.grid ?? 1) - 1)) showAll.add(key);
      if (branches.includes(g.theme) && isFolded(g.theme)) await setFolded([g.theme], false);
      else redraw();
      const row = rowOf(graph, `${key}:${g.grid ?? 1}`);
      row?.scrollIntoView({ block: "center", behavior: reducedMotion() ? "auto" : "smooth" });
      return row;
    },
    marked: (gridId) => {
      redraw();
      const g = ALL_GRIDS.find((x) => x.id === gridId);
      const row = g ? rowOf(graph, `${g.theme}:${g.level}:${g.grid ?? 1}`) : null;
      row?.querySelector(".gg-duel")?.classList.add("new");
      return row;
    },
  });
  // #331 ouverture animée (Motion), puis l'étincelle de HEAD (#319) une fois le premier écran posé
  const intro = graph.classList.contains("gg-motion") ? playGraphIntro(graph, reducedMotion()) : Promise.resolve();
  const g0 = graph;
  if (wonIn.length)
    void intro.then(() =>
      window.setTimeout(() => {
        if (!g0.isConnected) return;
        void setFolded(wonIn, false, true).then(() => graph.querySelector(".gg-just")?.scrollIntoView({ block: "nearest", behavior: reducedMotion() ? "auto" : "smooth" }));
      }, 500),
    );
  void intro.then(() => g0.isConnected && headSpark(g0, headFrom)); // #319 l'étincelle suit le chemin de HEAD, de l'ancienne grille à la nouvelle
  // #174 Juste après git init : la dernière bulle désigne le commit initial sur main
  if (takeInitHomeTip()) {
    const row = graph.querySelector<HTMLElement>(".gg-init");
    showHomeTip(row);
  } else if (menuHint(Object.keys(progress).length)) {
    // la bulle de l'avatar, après la première grille
  } else if (loadOnboarding().met.includes("hotfix-unlock")) {
    // #459 Au déblocage seulement, hors partie ; l'incident s'il est sur le graphe, sinon le menu
    tipOnce("hotfix", () => document.querySelector<HTMLElement>(".gg-hotfix") ?? document.querySelector<HTMLElement>(".appnav .ab-me, .appnav .ab-av"));
  }
}

/** #450 Le prochain grade, que l'anneau du bouton Notions mesure. */
function nextGoal() {
  const s = gradeState();
  const next = GRADES[s.index + 1];
  if (!next) return null;
  const p = s.progress[s.index + 1];
  return { index: s.index + 1, name: next.name, color: next.color, done: p.done, total: p.total };
}

/** Notions débloquées sur l'ensemble des thèmes disponibles. */
function notionCount() {
  const all = THEMES.filter((t) => t.available).flatMap((t) => fichesOf(t.id).map((f) => isNotionUnlocked(t.id, f.mot)));
  return { unlocked: all.filter(Boolean).length, total: all.length };
}

/** Page Notions (#169) : une branche et un niveau à la fois. */
function notions() {
  document.title = `${IS_DEVELOP ? "[develop] " : ""}Notions · Merge Conflict`;
  menuMusic();
  app.replaceChildren(screenBar("Notions", muteButton()), notionsPage());
}

function play(grid: Grid, ghost?: Ghost) {
  document.title = `${IS_DEVELOP ? "[develop] " : ""}${grid.title} · Merge Conflict`;
  setHead(grid.id, grid.theme);
  markGridStart(grid.id, grid.theme); // #272 version de départ, pour « release vA → vB » à la fin
  countFirstGrid(); // #593
  // #349 Duel : pas de reprise (le chrono repart de zéro, comme celui du fantôme) et les pistes au-dessus de la grille
  game = new Game(grid, (r) => end(grid, r, ghost), undefined, { onEvent: gameTips(() => game), aids: true, ...(ghost ? { duel: duelHud(ghost, grid.words.length) } : { resume: true }) });
  game.mount(app);
  if (IS_DEVELOP) testGameBar(game, app);
  // #493 Setup : cases, curseur et touches de la partie
  seedCells(app);
  dress(app.querySelector<HTMLElement>(".game") ?? app);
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

/** #514 Écran de fin « le pipeline » : une page sous la barre habituelle (voir endscreen.ts). */
function end(grid: Grid, r: Result, ghost?: Ghost) {
  const duelCode = ghost?.code;
  if (!duelCode) clearGridSave(grid.id); // #273 grille finie : plus rien à reprendre (un duel ne touche pas à la partie en cours)
  const { newBest } = saveResult(grid.id, r, ghost?.owner);
  countForExam(grid.id); // #550 après un examen refusé
  void requestSync(false); // #405 git push de la progression, sans rien montrer sur l'écran de fin
  const sent = queueResult(grid.id, r, duelCode); // #347 le run part au classement (gardé hors ligne s'il ne peut pas partir)
  releaseDefis(); // #214 les fiches ratées reviennent à cette fin de grille
  // #262 Grille suivante du niveau, ou premier niveau suivant s'il est débloqué
  const prog = loadProgress();
  const infoOf = (level: number) => levelInfo(gridsOf(grid.theme, level).map((x) => x.id), (id) => Boolean(prog[id]));
  const up = gridAt(grid.theme, grid.level + 1, 1);
  const target = nextTarget(gridAt(grid.theme, grid.level, (grid.grid ?? 1) + 1), up, Boolean(up) && canPlayLevel(infoOf(grid.level), infoOf(grid.level + 1)));
  const next = target
    ? {
        branch: target.branch ?? "main",
        title: target.title,
        counter: nextCounter(target, grid.level, gridsOf(grid.theme, target.level).length),
        href: `#/${target.theme}/${target.level}${(target.grid ?? 1) > 1 ? `/${target.grid}` : ""}`,
      }
    : { branch: "main", title: "Retour à l'accueil", counter: "", href: "#/" };

  const theme = THEMES.find((t) => t.id === grid.theme);
  const duelOut = h("div", { class: "duel-out", role: "status", "aria-live": "polite" }, duelCode ? "Résultat du duel…" : "");
  const clientId = sent?.clientId;
  const challenge = clientId && !duelCode ? duelButton({ clientId, score: r.score, text: challengeText(r.score, theme?.short ?? grid.theme, grid.level), out: duelOut }) : null;
  challenge?.classList.add("end-challenge");
  // #690 Cette grille ouvre l'examen : annoncé une fois, et pas pendant un duel
  const learned = takeGridNotions(grid.id, grid.theme);
  const state = gradeState();
  const announce = announcement({
    open: Boolean(state.exam) && state.exam === state.index + 1 && !examWait(state.exam),
    duel: Boolean(duelCode),
    grade: state.exam,
    attempt: currentRefusals()[state.exam]?.attempt ?? 0,
    seen: loadOnboarding().met,
    prefix: testGrade() === null ? "" : "test-",
  });
  if (announce) markMet(announce);
  const reveal = announce ? examReveal(state.exam, next) : null;
  const page = endPage({
    reveal,
    grid,
    result: r,
    theme: { id: grid.theme, color: theme?.color, branch: theme?.branch },
    branch: grid.branch ?? "main",
    newBest,
    release: takeVersionBump(),
    next,
    duelOut,
    challenge,
    leaderboard: sent ? () => import("./leaderboard").then((m) => m.openLeaderboard({ clientId, score: r.score })) : null,
    replay: () => route(),
    review: () => game?.review(app, () => {
      app.replaceChildren(page.el);
      page.el.querySelector<HTMLElement>(".end-main")?.focus({ preventScroll: true });
      window.scrollTo(0, 0);
    }),
  });
  const show = () => {
    // #661 La carrière repliée en carte, avec ou sans nouvelle notion : on voit toujours où on en est
    const main = page.el.querySelector<HTMLElement>(".end-main")!;
    const xp = xpCard(learned, page.el, Boolean(reveal));
    main.prepend(xp.el);
    main.classList.add("has-xp");
    // #550 L'examen suivant est ouvert, ou il manque encore des grilles pour un nouvel essai
    const row = xp.exam ? null : examRow();
    if (row) page.el.querySelector(".end-side")!.prepend(row);
    // Passer l'examen depuis cet écran (★ de la carte ou de la colonne) : la grille suivante attendra
    page.el.addEventListener("click", (e) => {
      if (next.counter && (e.target as Element).closest(".exam-event")) keepAfter(next);
    }, true);
    app.replaceChildren(page.el);
    page.el.show();
    main.focus({ preventScroll: true }); // show() donne le focus à « ‹ »
    window.scrollTo(0, 0);
    page.play();
    if (sent) announceRun(page.el, sent.clientId, duelOut, duelCode);
  };
  if (!learned.length || reducedMotion() || xpSequenceOff()) return show();
  const screen = xpScreen(learned, show);
  app.replaceChildren(screen.el);
  window.scrollTo(0, 0);
  screen.play();
}

/**
 * #347 Envoie les runs en attente (le serveur n'est chargé qu'ici). Un premier essai qui double des joueurs affiche
 * « rebase +N ↑ tu doubles <pseudo> » quelques secondes.
 */
function announceRun(dialog: HTMLDialogElement, clientId: string, duelOut: HTMLElement, duelCode?: string) {
  void import("./online")
    .then((m) => m.flushRuns())
    .then((sent) => {
      const mine = sent.find((s) => s.run.clientId === clientId);
      if (duelCode) void showDuelEnd(duelOut, clientId, mine?.duel, Boolean(mine));
      const text = mine && rebaseMessage(mine.reply);
      if (!mine || !text || !dialog.isConnected) return;
      const toast = h("p", { class: "rebase-toast", role: "status", "aria-live": "polite" }, text);
      dialog.append(toast);
      window.setTimeout(() => toast.remove(), 2400);
    })
    .catch(() => undefined);
}

/** #350 Le diff de fin de duel (ou pourquoi il n'est pas là : refusé par le serveur, ou en attente de réseau). */
async function showDuelEnd(out: HTMLElement, clientId: string, result: DuelResult | null | undefined, reached: boolean) {
  if (!result) {
    out.textContent = reached ? "Ce duel n'a pas pu être enregistré : le lien a expiré ou a déjà été joué." : "Duel gardé : le résultat s'affichera dès que le réseau revient.";
    return;
  }
  const note = h("p", { class: "duel-rematch", role: "status", "aria-live": "polite" });
  out.replaceChildren(duelEnd(result, { rematch: () => void shareDuel(clientId, note), share: () => void shareResult(result, note) }), note);
}

/** #347 Runs restés en file (hors ligne) : envoyés au retour du réseau et à l'ouverture du jeu. */
function flushQueuedRuns() {
  if (loadRunQueue().length) void import("./online").then((m) => m.flushRuns()).catch(() => undefined);
}
window.addEventListener("online", flushQueuedRuns);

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
    ),
    h("div", { class: "envtag", "aria-hidden": "true" }, "develop"),
  );
}

let taglineBell = false; // #337 (avant le premier route())
window.addEventListener("hashchange", route);
developBanner();
// #405 Avant le premier écran : un retour de Google ou GitHub est lu dans l'adresse, puis elle est nettoyée
const saveReady = startSave(function refresh() {
  if ((game && !game.stale()) || hotfix || exam) return; // le prochain écran lira la progression à jour
  if (duelResultsBusy() || document.querySelector("dialog[open], .ab-menu")) window.setTimeout(refresh, 1000);
  else route();
});
route();
void saveReady.then(flushQueuedRuns);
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
