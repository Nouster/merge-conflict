import "./style.css";
import { GRIDS, LEVELS, THEMES, gridFor } from "./config";
import { h } from "./dom";
import { COMMIT, IS_DEVELOP } from "./env";
import { playIntro, shouldPlayIntro } from "./intro";
import { sound } from "./audio";
import { Game } from "./game";
import { ficheExists, fichesOf, openFiche } from "./fiche";
import { loadDefis, releaseDefis } from "./defis";
import { ctaText, gridSummary } from "./defiscore";
import { gitGraph, nextLevel, takeGraphDraw } from "./graph";
import { patchNotesBanner, patchNotesButton, patchNotesPage } from "./patchnotes";
import { ensureReadState, isNotionUnlocked } from "./notions";
import { notionsPage, saveBranch } from "./notionspage";
import { ensureGradeSeen, nextGradeBlock } from "./grades";
import { discoverTrack, getHead, loadProgress, saveResult, setHead, takeHomeChanges } from "./storage";
import { branchName, identityNotice, profilePage } from "./profile";
import { closeProfileMenu, homeBar, screenBar } from "./appbar";
import { muteButton } from "./mute";
import { applyPrefs } from "./settings";
import { reducedMotion } from "./fx";
import { ciRun } from "./endscreen";
import { checkRow } from "./checks";
import { startOffline } from "./offline";
import { installButton, startInstall } from "./install";
import { helpButton } from "./help";
import { closeBubble, gameTips } from "./tips";
import { needsInit, loadOnboarding } from "./onboarding";
import { playInit, showHomeTip, takeInitHomeTip } from "./gitinit";
import { HotfixRun, graphIncidents, hotfixHome, markShown, openHotfix, syncHotfix } from "./hotfix";
import type { Grid, Result } from "./types";
import { migrateWordHistory } from "./wordhistory";
import { initSound } from "./mute";

const app = document.getElementById("app")!;
applyPrefs();
ensureReadState(); // #169 notions déjà débloquées avant cette version : comptées comme lues
ensureGradeSeen(); // #170 grade déjà atteint : pas de promotion rejouée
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
  const m = location.hash.match(/^#\/([a-z]+)\/(\d)$/);
  const grid = m ? gridFor(m[1], Number(m[2])) : undefined;
  if (hf) playHotfix(Number(hf[1]));
  else if (location.hash === "#/init") init();
  else if (grid) play(grid);
  else if (location.hash === "#/notions") notions();
  else if (location.hash === "#/profil") {
    sound.leaveMusic();
    document.title = `${IS_DEVELOP ? "[develop] " : ""}Profil · Merge Conflict`;
    app.replaceChildren(screenBar("Profil", [muteButton()]), profilePage());
  }
  else if (location.hash === "#/patch-notes") {
    sound.leaveMusic();
    document.title = `${IS_DEVELOP ? "[develop] " : ""}Patch notes · Merge Conflict`;
    app.replaceChildren(screenBar("Patch notes", [muteButton()]), patchNotesPage());
  }
  else home();
  window.scrollTo(0, 0);
}

let hotfixHash = "";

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
    h("nav", { class: "homenav" }, h("a", { class: "btn", href: "#/notions" }, "📚 Notions ", h("small", { class: "muted" }, notionCount())), patchNotesButton(), installButton()),
    patchNotesBanner(),
    identityNotice(),
    hf.top,
    h("p", { class: "lead" }, "Des mots croisés pour développeurs. Chaque case où deux mots se croisent est un conflit à résoudre. Les cases dorées cachent le ", h("strong", {}, "merge final"), " : trouve-le avant d'avoir fini la grille."),
  );

  // Ordinateur : un clic sélectionne le commit et ouvre le détail ; un second clic (ou le bouton) lance le niveau.
  // Téléphone : pas de panneau, le lien lance directement le niveau.
  const wide = () => matchMedia("(min-width: 900px)").matches;
  const detail = h("aside", { class: "gg-detail", "aria-live": "polite" });
  const select = (theme: string, level: number) => {
    const g = gridFor(theme, level);
    const t = THEMES.find((x) => x.id === theme);
    if (!g || !t) return;
    detail.classList.remove("hf-side");
    graph.querySelectorAll(".sel").forEach((a) => {
      a.classList.remove("sel");
      a.removeAttribute("aria-current");
    });
    const row = graph.querySelector<HTMLElement>(`a.level[data-theme="${theme}"][data-level="${level}"]`);
    row?.classList.add("sel");
    row?.setAttribute("aria-current", "true");
    const p = progress[g.id];
    const words = [...g.words.map((w) => w.answer), g.mystery.answer];
    const unlocked = words.filter((m) => isNotionUnlocked(theme, m)).length;
    detail.style.setProperty("--c", t.color);
    detail.replaceChildren(
      h("p", { class: "gg-d-ref" }, `${t.branch} · ${t.name}`),
      h("h3", {}, `Niveau ${level} · ${g.title}`),
      h("p", { class: "gg-d-checks" }, checkRow(p?.stars ?? 0), " ", h("small", { class: "muted" }, p ? `${p.stars}/3 checks · record ${p.best} · ${p.plays} partie${p.plays > 1 ? "s" : ""}` : "pas encore joué")),
      h("p", { class: "muted small" }, LEVELS.find((l) => l.level === level)?.summary ?? ""),
      h("p", { class: "muted small" }, `${unlocked}/${words.length} notions débloquées sur cette grille`),
      h("a", { class: "btn primary gg-play", href: `#/${theme}/${level}` }, p ? "Rejouer" : "git checkout → Jouer"),
    );
  };
  const graph = gitGraph(progress, {
    head: getHead(),
    initDone: loadOnboarding().init === "done",
    incidents: graphIncidents(hfState),
    onIncident: (n, el) => {
      if (!wide()) return hf.reopen(n); // téléphone : l'alerte revient, sans lancer le hotfix
      const card = hf.side(n);
      if (!card) return;
      graph.querySelectorAll(".sel").forEach((a) => {
        a.classList.remove("sel");
        a.removeAttribute("aria-current");
      });
      el.classList.add("sel");
      el.setAttribute("aria-current", "true");
      detail.style.setProperty("--c", "#f85149");
      detail.classList.add("hf-side");
      detail.replaceChildren(...card);
    },
    draw: takeGraphDraw(),
    progressSince: takeHomeChanges(progress),
    onLevel: (theme, level, el, e) => {
      if (!wide() || el.classList.contains("sel")) return; // second clic : on joue
      e.preventDefault();
      select(theme, level);
    },
  });
  markShown(hfState);
  const themes = h("section", { class: "themes" }, h("h2", {}, "Branches"), h("div", { class: "gg-layout" }, graph, detail), hf.note);
  const start = nextLevel(progress) ?? { theme: THEMES[0].id, level: 1 };
  select(start.theme, start.level);

  // #148 Le niveau qui vient de changer s'anime : on l'amène à l'écran s'il est plus bas (après le retour en haut de route())
  const justRow = graph.querySelector<HTMLElement>(".gg-just");
  if (justRow)
    requestAnimationFrame(() => {
      const r = justRow.getBoundingClientRect();
      if (r.bottom > window.innerHeight || r.top < 0) justRow.scrollIntoView({ block: "center", behavior: reducedMotion() ? "auto" : "smooth" });
    });

  app.replaceChildren(
    homeBar(helpButton(), muteButton()), // #239 barre façon app : logo, git help, son, profil
    h("main", { class: "home" }, hero, nextGradeBlock(), themes),
    h("footer", { class: "foot muted" }, `${GRIDS.length} grilles`),
  );
  // #174 Juste après git init : la dernière bulle désigne le commit initial sur main
  if (takeInitHomeTip()) {
    const row = graph.querySelector<HTMLElement>(".gg-init");
    showHomeTip(row, () => (location.hash = `#/${start.theme}/${start.level}`));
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
  app.replaceChildren(screenBar("Notions", [muteButton()]), notionsPage());
}

function play(grid: Grid) {
  document.title = `${IS_DEVELOP ? "[develop] " : ""}${grid.title} · Merge Conflict`;
  setHead(grid.id);
  game = new Game(grid, (r) => end(grid, r), undefined, { topExtra: [helpButton()], onEvent: gameTips(() => game) });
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
function end(grid: Grid, r: Result) {
  const { newBest } = saveResult(grid.id, r);
  sound.sfx("end", 0, r.stars);
  releaseDefis(); // #214 les fiches ratées reviennent à cette fin de grille
  const next = gridFor(grid.theme, grid.level + 1);
  const run = ciRun(grid, r, { build: loadProgress()[grid.id]?.plays ?? 1, newBest });
  const after = h(
    "div",
    { class: "ci-after", hidden: true },
    run.summary,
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
      next ? h("a", { class: "btn primary", href: `#/${next.theme}/${next.level}` }, `Niveau ${next.level} →`) : null,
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
}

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

window.addEventListener("hashchange", route);
developBanner();
route();
if (shouldPlayIntro()) playIntro();
