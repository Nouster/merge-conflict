import "./style.css";
import { GRIDS, LEVELS, SCORE, THEMES, TOKEN_COST, gridFor } from "./config";
import { h } from "./dom";
import { Game } from "./game";
import { loadProgress, saveResult } from "./storage";
import type { Grid, Result } from "./types";

const app = document.getElementById("app")!;
let game: Game | null = null;

function route() {
  game?.destroy();
  game = null;
  const m = location.hash.match(/^#\/([a-z]+)\/(\d)$/);
  const grid = m ? gridFor(m[1], Number(m[2])) : undefined;
  if (grid) play(grid);
  else home();
  window.scrollTo(0, 0);
}

function stars(n: number, max = 3) {
  return h("span", { class: "stars", "aria-label": `${n} étoile${n > 1 ? "s" : ""} sur ${max}` }, "★".repeat(n) + "☆".repeat(max - n));
}

function home() {
  document.title = "Merge Conflict · mots croisés pour devs";
  const progress = loadProgress();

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
      h("span", { class: "theirs" }, ">>>>>>> feature/toi"),
    ),
    h("h1", {}, "Merge ", h("span", { class: "accent" }, "Conflict")),
    h("p", { class: "lead" }, "Des mots croisés pour développeurs. Chaque case où deux mots se croisent est un conflit à résoudre. Les cases dorées cachent le ", h("strong", {}, "merge final"), " : trouve-le avant d'avoir fini la grille."),
  );

  const themes = h(
    "section",
    { class: "themes" },
    h("h2", {}, "Branches"),
    h(
      "div",
      { class: "theme-grid" },
      ...THEMES.map((t) => {
        if (!t.available)
          return h("article", { class: "theme locked" }, h("h3", {}, t.short), h("p", { class: "muted" }, t.name), h("p", { class: "soon" }, "🔒 bientôt"));
        return h(
          "article",
          { class: "theme" },
          h("div", { class: "theme-head" }, h("h3", {}, t.short), h("code", { class: "muted" }, t.branch)),
          h("p", { class: "muted" }, t.name),
          h(
            "div",
            { class: "levels" },
            ...LEVELS.map((l) => {
              const g = gridFor(t.id, l.level);
              if (!g) return null;
              const p = progress[g.id];
              return h(
                "a",
                { class: "level", href: `#/${t.id}/${l.level}` },
                h("span", { class: "lnum" }, `N${l.level}`),
                h("span", { class: "ltitle" }, g.title, h("small", { class: "muted" }, l.summary)),
                h("span", { class: "lscore" }, stars(p?.stars ?? 0), p ? h("small", { class: "muted" }, `record ${p.best}`) : h("small", { class: "muted" }, "à jouer")),
              );
            }),
          ),
        );
      }),
    ),
  );

  const rules = h(
    "section",
    { class: "how" },
    h("h2", {}, "Comment marquer des points"),
    h(
      "ul",
      {},
      h("li", {}, h("strong", {}, "Mots : "), `${SCORE.wordBase} points + ${SCORE.perLetter} par lettre.`),
      h("li", {}, h("strong", {}, "Validation : "), "tape tes lettres librement, puis valide le mot (bouton ou Entrée). Une faute de frappe corrigée avant de valider ne compte pas. Au niveau 3, c'est le « git merge » qui vérifie toute la grille."),
      h("li", {}, h("strong", {}, "Combo : "), "enchaîne les mots validés sans erreur, jusqu'à ×3."),
      h("li", {}, h("strong", {}, "Merge final : "), `à toi de le reconstituer avec les cases dorées : il n'est jamais révélé. ${SCORE.mysteryBase} points, plus jusqu'à ${SCORE.mysteryEarlyMax} de bonus si tu le trouves tôt. Une mauvaise proposition coûte ${SCORE.mysteryWrong}. La grille n'est terminée qu'une fois le merge final trouvé.`),
      h("li", {}, h("strong", {}, "Jetons de debug ◆ : "), `révéler une lettre (${TOKEN_COST.letter}), vérifier un mot (${TOKEN_COST.check}), révéler un mot (${TOKEN_COST.word}). Chaque jeton gardé vaut ${SCORE.tokenLeft} points à la fin.`),
      h("li", {}, h("strong", {}, "Étoiles : "), "★ grille finie · ★ 2 erreurs au plus · ★ merge final trouvé avant la fin de la grille."),
    ),
    h("p", { class: "muted small" }, "Au clavier : Entrée pour valider le mot, flèches pour se déplacer, Tab pour changer de mot, Espace pour changer de sens."),
  );

  app.replaceChildren(
    h("main", { class: "home" }, hero, themes, rules),
    h("footer", { class: "foot muted" }, `${GRIDS.length} grilles · `, h("a", { href: "https://github.com/Nouster/merge-conflict" }, "code source")),
  );
}

function play(grid: Grid) {
  document.title = `${grid.title} · Merge Conflict`;
  game = new Game(grid, (r) => end(grid, r));
  game.mount(app);
}

function end(grid: Grid, r: Result) {
  const { newBest } = saveResult(grid.id, r);
  const next = gridFor(grid.theme, grid.level + 1);
  const dialog = h(
    "dialog",
    { class: "end" },
    h("p", { class: "merged" }, "✓ Branch merged"),
    h("h2", {}, `${grid.title}`),
    h("p", { class: "big" }, String(r.score), h("small", {}, " points")),
    stars(r.stars),
    newBest ? h("p", { class: "best" }, "Nouveau record !") : null,
    h(
      "ul",
      { class: "recap muted" },
      h("li", {}, `Merge final : ${grid.mystery.answer}${r.mysteryEarly ? " (trouvé avant la fin ✓)" : ""}`),
      h("li", {}, `Erreurs : ${r.errors}`),
      h("li", {}, `Jetons gardés : ${r.tokensLeft} (+${r.tokensLeft * SCORE.tokenLeft})`),
    ),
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
      h("a", { class: "btn", href: "#/" }, "Accueil"),
    ),
  );
  dialog.addEventListener("close", () => dialog.remove());
  dialog.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => dialog.close()));
  document.body.append(dialog);
  dialog.showModal();
}

window.addEventListener("hashchange", route);
route();
