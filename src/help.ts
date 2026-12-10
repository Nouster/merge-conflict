// #174 git help : toutes les règles dans une fenêtre de terminal, à un tap du bouton « ? » (accueil et partie).
import { h } from "./dom";
import { gradeState } from "./grades";
import { HOTFIX_GRADE } from "./hotfixcore";
import { HELP, HELP_CHANGE, loadOnboarding, markRead, saveOnboarding, type HelpItem } from "./onboarding";
import { branchName } from "./profile";

const CHANGE = HELP_CHANGE;

const locked = (it: HelpItem) => it.id === "hotfix" && gradeState().index < HOTFIX_GRADE;

/** Entrée nouvelle : rencontrée en jouant (ou le hotfix tout juste débloqué), pas encore lue. */
export function isNew(it: HelpItem) {
  const s = loadOnboarding();
  if (s.read.includes(it.id) || locked(it)) return false;
  return s.met.includes(it.id) || it.id === "hotfix";
}

export const hasNew = () => HELP.some((g) => g.items.some(isNew));

/** Bouton « ? » (44 px), avec un point vert quand une entrée est nouvelle. */
export function helpButton(): HTMLElement {
  const dot = h("span", { class: "gh-new", "aria-hidden": "true" });
  const btn = h("button", { class: "helpbtn", type: "button", "aria-label": "git help : règles du jeu", title: "git help : règles du jeu" }, h("span", { "aria-hidden": "true" }, "?"), dot);
  const paint = () => {
    dot.hidden = !hasNew();
  };
  paint();
  btn.addEventListener("click", () => openHelp(btn));
  const on = () => (btn.isConnected ? paint() : document.removeEventListener(CHANGE, on));
  document.addEventListener(CHANGE, on);
  return btn;
}

/** La fenêtre git help -a. */
export function openHelp(opener?: HTMLElement) {
  document.querySelector(".gh-overlay")?.remove();
  const changed = () => document.dispatchEvent(new Event(CHANGE));
  const close = () => {
    overlay.remove();
    opener?.focus();
  };
  const item = (it: HelpItem) => {
    const lock = locked(it);
    const det = h("div", { class: "gh-det", id: `gh-${it.id}`, hidden: true }, lock ? "Se débloque au grade Alternant·e." : it.text);
    const dot = h("span", { class: "gh-nd", "aria-label": "nouveau", hidden: !isNew(it) });
    const b = h(
      "button",
      { class: `gh-cmd${lock ? " lock" : ""}`, type: "button", "aria-expanded": "false", "aria-controls": `gh-${it.id}`, "data-help": it.id },
      h("b", {}, lock ? `🔒 ${it.k}` : it.k),
      h("span", { class: "gh-short" }, it.short),
      dot,
    );
    b.addEventListener("click", () => {
      const open = det.hidden;
      det.hidden = !open;
      b.setAttribute("aria-expanded", String(open));
      b.classList.toggle("open", open);
      if (open && !lock) {
        markRead(it.id);
        dot.hidden = true;
        changed();
      }
    });
    return h("li", {}, b, det);
  };
  const hintsBtn = h("button", { class: "gh-run", type: "button" });
  const paintHints = () => {
    hintsBtn.textContent = `$ git config advice.hints ${loadOnboarding().hintsOff ? "true" : "false"}`;
  };
  paintHints();
  const hintsOut = h("p", { class: "gh-out", role: "status" });
  hintsBtn.addEventListener("click", () => {
    const off = !loadOnboarding().hintsOff;
    saveOnboarding({ hintsOff: off });
    hintsOut.textContent = off ? "Bulles coupées." : "Bulles réactivées.";
    paintHints();
  });
  const closeBtn = h("button", { class: "gh-close", type: "button", "aria-label": "Fermer git help" }, "✕");
  closeBtn.addEventListener("click", close);
  const overlay = h(
    "div",
    { class: "gh-overlay" },
    h(
      "div",
      { class: "gh-term", role: "dialog", "aria-modal": "true", "aria-label": "git help" },
      h("div", { class: "gh-tt" }, h("i"), h("i"), h("i"), h("span", {}, `${branchName()}@merge-conflict: ~`), closeBtn),
      h(
        "div",
        { class: "gh-body" },
        h("p", { class: "gh-p" }, "$ git help -a"),
        h("p", { class: "gh-intro" }, "Commandes de Merge Conflict (touche une ligne pour la lire)"),
        ...HELP.flatMap((g) => [h("p", { class: "gh-grp" }, `# ${g.name}`), h("ul", { class: "gh-list" }, ...g.items.map(item))]),
        h("p", { class: "gh-grp" }, "# Bulles en partie"),
        h(
          "p",
          { class: "gh-txt" },
          "Une bulle hint: apparaît une seule fois, la première fois qu'une mécanique arrive en vraie partie (premier conflit, premier palier de combo, premier jeton gagné, premier niveau 2 ou 3).",
        ),
        hintsBtn,
        hintsOut,
        h(
          "button",
          {
            class: "gh-run",
            type: "button",
            onclick: () => {
              overlay.remove();
              location.hash = "#/init";
            },
          },
          "$ git init --replay",
        ),
      ),
    ),
  );
  overlay.addEventListener("click", (e) => {
    if (e.target === overlay) close();
  });
  overlay.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      e.stopPropagation();
      close();
    }
  });
  document.body.append(overlay);
  closeBtn.focus();
  return overlay;
}
