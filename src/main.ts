import "./style.css";
import { COMBO_TIERS, GRIDS, LEVELS, SCORE, THEMES, TOKEN_COST, gridFor } from "./config";
import { h } from "./dom";
import { COMMIT, IS_DEVELOP } from "./env";
import { playIntro, shouldPlayIntro } from "./intro";
import { sound } from "./audio";
import { Game } from "./game";
import { fichesOf, openFiche } from "./fiche";
import { gitGraph, nextLevel, takeGraphDraw } from "./graph";
import { patchNotesBanner, patchNotesButton, patchNotesPage } from "./patchnotes";
import { isNotionUnlocked } from "./notions";
import { getHead, loadProgress, saveResult, setHead } from "./storage";
import { branchName, identityNotice, profileChip, profilePage } from "./profile";
import { applyPrefs } from "./settings";
import { startOffline } from "./offline";
import { installButton, startInstall } from "./install";
import type { Grid, Result } from "./types";

const app = document.getElementById("app")!;
applyPrefs();
startOffline();
startInstall();
let game: Game | null = null;

function route() {
  game?.destroy();
  game = null;
  const m = location.hash.match(/^#\/([a-z]+)\/(\d)$/);
  const grid = m ? gridFor(m[1], Number(m[2])) : undefined;
  if (grid) play(grid);
  else if (location.hash === "#/notions") notions();
  else if (location.hash === "#/profil") {
    document.title = `${IS_DEVELOP ? "[develop] " : ""}Profil · Merge Conflict`;
    app.replaceChildren(profilePage());
  }
  else if (location.hash === "#/patch-notes") {
    document.title = `${IS_DEVELOP ? "[develop] " : ""}Patch notes · Merge Conflict`;
    app.replaceChildren(patchNotesPage());
  }
  else home();
  window.scrollTo(0, 0);
}

function stars(n: number, max = 3, animateFrom = -1) {
  const label = `${n} étoile${n > 1 ? "s" : ""} sur ${max}`;
  if (animateFrom < 0) return h("span", { class: "stars", "aria-label": label }, "★".repeat(n) + "☆".repeat(max - n));
  // Fin de partie : les étoiles apparaissent une à une
  return h(
    "span",
    { class: "stars", "aria-label": label },
    ...Array.from({ length: max }, (_, i) => {
      const s = h("span", { class: "star" }, i < n ? "★" : "☆");
      s.style.animationDelay = `${animateFrom + i * 300}ms`;
      return s;
    }),
  );
}

function home() {
  document.title = `${IS_DEVELOP ? "[develop] " : ""}Merge Conflict · mots croisés pour devs`;
  const progress = loadProgress();

  const hero = h(
    "header",
    { class: "hero" },
    profileChip(),
    h(
      "pre",
      { class: "markers", "aria-hidden": "true" },
      h("span", { class: "ours" }, "<<<<<<< HEAD"),
      "\n",
      h("span", { class: "sep" }, "======="),
      "\n",
      h("span", { class: "theirs" }, `>>>>>>> feature/${branchName()}`),
    ),
    h("h1", {}, "Merge ", h("span", { class: "accent" }, "Conflict")),
    h("nav", { class: "homenav" }, h("a", { class: "btn", href: "#/notions" }, "📚 Notions ", h("small", { class: "muted" }, notionCount())), patchNotesButton(), installButton()),
    patchNotesBanner(),
    identityNotice(),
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
    graph.querySelectorAll("a.level.sel").forEach((a) => {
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
      h("p", {}, stars(p?.stars ?? 0), " ", h("small", { class: "muted" }, p ? `record ${p.best} · ${p.plays} partie${p.plays > 1 ? "s" : ""}` : "pas encore joué")),
      h("p", { class: "muted small" }, LEVELS.find((l) => l.level === level)?.summary ?? ""),
      h("p", { class: "muted small" }, `${unlocked}/${words.length} notions débloquées sur cette grille`),
      h("a", { class: "btn primary gg-play", href: `#/${theme}/${level}` }, p ? "Rejouer" : "git checkout → Jouer"),
    );
  };
  const graph = gitGraph(progress, {
    head: getHead(),
    draw: takeGraphDraw(),
    onLevel: (theme, level, el, e) => {
      if (!wide() || el.classList.contains("sel")) return; // second clic : on joue
      e.preventDefault();
      select(theme, level);
    },
  });
  const themes = h("section", { class: "themes" }, h("h2", {}, "Branches"), h("div", { class: "gg-layout" }, graph, detail));
  const start = nextLevel(progress) ?? { theme: THEMES[0].id, level: 1 };
  select(start.theme, start.level);

  const rules = h(
    "section",
    { class: "how" },
    h("h2", {}, "Comment marquer des points"),
    h(
      "ul",
      {},
      h("li", {}, h("strong", {}, "Mots : "), `${SCORE.wordBase} points + ${SCORE.perLetter} par lettre.`),
      h("li", {}, h("strong", {}, "Commit : "), "tape tes lettres librement, puis fais un « commit » du mot (bouton ou Entrée) : c'est là qu'il est vérifié. Une faute de frappe corrigée avant le commit ne compte pas. Au niveau 3, pas de commit : remplis toute la grille, puis un seul « git merge » vérifie tout d'un coup."),
      h("li", {}, h("strong", {}, "Combo : "), "enchaîne les mots validés sans erreur, jusqu'à ×3 (git push --force). Tiens ×3 pendant 2 mots : +1 jeton de debug ◆."),
      h("li", {}, h("strong", {}, "Merge final : "), `à toi de le reconstituer avec les cases dorées : il n'est jamais révélé. ${SCORE.mysteryBase} points, plus jusqu'à ${SCORE.mysteryEarlyMax} de bonus si tu le trouves tôt. Une mauvaise proposition coûte ${SCORE.mysteryWrong}. La grille n'est terminée qu'une fois le merge final trouvé.`),
      h("li", {}, h("strong", {}, "Jetons de debug ◆ : "), `révéler une lettre (${TOKEN_COST.letter}), linter un mot, aux niveaux 2 et 3 (${TOKEN_COST.check}), révéler un mot (${TOKEN_COST.word}). Chaque jeton gardé vaut ${SCORE.tokenLeft} points à la fin.`),
      h("li", {}, h("strong", {}, "Étoiles : "), "★ grille finie · ★ 2 erreurs au plus (au niveau 1, chaque commit d'un mot faux compte) · ★ merge final trouvé avant d'avoir validé tous les mots."),
    ),
    h("p", { class: "muted small" }, "Au clavier : Entrée pour faire le commit du mot (ou le merge au niveau 3), flèches pour se déplacer, Tab pour changer de mot, Espace pour changer de sens."),
  );

  app.replaceChildren(
    h("main", { class: "home" }, hero, themes, rules),
    h("footer", { class: "foot muted" }, `${GRIDS.length} grilles · `, h("a", { href: "https://github.com/Nouster/merge-conflict" }, "code source")),
  );
}

/** Écran de fin (#131) : la plus longue série de la partie, avec le palier atteint. */
function bestStreakLine(n: number) {
  const tier = COMBO_TIERS[SCORE.combo[Math.min(n, SCORE.combo.length - 1)]];
  return h(
    "p",
    { class: "streak-best after" },
    "Meilleure série : ",
    h("strong", {}, n === 0 ? "aucun commit d'affilée" : `${n} commit${n > 1 ? "s" : ""} d'affilée`),
    tier ? h("span", { class: "cg-tier" }, tier) : null,
  );
}

/** « 12 / 34 » : notions débloquées sur l'ensemble des thèmes disponibles. */
function notionCount() {
  const all = THEMES.filter((t) => t.available).flatMap((t) => fichesOf(t.id).map((f) => isNotionUnlocked(t.id, f.mot)));
  return `${all.filter(Boolean).length} / ${all.length}`;
}

/** Page Notions : toutes les fiches débloquées pour réviser, les autres verrouillées sans titre. */
function notions() {
  document.title = `${IS_DEVELOP ? "[develop] " : ""}Notions · Merge Conflict`;
  const themes = THEMES.filter((t) => t.available && fichesOf(t.id).length);
  const total = themes.reduce((n, t) => n + fichesOf(t.id).length, 0);
  const unlocked = themes.reduce((n, t) => n + fichesOf(t.id).filter((f) => isNotionUnlocked(t.id, f.mot)).length, 0);
  const first = gridFor("poo", 1);

  app.replaceChildren(
    h(
      "main",
      { class: "home notions" },
      h("p", {}, h("a", { class: "back", href: "#/" }, "← Accueil")),
      h("h1", {}, "Notions"),
      h("p", { class: "lead", id: "notion-count" }, h("strong", {}, `${unlocked} / ${total}`), " notions débloquées"),
      unlocked === 0
        ? h(
            "div",
            { class: "notions-empty" },
            h("p", {}, "Aucune notion débloquée pour l'instant. Chaque mot trouvé dans une grille débloque sa fiche : définition, analogie, exemple concret (Java, SQL, shell…) et pièges à éviter."),
            first ? h("a", { class: "btn primary", href: `#/${first.theme}/${first.level}` }, "Jouer la première grille →") : null,
          )
        : null,
      ...themes.map((t) =>
        h(
          "section",
          { class: "notion-theme" },
          h("h2", {}, t.short, " ", h("small", { class: "muted" }, t.name)),
          ...LEVELS.map((l) => {
            const list = fichesOf(t.id).filter((f) => f.niveau === l.level);
            if (!list.length) return null;
            const got = list.filter((f) => isNotionUnlocked(t.id, f.mot)).length;
            return h(
              "div",
              { class: "notion-level" },
              h("h3", {}, `Niveau ${l.level}`, h("small", { class: "muted" }, ` · ${got} / ${list.length}`)),
              h(
                "ul",
                { class: "notion-list" },
                ...list.map((f) =>
                  isNotionUnlocked(t.id, f.mot)
                    ? h("li", {}, h("button", { class: "notion", type: "button", onclick: () => openFiche(t.id, f.mot) }, f.titre))
                    : h("li", {}, h("span", { class: "notion locked" }, "🔒 À débloquer en jouant")),
                ),
              ),
            );
          }),
        ),
      ),
    ),
  );
}

function play(grid: Grid) {
  document.title = `${IS_DEVELOP ? "[develop] " : ""}${grid.title} · Merge Conflict`;
  setHead(grid.id);
  game = new Game(grid, (r) => end(grid, r));
  game.mount(app);
}

/** Fin de partie façon terminal : git merge, tapé ligne par ligne. */
function terminal(grid: Grid) {
  const branch = THEMES.find((t) => t.id === grid.theme)?.branch ?? grid.theme;
  const n = grid.words.length;
  const lines: [string, string][] = [
    ["prompt", `$ git merge ${branch}/niveau-${grid.level}`],
    ["", `Auto-merging grille-${grid.theme}.txt`],
    ["", `${n} conflits résolus, 0 restant`],
    ["", "Merge made by the 'mots-croisés' strategy."],
  ];
  return h(
    "div",
    { class: "term" },
    ...lines.map(([cls, text], i) => {
      const l = h("div", { class: `tl ${cls}` }, text);
      l.style.animationDelay = `${150 + i * 300}ms`;
      return l;
    }),
    (() => {
      const l = h("p", { class: "tl merged" }, "✓ Branch merged");
      l.style.animationDelay = "1450ms";
      return l;
    })(),
  );
}

function end(grid: Grid, r: Result) {
  const { newBest } = saveResult(grid.id, r);
  sound.sfx("end", 0, r.stars);
  const next = gridFor(grid.theme, grid.level + 1);
  const dialog = h(
    "dialog",
    { class: "end" },
    terminal(grid),
    h("div", { class: "after" }, h("h2", {}, `${grid.title}`), h("p", { class: "big" }, String(r.score), h("small", {}, " points"))),
    stars(r.stars, 3, 2000),
    newBest ? h("p", { class: "best after" }, "Nouveau record !") : null,
    h(
      "ul",
      { class: "recap after", "aria-label": "Conditions des étoiles" },
      h("li", { class: "star-ok" }, "★ Grille finie"),
      h(
        "li",
        { class: r.errors <= 2 ? "star-ok" : "star-ko" },
        r.errors <= 2 ? "★ " : "☆ ",
        `2 erreurs au plus · tu en as fait ${r.errors}`,
      ),
      h(
        "li",
        { class: r.mysteryEarly ? "star-ok" : "star-ko" },
        r.mysteryEarly ? "★ " : "☆ ",
        `Merge final trouvé avant d'avoir validé tous les mots · ${grid.mystery.answer}${r.mysteryEarly ? "" : " (trouvé après)"}`,
      ),
      h("li", {}, `Jetons gardés : ${r.tokensLeft} (+${r.tokensLeft * SCORE.tokenLeft})`),
    ),
    bestStreakLine(r.bestStreak),
    h(
      "details",
      { class: "facts after" },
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
      { class: "actions after" },
      next ? h("a", { class: "btn primary", href: `#/${next.theme}/${next.level}` }, `Niveau ${next.level} →`) : null,
      h("button", { class: "btn", onclick: () => { dialog.close(); route(); } }, "Rejouer"),
      h("a", { class: "btn", href: "#/notions" }, "Voir les notions débloquées"),
      h("a", { class: "btn", href: "#/" }, "Accueil"),
    ),
  );
  dialog.addEventListener("close", () => dialog.remove());
  dialog.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => dialog.close()));
  document.body.append(dialog);
  dialog.showModal();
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
