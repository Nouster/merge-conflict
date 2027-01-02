// #174 git help, #459 quatre thèmes pliables : fenêtre de terminal ouverte depuis le menu de l'avatar (#300).
import { closeOnBack } from "./backclose";
import { chevron } from "./chevron";
import { GRADE_DEFS } from "./careercore";
import { h } from "./dom";
import { SCORE, wordBase } from "./scorecore";
import { reducedMotion } from "./fx";
import { gradeState } from "./grades";
import { HELP_CHANGE, SEEN_TIPS, loadOnboarding, markRead } from "./onboarding";
import { branchName } from "./profile";
import { partsHtml } from "./tips";

/** Les entrées suivies par chaque thème, pour la pastille de nouveauté. */
const THEME_IDS = {
  jouer: ["saisie", "croisement", "erreur", "niveau2", "niveau3", "combo"],
  compter: ["score", "prix", "jetons", "merge"],
  progresser: ["checks", "defis"],
  revoir: [] as string[],
};
type ThemeId = keyof typeof THEME_IDS;

/** Entrée nouvelle : rencontrée en jouant, pas encore lue. */
function isNew(id: string) {
  const s = loadOnboarding();
  return !s.read.includes(id) && s.met.includes(id);
}

export const hasNew = () => Object.values(THEME_IDS).some((ids) => ids.some(isNew));

/** Un morceau de HTML fixe, écrit ici (aucune donnée du joueur). */
const html = (cls: string, s: string) => h("div", { class: cls, html: s });
const p = (s: string, cls = "gh-t") => h("p", { class: cls, html: s });

/** Les points de la démonstration : un mot de 6 lettres au niveau 1, selon le barème. */
const COMBO_PTS = SCORE.combo.slice(1).map((m) => Math.round(wordBase(6, 1) * m));
const COMBO_ALT = `Combo : 1er mot ×1, ${COMBO_PTS[0]} points ; 2e ×1,5, ${COMBO_PTS[1]} ; 3e ×2, ${COMBO_PTS[2]} ; 4e ×2,5, ${COMBO_PTS[3]} ; 5e et suivants ×3, ${COMBO_PTS[4]}. Une erreur remet à ×1.`;

/** La démonstration du combo : elle joue seule, « Revoir » la relance. */
function combo() {
  const demo = () =>
    html(
      "gx",
      `<div class="gx-st" role="img" aria-label="${COMBO_ALT}">${["×1", "×1,5", "×2", "×2,5", "×3"].map((m) => `<div class="gx-s">${m}</div>`).join("")}</div>
<div class="gx-l" aria-hidden="true"><span>1er mot</span><span>2e</span><span>3e</span><span>4e</span><span>5e et +</span></div>
<div class="gx-l gx-pt" aria-hidden="true">${COMBO_PTS.map((n) => `<span>+${n}</span>`).join("")}</div>
<div class="gx-row"><span>Mot de 6 lettres. Une erreur : retour à ×1.</span><span class="gx-err" aria-hidden="true">✗ erreur</span></div>`,
    );
  let cur = demo();
  const again = h("button", { class: "gx-re", type: "button" }, "↻ Revoir");
  again.addEventListener("click", () => {
    const next = demo();
    next.classList.add("now");
    cur.replaceWith(next);
    cur = next;
  });
  return [cur, h("div", { class: "gx-end" }, again)];
}

function jouer() {
  return [
    p('Le <b class="gh-g">combo</b> : des mots justes d\'affilée valent plus.'),
    ...combo(),
    p('Niveau 1 : lettres fausses en <span class="gh-r">rouge</span>, sans point perdu. Niveau 2 : rouge et −50. Niveau 3 : juste ou faux, −50.', "gh-m"),
  ];
}

const line = (mark: string, cls: string, text: string) => html("gx-li", `<b class="${cls}">${mark}</b><span>${text}</span>`);

function compter() {
  return [
    p('Un mot trouvé rapporte 25 points au niveau 1, 50 au niveau 2 et 75 au niveau 3, plus 5 points par lettre. Au niveau 1, COMMIT vaut donc <b class="gh-o">55 points</b>, et jusqu\'à <b class="gh-o">165</b> avec le combo.'),
    line("−50", "gh-r", "Aux niveaux 2 et 3, un mot faux te fait perdre 50 points."),
    line("+210", "gh-o", "Un mot qui croise des mots déjà trouvés gagne un bonus, multiplié par le combo : 10 points pour un seul, jusqu'à 210 pour six."),
    line("◆", "gh-o", "Un debug te permet de révéler une lettre. Avec deux debugs, tu révèles un mot entier, mais il ne rapporte aucun point. Une aide ne casse pas le combo. Chaque debug gardé à la fin vaut 100 points. 5 mots d'affilée : +1 debug (une fois par grille, 5 au plus en main)."),
    line("+3000", "gh-o", "Merge final. Devine le mot caché dans les cases dorées : jusqu'à 3 000 points, au prorata des lettres qui te manquent. Terminer la grille rapporte 1 000 points de plus."),
  ];
}

function progresser() {
  // #615 Les seuils réels : ils suivent la taille du catalogue
  const need = gradeState().progress.map((x) => x.total);
  const shown = GRADE_DEFS.slice(0, 5);
  return [
    p("Chaque notion débloquée te rapproche du grade suivant."),
    h(
      "ul",
      { class: "gx-grades" },
      ...shown.map((g, i) => h("li", { style: `--c: ${g.color}` }, h("i", { "aria-hidden": "true" }), h("span", {}, g.name), h("em", {}, i ? String(need[i]) : `${need[i]} notions`))),
    ),
    p(`${GRADE_DEFS.length - shown.length} autres grades ensuite, jusqu'à ${GRADE_DEFS[GRADE_DEFS.length - 1].name}.`, "gh-m"),
    p('<b class="gh-b2">Checks</b> : grille finie, 2 erreurs au plus (3 sur une grille de plus de 20 mots), merge trouvé avant le dernier mot.', "gh-m"),
  ];
}

function revoir(replay: () => void) {
  const seen = loadOnboarding().tips;
  const out = h("div", { class: "gx-bub", "aria-live": "polite", hidden: true });
  const chips = SEEN_TIPS.filter(([, t]) => seen.includes(t.id)).map(([label, t]) => {
    const b = h("button", { class: "gx-chip", type: "button", "aria-pressed": "false" }, label);
    b.addEventListener("click", () => {
      chips.forEach((c) => c.setAttribute("aria-pressed", String(c === b)));
      out.replaceChildren(h("b", { class: "gh-o" }, "hint:"), " ", ...partsHtml(t.text));
      out.hidden = false;
    });
    return b;
  });
  return [
    p(chips.length ? "Une bulle est partie trop vite ? Touche-la." : "Les bulles vues en jouant se rangent ici."),
    h("div", { class: "gx-chips" }, ...chips),
    out,
    h("button", { class: "gh-run", type: "button", onclick: replay }, "$ git init --replay"),
  ];
}

/** Le petit graphe qui se dessine à l'ouverture. */
const GRAPH = `<svg viewBox="0 0 250 70" aria-hidden="true">
<path class="gh-line" d="M10 35H120" stroke="#3fb950" pathLength="220"/>
<path class="gh-line" d="M120 35C150 35 150 12 180 12H240" stroke="#58a6ff" pathLength="220" style="animation-delay:.6s"/>
<path class="gh-line" d="M120 35C150 35 150 58 180 58H240" stroke="#f0b429" pathLength="220" style="animation-delay:.9s"/>
${[[10, 35, 0.1], [120, 35, 0.5], [180, 12, 1], [180, 58, 1.2], [240, 12, 1.4]].map(([x, y, d]) => `<circle class="gh-dot" cx="${x}" cy="${y}" r="6" style="animation-delay:${d}s"/>`).join("")}</svg>`;

/** La fenêtre git help. */
export function openHelp(opener?: HTMLElement) {
  document.querySelector(".gh-overlay")?.remove();
  const close = () => {
    overlay.remove();
    opener?.focus();
  };
  const replay = () => {
    overlay.remove();
    location.hash = "#/init";
  };

  const themes: [ThemeId, string, string, () => (Node | string)[]][] = [
    ["jouer", "Jouer", "Tape un mot, commit. Les mots se croisent.", jouer],
    ["compter", "Compter", "Un mot trouvé rapporte, une erreur coûte.", compter],
    ["progresser", "Progresser", "Chaque notion te fait monter de grade.", progresser],
    ["revoir", "Revoir", "Une bulle partie ? Elle revient ici.", () => revoir(replay)],
  ];
  const cards = themes.map(([id, name, sub, content], i) => {
    const dot = h("span", { class: "gh-new", role: "img", "aria-label": "nouveau", title: "nouveau", hidden: !THEME_IDS[id].some(isNew) });
    const det = h("div", { class: "gh-det", id: `gh-${id}`, hidden: true });
    const btn = h(
      "button",
      { class: "gh-sum", type: "button", "aria-expanded": "false", "aria-controls": `gh-${id}` },
      h("span", { class: "gh-k" }, name),
      dot,
      h("span", { class: "gh-sub" }, sub),
      chevron(),
    );
    const set = (open: boolean) => {
      btn.setAttribute("aria-expanded", String(open));
      det.hidden = !open;
      det.replaceChildren(...(open ? content() : []));
      const fresh = THEME_IDS[id].filter(isNew);
      if (open && fresh.length) {
        fresh.forEach(markRead);
        dot.hidden = true;
        document.dispatchEvent(new Event(HELP_CHANGE));
      }
    };
    const el = h("section", { class: `gh-card gh-${id}`, style: `--i: ${i}` }, h("h3", {}, btn), det);
    return { el, btn, set };
  });
  cards.forEach((c) =>
    c.btn.addEventListener("click", () => {
      const open = c.btn.getAttribute("aria-expanded") !== "true";
      overlay.classList.add("opened"); // l'ouverture est passée : la démonstration joue tout de suite
      cards.forEach((o) => o !== c && o.set(false));
      c.set(open);
    }),
  );

  const closeBtn = h("button", { class: "gh-close", type: "button", "aria-label": "Fermer git help" }, "✕");
  closeBtn.addEventListener("click", close);
  const overlay = h(
    "div",
    { class: `gh-overlay${reducedMotion() ? " still" : ""}` },
    h(
      "div",
      { class: "gh-term", role: "dialog", "aria-modal": "true", "aria-label": "git help" },
      h("div", { class: "gh-tt" }, h("i"), h("i"), h("i"), h("span", {}, `${branchName()}@merge-conflict: ~`), closeBtn),
      h(
        "div",
        { class: "gh-body" },
        h(
          "div",
          { class: "gh-head" },
          html("gh-graph", GRAPH),
          h("div", {}, h("p", { class: "gh-p" }, "$ git help", h("span", { class: "gh-cur", "aria-hidden": "true" })), h("p", { class: "gh-intro" }, "Quatre thèmes. Ouvre ce qui t'intéresse.")),
        ),
        ...cards.map((c) => c.el),
      ),
    ),
  );
  overlay.addEventListener("click", (e) => {
    if (e.target === overlay) close();
  });
  overlay.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      e.preventDefault();
      e.stopPropagation();
      close();
    }
  });
  document.body.append(overlay);
  closeOnBack(overlay, close);
  cards[0].set(true);
  closeBtn.focus();
  return overlay;
}
