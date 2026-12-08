// Fiche détaillée d'une notion, affichée par-dessus le jeu. Jamais accessible si le mot n'est pas débloqué.
import fiches from "virtual:fiches";
import { h } from "./dom";
import { isNotionUnlocked, markNotionRead } from "./notions";
import { diffBlock, pairsOf } from "./confusion";
import { bankEl, defiParts, type DefiContext } from "./defis";
import { pasAPasEl } from "./pasapas";

let current: { overlay: HTMLElement; opener: Element | null; close: () => void } | null = null;

export const ficheExists = (theme: string, mot: string) => Boolean(fiches[theme]?.[mot]);
export const isFicheOpen = () => current !== null;

/** Toutes les fiches d'un thème (mot, titre, niveau), dans l'ordre des niveaux puis des titres. */
export const fichesOf = (theme: string) =>
  Object.values(fiches[theme] ?? {})
    .map(({ mot, titre, niveau }) => ({ mot, titre, niveau }))
    .sort((a, b) => a.niveau - b.niveau || a.titre.localeCompare(b.titre, "fr"));

/** Ouvre la fiche si elle existe et si la notion est débloquée. Renvoie false sinon. */
/**
 * `defi` : #214 la fiche pose son vrai ou faux (jamais pendant un Hotfix : on ne le passe pas).
 * `keys` / `open` : en fin de grille, « Fiche suivante » enchaîne les fiches de la grille.
 */
export function openFiche(theme: string, mot: string, opts: { force?: boolean; defi?: Omit<DefiContext, "back"> } = {}): boolean {
  const data = fiches[theme]?.[mot];
  // #206 « Voir la fiche » depuis la carte Ne pas confondre : la carte vient déjà de montrer le mot
  if (!data || (!opts.force && !isNotionUnlocked(theme, mot))) return false;

  const body = h("article", { class: "fiche-body" });
  const render = (m: string) => {
    const f = fiches[theme][m];
    if (isNotionUnlocked(theme, m)) markNotionRead(theme, m); // #169 plus de point « non lue » sur la page Notions
    const df = opts.defi ? defiParts(theme, f, { ...opts.defi, ...(m === mot ? {} : { keys: undefined }), back: closeFiche }, body) : null;
    const parts: (HTMLElement | null)[] = [
      h("p", { class: "fiche-kicker" }, h("span", { class: "tag" }, "fiche"), ` niveau ${f.niveau} · `, h("code", {}, f.mot), df?.badge ? " " : null, df?.badge ?? null),
      h("h2", { id: "fiche-titre" }, f.titre),
      df?.question ?? null,
      ...f.sections.map((s) => h("section", { class: "fiche-sec" }, h("h3", {}, s.titre), h("div", { html: s.html }), f.pasAPas && (s.titre === "En pratique" || s.titre === "En Java") ? pasAPasEl(f.pasAPas) : null)),
      // #206 Ne pas confondre : le même git diff que dans la partie
      ...pairsOf(f.mot).map((p) => h("section", { class: "fiche-sec fiche-cmp" }, h("h3", {}, "Ne pas confondre"), diffBlock(f.mot, p.words.find((x) => x !== f.mot)!, "cette notion"))),
      f.voirAussi.length
        ? h(
            "section",
            { class: "fiche-sec" },
            h("h3", {}, "Voir aussi"),
            h(
              "div",
              { class: "fiche-links" },
              ...f.voirAussi.map((v) =>
                isNotionUnlocked(theme, v) && fiches[theme][v]
                  ? h("button", { class: "fiche-chip", type: "button", onclick: () => { render(v); body.scrollTop = 0; } }, fiches[theme][v].titre)
                  : h("span", { class: "fiche-chip locked", title: "Trouve ce mot en jouant pour débloquer sa fiche" }, "🔒 À débloquer"),
              ),
            ),
          )
        : null,
      h(
        "section",
        { class: "fiche-sec" },
        h("h3", {}, "Pour aller plus loin"),
        h("ul", { class: "fiche-docs" }, ...f.docs.map((d) => h("li", {}, h("a", { href: d.url, target: "_blank", rel: "noopener noreferrer" }, d.titre)))),
      ),
      df?.answerBlock ?? null,
    ];
    body.replaceChildren(...parts.filter((p): p is HTMLElement => p !== null));
  };

  closeFiche();
  const closeBtn = h("button", { class: "fiche-close icon", type: "button", "aria-label": "Fermer la fiche" }, "×");
  const panel = h("div", { class: "fiche-panel", role: "dialog", "aria-modal": "true", "aria-labelledby": "fiche-titre" }, closeBtn, opts.defi ? bankEl() : null, body);
  const overlay = h("div", { class: "fiche-overlay" }, panel);
  render(mot);

  const opener = document.activeElement;
  const onKey = (e: KeyboardEvent) => {
    if (e.key === "Escape") {
      e.preventDefault();
      closeFiche();
    } else if (e.key === "Tab") {
      // garder le focus dans la fiche
      const focusables = [...panel.querySelectorAll<HTMLElement>("button:not([aria-disabled=true]), a[href]")];
      const first = focusables[0], last = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
    e.stopPropagation(); // le jeu ne reçoit pas les touches tant que la fiche est ouverte
  };
  const close = () => {
    document.removeEventListener("keydown", onKey, true);
    overlay.remove();
    document.documentElement.classList.remove("fiche-on");
    current = null;
    if (opener instanceof HTMLElement && opener.isConnected) opener.focus({ preventScroll: true });
    window.dispatchEvent(new CustomEvent("merge-conflict:fiche-closed"));
  };
  closeBtn.addEventListener("click", close);
  overlay.addEventListener("click", (e) => {
    if (e.target === overlay) close();
  });
  document.addEventListener("keydown", onKey, true);
  // En fin de grille, l'écran de fin est une <dialog> modale : la fiche s'ouvre dedans pour passer au-dessus
  (document.querySelector("dialog[open]") ?? document.body).append(overlay);
  document.documentElement.classList.add("fiche-on");
  current = { overlay, opener, close };
  closeBtn.focus({ preventScroll: true });
  return true;
}

export function closeFiche() {
  current?.close();
}
