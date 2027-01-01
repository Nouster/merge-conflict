// #661 Profil : les 5 dernières notions découvertes, et la fiche courte qui monte du bas au toucher.
import { button } from "./button";
import { THEMES } from "./config";
import { h } from "./dom";
import { ficheData, openFiche } from "./fiche";
import { isNotionFound } from "./notions";
import { loadWordHistory } from "./wordhistory";
import { newestFirst } from "./wordhistorycore";

const SHOWN = 5;

interface Last {
  theme: string;
  mot: string;
}

function lastNotions(): Last[] {
  const open = new Set(THEMES.filter((t) => t.available).map((t) => t.id));
  return newestFirst(loadWordHistory())
    .map((k) => ({ theme: k.slice(0, k.indexOf(":")), mot: k.slice(k.indexOf(":") + 1) }))
    .filter((w) => open.has(w.theme) && ficheData(w.theme, w.mot)?.sections.length && isNotionFound(w.theme, w.mot))
    .slice(0, SHOWN);
}

/** La première phrase de la section « Définition » de la fiche. */
function definition(theme: string, mot: string): string {
  const box = document.createElement("div");
  box.innerHTML = ficheData(theme, mot)!.sections.find((s) => s.titre === "Définition")?.html ?? "";
  const text = box.querySelector("p")?.textContent?.trim() ?? "";
  return text.match(/^.*?[.!?](?=\s+[A-ZÀ-Ý«]|$)/s)?.[0] ?? text;
}

function sheet(w: Last) {
  const f = ficheData(w.theme, w.mot)!;
  const theme = THEMES.find((t) => t.id === w.theme)!;
  // hors-modele: croix de fermeture
  const x = h("button", { class: "ws-x", type: "button", "aria-label": "Fermer" }, "✕");
  const go = button({
    model: "secondary",
    text: "Ouvrir la fiche",
    onPress: () => {
      el.close();
      openFiche(w.theme, w.mot);
    },
  }).el;
  const el = h(
    "dialog",
    { class: "word-sheet", "aria-labelledby": "ws-t" },
    h("div", { class: "ws-top" }, h("h3", { id: "ws-t" }, w.mot), x),
    h("p", { class: "ws-where" }, `${theme.branch ?? theme.id} · niveau ${f.niveau}`),
    h("p", {}, definition(w.theme, w.mot)),
    go,
  ) as HTMLDialogElement;
  x.addEventListener("click", () => el.close());
  // Un appui sur le fond (hors de la feuille) ferme ; le retour du téléphone ferme un dialogue modal
  el.addEventListener("click", (e) => e.target === el && e.clientY < el.getBoundingClientRect().top && el.close());
  el.addEventListener("close", () => el.remove());
  document.body.append(el);
  el.showModal();
}

/** Le titre et les commits ; rien tant qu'aucune notion n'est découverte. */
export function lastWords(): HTMLElement | null {
  const words = lastNotions();
  if (!words.length) return null;
  return h(
    "div",
    { class: "cl-last" },
    h("h3", {}, words.length > 1 ? `${words.length} dernières notions` : "Dernière notion"),
    h(
      "ul",
      {},
      ...words.map((w) => {
        // hors-modele: ligne de commit, qui ouvre la fiche courte
        const row = h("button", { class: "cl-commit", type: "button" }, h("span", {}, w.mot), h("span", { class: "gitshow", "aria-hidden": "true" }, "git show"));
        row.addEventListener("click", () => sheet(w));
        return h("li", {}, row);
      }),
    ),
  );
}
