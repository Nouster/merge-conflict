import { turnChevron } from "./chevron";
import "./style.css";
import "./setup.css";
import "./setupfx.css";
import "./exam.css";
import "./wonworlds.css";
import { setupPage } from "./setuppage";
import { dress, kit, markChipsSeen, setWonGrade, storedSetup, writeStoredSetup } from "./setupkit";
import { applyUni, seedCells } from "./univers";
import { ALL_GRIDS, THEMES, gridAt, gridsOf } from "./config";
import { h } from "./dom";
import { fichesLoaded, loadFiches } from "virtual:fiches";
import { challengeText, duelHash, parseDuelHash, type DuelLookup, type DuelResult, type Ghost } from "./duelcore";
import { duelButton, duelEnd, duelHud, duelLoadingScreen, duelMessageScreen, shareDuel, shareResult } from "./duel";
import { GRID_VERSION } from "./scorecore";
import { forkIcon } from "./forkicon";
import { COMMIT, IS_DEVELOP } from "./env";
import { introClosed, playIntro, shouldPlayIntro } from "./intro";
import { sound } from "./audio";
import { Game } from "./game";
import { releaseDefis } from "./defis";
import { nextCounter, nextTarget } from "./endcore";
import { endPage } from "./endscreen";
import { duelResultsBusy, leaveDuelResults, showDuelResults } from "./duelresult";
import { initFolds } from "./foldcore";
import { dotOf, gitGraph, mapBranches, stepToPlay } from "./graph";
import { headTarget, posKey } from "./headcore";
import { levelInfo } from "./levelcore";
import { canPlayLevel, testGrade } from "./testmode";
import { testGameBar } from "./testpanel";
import { patchNotesBanner, patchNotesPage } from "./patchnotes";
import { ensureReadState, takeNotionsShown } from "./notions";
import { notionsPage } from "./notionspage";
import { tabBar } from "./tabbar";
import { xpCard, xpScreen, xpSequenceOff } from "./xpscreen";
import "./xp.css";
import { ensureGradeSeen, gradeState, markGridStart, takeGridNotions, takeVersionBump } from "./grades";
import { clearGridSave, currentRefusals, discoverTrack, resetPointsOnce, getHead, loadDuelNews, loadFolds, loadProgress, saveFolds, saveResult, setHead, loadGridSave, takeHomeChanges } from "./storage";
import { branchName, identityNotice, profilePage, settingsPage, statsPage } from "./profile";
import { closeProfileMenu, screenBar } from "./appbar";
import { careerBar, endCareer } from "./careerbar";
import { muteButton } from "./mute";
import { applyPrefs } from "./settings";
import { reducedMotion } from "./fx";
import { octicon } from "./octicons";
import { startOffline } from "./offline";
import { installButton, startInstall } from "./install";
import { closeBubble } from "./tips";
import { gameTips, guideHome, guidePage } from "./guide";
import { needsInit, loadOnboarding, markMet } from "./onboarding";
import { countFirstGrid } from "./funnel";
import { finishGrid, launchGrid, startMetrics } from "./metrics";
import { initPromotion, playInit, takeInitHomeTip } from "./gitinit";
import { openExam, type ExamRun } from "./exam";
import { countForExam, examRow, examWait } from "./examcard";
import { announcement, forgetAfter, keepAfter, keepsAfter } from "./examafter";
import { examReveal } from "./examnext";
import type { Grid, Result } from "./types";
import { migrateWordHistory } from "./wordhistory";
import { celebrate, dailyPage, gridFor as dailyGridFor } from "./daily";
import { choices, loadDays, markDailySeen, recordDay, saveChoices, today } from "./dailystore";
import { target as dailyTarget, TECHNOS } from "./dailycore";
import { initSound } from "./mute";
import { loadRunQueue, queueResult } from "./runqueue";
import { rebaseMessage } from "./runcore";
import { requestSync, saveCard, startSave } from "./saveui";

const app = document.getElementById("app")!;
applyPrefs();
// #633 Barème v5 : les points et les achats du Setup d'un ancien barème repartent de zéro, avant toute synchro
startMetrics(); // #805 mesures anonymes
if (resetPointsOnce()) writeStoredSetup({ owned: {}, plugged: storedSetup().plugged });
ensureReadState(); // #169 notions déjà débloquées avant cette version : comptées comme lues
ensureGradeSeen(); // #170 grade déjà atteint : pas de promotion rejouée
initSound(); // #203 le son démarre au premier geste
migrateWordHistory(); // #176 mots déjà débloqués : une entrée d'historique au résultat inconnu
startOffline();
startInstall();
let game: Game | null = null;
let exam: ExamRun | null = null;
let homeWatch = 0;

let lastHash = location.hash;
/** Le dernier onglet vu : la flèche ‹ d'un écran (Profil, Stats, Réglages, Patch notes) y ramène. */
let lastTab = "#/";
const TABS = ["#/", "#/daily", "#/notions", "#/setup"];
function route() {
  const from = lastHash;
  lastHash = location.hash;
  if (!SCREENS[location.hash] && location.hash !== "#/patch-notes") lastTab = TABS.includes(location.hash) ? location.hash : "#/";
  kit.trial = {}; // un essai ne quitte pas le Setup
  setWonGrade(gradeState().index); // #551 les univers gagnés aux examens
  applyUni();
  if (from === "#/setup" && location.hash !== from) markChipsSeen(); // #693 acheter une puce n'en rend pas une autre « nouvelle »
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
  dropTrackToast();
  leaveDuelResults(); // #384 la carte et la feuille de résultat appartiennent à l'accueil
  closeProfileMenu(); // #239 le menu du profil ne survit pas à un changement d'écran
  endCareer(); // #810 ni les notions en vol ou le réveil du boss
  if (!keepsAfter(location.hash)) forgetAfter(); // #690 une grille ouverte ou l'accueil : plus rien n'attend
  if (!fichesLoaded() && needsFiches(location.hash)) return waitForFiches();
  // #262 #/<branche>/<niveau> (grille 1) ou #/<branche>/<niveau>/<grille>
  const m = location.hash.match(/^#\/([a-z]+)\/(\d)(?:\/(\d+))?$/);
  const grid = m ? gridAt(m[1], Number(m[2]), m[3] ? Number(m[3]) : 1) : undefined;
  const duelCode = parseDuelHash(location.hash);
  if (duelCode) openDuel(duelCode);
  else if (location.hash === "#/examen") playExam();
  else if (location.hash === "#/init") init();
  else if (grid) play(grid);
  else if (location.hash === "#/notions") notions();
  else if (location.hash === "#/daily") daily();
  else if (location.hash.startsWith("#/daily/")) playDaily(location.hash.slice("#/daily/".length));
  else if (location.hash === "#/setup") {
    menuMusic();
    document.title = `${IS_DEVELOP ? "[develop] " : ""}Setup · Merge Conflict`;
    const page = setupPage(); // d'abord la page : ce qui est à portée devient connu, l'onglet perd son point
    app.replaceChildren(careerBar(muteButton()), tabBar("#/setup"), page);
    guidePage("setup", Object.keys(storedSetup().owned).length > 0);
  }
  else if (SCREENS[location.hash]) {
    // #300 Profil, Stats, Réglages : un écran court chacun, depuis le menu de l'avatar
    const [title, page] = SCREENS[location.hash];
    menuMusic();
    document.title = `${IS_DEVELOP ? "[develop] " : ""}${title} · Merge Conflict`;
    const main = page(); // d'abord l'écran puis la barre et le point de l'avatar
    // #493, #822 Stats ouvert depuis le solde du Setup ou les chiffres du profil : la flèche y ramène
    app.replaceChildren(screenBar(title, muteButton(), location.hash === "#/stats" && (from === "#/setup" || from === "#/profil") ? from : lastTab), main);
  }
  else if (location.hash === "#/patch-notes") {
    menuMusic();
    document.title = `${IS_DEVELOP ? "[develop] " : ""}Patch notes · Merge Conflict`;
    app.replaceChildren(screenBar("Patch notes", muteButton(), lastTab), patchNotesPage());
  }
  else {
    if (location.hash.startsWith("#/") && location.hash !== "#/") history.replaceState(null, "", "#/"); // adresse inconnue : celle de l'accueil
    home();
  }
  window.scrollTo(0, 0);
}

/** Les écrans qui lisent le texte des fiches. L'accueil et git init s'affichent sans l'attendre. */
const needsFiches = (hash: string) => /^#\/([a-z]+\/\d|daily\/|examen|notions|pr\/)/.test(hash);

/** Attend les textes (déjà demandés au démarrage), puis reprend la route. */
function waitForFiches() {
  const hash = location.hash;
  const wait = loadingScreen();
  const late = window.setTimeout(() => location.hash === hash && app.replaceChildren(wait), 150); // parti ailleurs : on n'écrase rien // en cache : aucun écran intermédiaire
  void loadFiches().then(
    () => {
      window.clearTimeout(late);
      if (location.hash === hash) route();
    },
    () => {
      window.clearTimeout(late);
      if (location.hash !== hash) return;
      app.replaceChildren(wait);
      wait.querySelector("p")!.textContent = "Chargement impossible. Vérifie ta connexion, puis recharge la page.";
    },
  );
}

const loadingScreen = () => h("main", { class: "duel-msg" }, h("p", { role: "status" }, "Chargement…"));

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
  "#/stats": ["Stats", statsPage],
  "#/reglages": ["Réglages", settingsPage],
};

/** #482 Dans les menus (Notions, Setup, Profil…), la piste de l'accueil continue, adoucie. */
function menuMusic() {
  sound.mood("page", 0.6);
  sound.startMusic("home");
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
  // #788 « essayer » depuis le bandeau des nouveautés ouvre la grille de HEAD
  const news = patchNotesBanner(() => (head ? `#/${head.theme}/${head.level}/${head.grid}` : "#/"));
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
    h("div", { class: "homenav" }, installButton()),
    news,
    identityNotice(),
  );

  // #692 HEAD vise une grille à jouer : la dernière ouverte, ou la suivante quand elle est finie
  const head = headTarget(getHead(), mapBranches(progress), (id) => Boolean(progress[id]));
  const headId = head ? gridsOf(head.theme, head.level)[head.grid - 1].id : "";
  const since = takeHomeChanges(progress);
  const notionsWas = takeNotionsShown(gradeState().unlocked);
  // #374 Branches pliables : seule celle de HEAD est dépliée au départ, puis chaque branche garde son état
  const branches = THEMES.filter((t) => t.available).map((t) => t.id);
  const folds = initFolds(loadFolds(), branches, head?.theme);
  // une grille vient d'être gagnée : sa branche et celle où HEAD arrive se déplient
  const wonIn = ALL_GRIDS.filter((g) => since.just.includes(g.id) && !since.before[g.id]).map((g) => g.theme);
  if (wonIn.length) for (const id of [...wonIn, ...(head ? [head.theme] : [])]) folds[id] = false;
  saveFolds(folds);
  const isFolded = (id: string) => folds[id];
  const build = (first: boolean) =>
    gitGraph(progress, {
      head,
      paused: Boolean(loadGridSave(headId)),
      since: first ? since : { just: [], before: progress },
      notionsWas: first ? notionsWas : null,
      folded: new Set(branches.filter(isFolded)),
      onFold: (id) => {
        setFolded([id], !isFolded(id));
        map.el.querySelector<HTMLElement>(`[data-head="${id}"] button`)?.focus({ preventScroll: true });
        turnChevron(map.el.querySelector<HTMLElement>(`[data-head="${id}"] button`));
      },
      initDone: loadOnboarding().init === "done",
      duelMarks: loadDuelNews()?.marks,
    });
  let map = build(true);
  /** Redessine la carte, sans rien rejouer. */
  const redraw = () => {
    const y = window.scrollY;
    const fresh = build(false);
    map.el.replaceWith(fresh.el);
    map = fresh;
    window.scrollTo({ top: y });
    paintFoldAll();
  };
  const setFolded = (ids: string[], fold: boolean) => {
    const set = ids.filter((id) => isFolded(id) !== fold);
    if (!set.length) return;
    set.forEach((id) => {
      folds[id] = fold;
    });
    saveFolds(folds);
    redraw();
    map.el.animate([{ opacity: 0 }, { opacity: 1 }], 250);
  };
  const foldAll = h("button", { class: "gg-foldall", type: "button" });
  const paintFoldAll = () => {
    const any = branches.some((id) => !isFolded(id));
    foldAll.innerHTML = octicon(any ? "fold" : "unfold");
    foldAll.setAttribute("aria-label", any ? "Tout plier" : "Tout déplier");
  };
  paintFoldAll();
  foldAll.addEventListener("click", () => {
    const any = branches.some((id) => !isFolded(id));
    document.querySelector(".stash-toast")?.remove();
    const toast = h("p", { class: "rebase-toast stash-toast", role: "status" }, any ? "git stash" : "git stash pop");
    document.body.append(toast);
    window.setTimeout(() => toast.remove(), 1600);
    setFolded(branches, any);
  });
  const themes = h("section", { class: "themes" }, h("div", { class: "branches-head" }, h("h2", { class: "forkTitle" }, forkIcon(), h("span", { class: "fk-word" }, "Branches")), foldAll), saveCard(branchName(), gradeState().index), h("div", { class: "gg-layout" }, map.el));

  // #693 Des notions gagnées depuis la dernière visite : l'icône saute une fois
  const tabs = tabBar("#/", { hop: notionsWas !== null && gradeState().unlocked > notionsWas, again: () => map.arrive() });
  app.replaceChildren(
    careerBar(muteButton()), // #239 #810 barre façon app : la carrière, l'avatar et le son
    tabs,
    h(
      "main",
      { class: "home" },
      hero,
      themes,
      // Google OAuth attend un lien vers la politique de confidentialité depuis l'accueil
      h("p", { class: "muted small pf-foot" }, h("a", { href: "./confidentialite.html" }, "Confidentialité")),
    ),
  );
  void requestSync(false); // #405 notions lues, profil : ce qui a changé depuis le dernier envoi
  // #384 Résultats de défi à ouvrir ; « git pull » déplie la branche de la grille, puis l'amène à l'écran
  const dotFor = (gridId: string) => {
    const g = ALL_GRIDS.find((x) => x.id === gridId);
    return g ? dotOf(map.el, posKey({ theme: g.theme, level: g.level, grid: g.grid ?? 1 })) : null;
  };
  showDuelResults({
    reveal: async (gridId) => {
      const g = ALL_GRIDS.find((x) => x.id === gridId);
      if (g) setFolded([g.theme], false);
      const dot = dotFor(gridId);
      dot?.scrollIntoView({ block: "center", behavior: reducedMotion() ? "auto" : "smooth" });
      return dot;
    },
    marked: (gridId) => {
      redraw();
      const dot = dotFor(gridId);
      dot?.querySelector(".gg-duel")?.classList.add("new");
      return dot;
    },
  });
  // #174 Juste après git init : la promotion Stagiaire
  const initTip = takeInitHomeTip();
  // La page s'ouvre sur HEAD ; le retour d'une grille gagnée se joue une fois l'intro passée (après le retour en haut de route())
  const here = map;
  // #788 Sauf quand le bandeau est là : la page reste en haut, sinon il file sous la barre. Une grille gagnée se suit quand même.
  requestAnimationFrame(() => here.el.isConnected && !initTip && (!news || since.just.length > 0) && here.arrive());
  void introClosed().then(() => here.play());
  if (initTip) initPromotion();
  guideHome();
}

/** #748 Page Daily : ouverte, son point doré s'éteint pour la journée. */
function daily() {
  document.title = `${IS_DEVELOP ? "[develop] " : ""}Daily · Merge Conflict`;
  menuMusic();
  markDailySeen();
  app.replaceChildren(careerBar(muteButton()), tabBar("#/daily"), dailyPage());
  guidePage("daily", Object.keys(loadDays()).length > 0);
}

/** #748 La grille du jour d'une des 3 technos proposées : elle compte pour le jour où elle a été ouverte. */
function playDaily(techno: string) {
  const days = loadDays(), now = today(), day = dailyTarget(days, now), chosen = choices(now);
  const grid = day && chosen.ids.includes(techno) ? dailyGridFor(days, techno) : undefined;
  if (!grid || !day) {
    history.replaceState(null, "", "#/daily");
    return daily();
  }
  saveChoices({ ...chosen, pick: techno });
  document.title = `${IS_DEVELOP ? "[develop] " : ""}${grid.title} · Daily · Merge Conflict`;
  const { name, color } = TECHNOS[techno];
  const tips = gameTips(() => game);
  game = new Game(grid, (r) => {
    clearGridSave(grid.id);
    recordDay(day, { t: techno, g: grid.grid ?? 1, pts: r.score, errors: r.errors, on: now, at: Date.now() });
    celebrate(day);
    void requestSync(false);
    location.hash = "#/daily";
  }, undefined, { onEvent: tips, aids: true, resume: true, restart: route, branch: `daily/${techno}`, daily: { name, color } });
  game.mount(app);
  if (IS_DEVELOP) testGameBar(game, app);
  seedCells(app);
  dress(app.querySelector<HTMLElement>(".game") ?? app);
}

/** Page Notions (#169) : une branche et un niveau à la fois. */
function notions() {
  document.title = `${IS_DEVELOP ? "[develop] " : ""}Notions · Merge Conflict`;
  menuMusic();
  app.replaceChildren(careerBar(muteButton()), tabBar("#/notions"), notionsPage());
  guidePage("notions", loadOnboarding().tips.includes("onglet-notions"));
}

function play(grid: Grid, ghost?: Ghost) {
  document.title = `${IS_DEVELOP ? "[develop] " : ""}${grid.title} · Merge Conflict`;
  setHead(grid.id, grid.theme);
  markGridStart(grid.id, grid.theme); // #272 version de départ, pour « release vA → vB » à la fin
  countFirstGrid(); // #593
  const metrics = launchGrid(grid.id, !!ghost); // #805
  // #349 Duel : pas de reprise (le chrono repart de zéro, comme celui du fantôme) et les pistes au-dessus de la grille
  game = new Game(grid, (r) => end(grid, r, ghost), undefined, { onEvent: gameTips(() => game), aids: true, metrics, ...(ghost ? { duel: duelHud(ghost, grid.words.length) } : { resume: true, restart: route }) });
  game.mount(app);
  if (IS_DEVELOP) testGameBar(game, app);
  // #493 Setup : cases, curseur et touches de la partie
  seedCells(app);
  dress(app.querySelector<HTMLElement>(".game") ?? app);
  // #221 Première ouverture de la branche : sa piste est découverte
  const found = discoverTrack(grid.theme);
  // En duel, la piste attend son tour : après le fantôme et les ◆
  const opened = game;
  if (found) {
    if (ghost) window.setTimeout(() => opened?.root.isConnected && trackToast(found), 6500);
    else trackToast(found);
  }
}

/** #221 « ♪ Nouvelle piste : feature/<branche> », 3,5 s, sans bloquer le jeu : dans le vide de la barre sur ordinateur, sous elle sur téléphone. */
function trackToast(track: string, tries = 30) {
  if (!document.querySelector(".game")) return;
  // Un message à la fois : la piste attend que la bulle ◆, la bulle hint ou l'infobulle soit partie
  if (tries && document.querySelector(".lang-hint, .tok-note:not(:empty), .tip-bubble, .hud-tip:not([hidden])")) return void (trackTimer = window.setTimeout(() => trackToast(track, tries - 1), 500));
  dropTrackToast();
  const t = h("p", { class: "track-toast", role: "status", "aria-live": "polite" }, "♪ Nouvelle piste : ", h("b", {}, `feature/${track}`));
  const bar = matchMedia("(max-width: 640px)").matches && document.querySelector(".game .topbar")?.getBoundingClientRect();
  if (bar) t.style.top = `${Math.round(bar.bottom + 8)}px`;
  document.body.append(t);
  trackTimer = window.setTimeout(() => t.remove(), 3500);
}

let trackTimer = 0;
/** Le message ne survit pas à sa grille. */
function dropTrackToast() {
  clearTimeout(trackTimer);
  document.querySelector(".track-toast")?.remove();
}

/** #514 Écran de fin « le pipeline » : une page sous la barre habituelle (voir endscreen.ts). */
function end(grid: Grid, r: Result, ghost?: Ghost) {
  const duelCode = ghost?.code;
  if (!duelCode) clearGridSave(grid.id); // #273 grille finie : plus rien à reprendre (un duel ne touche pas à la partie en cours)
  const { newBest } = saveResult(grid.id, r, ghost?.owner);
  countForExam(grid.id); // #550 après un examen refusé
  finishGrid(grid.id, grid.level, !!duelCode); // #805
  void requestSync(false); // #405 git push de la progression, sans rien montrer sur l'écran de fin
  const sent = queueResult(grid.id, r, duelCode); // #347 le run part au classement (gardé hors ligne s'il ne peut pas partir)
  releaseDefis(); // #214 les fiches ratées reviennent à cette fin de grille
  // #262 Grille suivante du niveau, ou premier niveau suivant s'il est débloqué
  const prog = loadProgress();
  const infoOf = (level: number) => levelInfo(gridsOf(grid.theme, level).map((x) => x.id), (id) => Boolean(prog[id]));
  const up = gridAt(grid.theme, grid.level + 1, 1);
  const target = nextTarget(gridAt(grid.theme, grid.level, (grid.grid ?? 1) + 1), up, Boolean(up) && canPlayLevel(infoOf(grid.level), infoOf(grid.level + 1)));
  // #718 Plus de grille suivante ici : la prochaine à jouer, dans la branche puis dans les suivantes
  const next = target
    ? {
        branch: target.branch ?? "main",
        title: target.title,
        counter: nextCounter(target, grid.level, gridsOf(grid.theme, target.level).length),
        href: `#/${target.theme}/${target.level}${(target.grid ?? 1) > 1 ? `/${target.grid}` : ""}`,
      }
    : stepToPlay(grid.id, prog, grid.id);

  const theme = THEMES.find((t) => t.id === grid.theme);
  const duelOut = h("div", { class: "duel-out", role: "status", "aria-live": "polite" }, duelCode ? "Résultat du duel…" : "");
  const clientId = sent?.clientId;
  const challenge = clientId && !duelCode ? duelButton({ clientId, score: r.score, text: challengeText(r.score, theme?.short ?? grid.theme, grid.level, grid.grid ?? 1), out: duelOut }) : null;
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
    theme: { id: grid.theme, short: theme?.short ?? grid.theme, color: theme?.color, color2: theme?.color2, branch: theme?.branch },
    branch: grid.branch ?? "main",
    newBest,
    release: takeVersionBump(),
    next,
    duel: Boolean(duelCode),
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
    // Examen tenté depuis cet écran (carte XP ou colonne) : la grille suivante attendra
    page.el.addEventListener("click", (e) => {
      if (next && (e.target as Element).closest(".exam-pill")) keepAfter(next);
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
void loadFiches().catch(() => {}); // demandés tout de suite, sans retarder le premier écran
developBanner();
// #405 Avant le premier écran : un retour de Google ou GitHub est lu dans l'adresse, puis elle est nettoyée
const saveReady = startSave(function refresh() {
  if ((game && !game.stale()) || exam) return; // le prochain écran lira la progression à jour
  if (duelResultsBusy() || document.querySelector("dialog[open], .ab-menu")) window.setTimeout(refresh, 1000);
  else route();
});
route();
void saveReady.then(flushQueuedRuns);

// Un autre onglet a avancé la grille ouverte : si rien n'a été joué ici depuis, on la relit plutôt que de l'écraser
window.addEventListener("storage", (e) => {
  if (e.key?.endsWith("grid-saves:v1") && game?.stale()) route();
});

// Le jour a changé pendant que l'app restait ouverte : les onglets (page Daily, pastille) se recalculent
let shownDay = today();
function checkDay() {
  if (document.hidden || today() === shownDay || !TABS.includes(location.hash || "#/")) return;
  shownDay = today();
  route();
}
document.addEventListener("visibilitychange", checkDay);
window.setInterval(checkDay, 30_000);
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
