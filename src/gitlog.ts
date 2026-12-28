// #711 git log de la partie : une carte par mot trouvé, à déplier pour lire son « Le savais-tu ? ».
import "./gitlog.css";
import { sound } from "./audio";
import { chevron } from "./chevron";
import { commitHash } from "./commithash";
import { clueHtml, h } from "./dom";
import { avatar, playerName } from "./profile";

/** Texte d'une anecdote : les `accents graves` deviennent du code, « : ; ? ! » ne passent jamais seuls à la ligne. */
export const factHtml = (s: string) => clueHtml(s).replace(/ ([:;?!»])/g, "\u00a0$1");

export interface LogEntry {
  theme: string;
  answer: string;
  fact: string;
  pts: number;
  /** Mot qui vient d'être trouvé : sa carte s'allume la première fois qu'on la voit. */
  fresh: boolean;
  /** Ouvre la fiche notion, si le mot en a une. */
  onShow?: () => void;
}

/** Ouvre cette carte et referme les autres ; `null` : tout est fermé. */
function openOnly(log: HTMLElement, card: HTMLElement | null) {
  for (const c of log.querySelectorAll<HTMLElement>(".gl-card")) {
    c.classList.toggle("open", c === card);
    if (c !== card) c.classList.remove("new");
    c.querySelector(".commit")!.setAttribute("aria-expanded", String(c === card));
  }
}

/** À la souris ou au doigt, le bouton ne garde pas le focus : la touche Entrée suivante valide le mot de la grille. */
const letGo = (ev: Event) => { if ((ev as MouseEvent).detail) (ev.currentTarget as HTMLElement).blur(); };

/** Ajoute le commit d'un mot en haut du log, déplié. */
export function addCommit(log: HTMLElement, e: LogEntry) {
  const id = `gl-${e.theme}-${e.answer}`;
  // hors-modele: ligne à déplier
  const head = h(
    "button",
    { class: "commit", type: "button", "aria-controls": id },
    h("span", { class: "hash", "aria-hidden": "true" }, commitHash(e.theme, e.answer)),
    h("b", {}, e.answer),
    h("span", { class: e.pts ? "pts" : "pts zero" }, `+${e.pts}`),
    chevron(),
  );
  const card = h(
    "li",
    { class: `gl-card${e.fresh ? " new" : ""}` },
    head,
    h(
      "div",
      { class: "gl-body", id },
      h(
        "div",
        { class: "gl-in" },
        h("p", { class: "gl-tag" }, "Le savais-tu ?"),
        h("p", { class: "fact", html: factHtml(e.fact) }),
        h(
          "div",
          { class: "gl-foot" },
          h("p", { class: "author" }, "Author: ", avatar(16), h("span", { class: "who" }, playerName())),
          // hors-modele: « git show » encadré, comme sur le profil
          e.onShow ? h("button", { class: "gitshow", type: "button", "aria-label": `git show : ouvrir la fiche ${e.answer}`, onclick: (ev: Event) => { letGo(ev); e.onShow!(); } }, "git show") : null,
        ),
      ),
    ),
  );
  head.addEventListener("click", (ev) => {
    letGo(ev);
    sound.sfx("type");
    openOnly(log, card.classList.contains("open") ? null : card);
  });
  card.addEventListener("animationend", (ev) => { if (ev.target === card) card.classList.remove("new"); });
  log.prepend(card);
  openOnly(log, card);
}
