// Fiche détaillée d'une notion, affichée par-dessus le jeu. Jamais accessible si le mot n'est pas débloqué.
import fiches from "virtual:fiches";
import { h } from "./dom";
import { isNotionUnlocked, markNotionRead } from "./notions";
import { diffBlock, pairsOf } from "./confusion";
import { bankEl, defiParts, type DefiContext } from "./defis";
import { pasAPasEl } from "./pasapas";
import { ngraphEl } from "./ngraph";
import { reducedMotion } from "./fx";
import { animateTitle, endTitleAnim } from "./title";

let current: { overlay: HTMLElement; opener: Element | null; close: () => void } | null = null;

export const ficheExists = (theme: string, mot: string) => Boolean(fiches[theme]?.[mot]);
export const isFicheOpen = () => current !== null;

/** Toutes les fiches d'un thème (mot, titre, niveau), dans l'ordre des niveaux puis des titres. */
export const fichesOf = (theme: string) =>
  Object.values(fiches[theme] ?? {})
    .map(({ mot, titre, niveau }) => ({ mot, titre, niveau }))
    .sort((a, b) => a.niveau - b.niveau || a.titre.localeCompare(b.titre, "fr"));

/** La fiche telle qu'elle sort du build (#475 le pipeline de la page Notions lit ses affirmations). */
export const ficheData = (theme: string, mot: string) => fiches[theme]?.[mot];

/** Ouvre la fiche si elle existe et si la notion est débloquée. Renvoie false sinon. */
/**
 * `defi` : #214 la fiche pose son vrai ou faux (jamais pendant un Hotfix : on ne le passe pas).
 * `keys` / `open` : en fin de grille, « Fiche suivante » enchaîne les fiches de la grille.
 */
/** `pipeline` : #475 fiche ouverte après une erreur du pipeline ; « ‹ git checkout - » en haut remplace la ×, et la fermer passe à la question suivante. */
/** `hotfix` : #255 pas de carte des notions voisines pendant un Hotfix. */
export function openFiche(theme: string, mot: string, opts: { force?: boolean; hotfix?: boolean; defi?: Omit<DefiContext, "back">; pipeline?: () => void } = {}): boolean {
  const data = fiches[theme]?.[mot];
  // #206 « Voir la fiche » depuis la carte Ne pas confondre : la carte vient déjà de montrer le mot
  if (!data || (!opts.force && !isNotionUnlocked(theme, mot))) return false;

  const body = h("article", { class: "fiche-body" });
  // #255 « $ git checkout mot » : pile des fiches ouvertes depuis la carte, « ‹ git checkout - » revient
  const stack: string[] = [];
  let toastTimer = 0;
  const toast = (msg: string) => {
    panel.querySelector(".nv-toast")?.remove();
    window.clearTimeout(toastTimer);
    const t = h("div", { class: "nv-toast", role: "status", "aria-live": "polite" }, msg);
    panel.append(t);
    toastTimer = window.setTimeout(() => t.remove(), 2600);
  };
  const go = (m: string, how: "in" | "back" | null) => {
    render(m);
    body.scrollTop = 0;
    overlay.scrollTop = 0;
    body.classList.remove("nv-in", "nv-back");
    if (how && !reducedMotion()) {
      void body.offsetWidth;
      body.classList.add(how === "in" ? "nv-in" : "nv-back");
    }
    (body.querySelector<HTMLElement>(".nv-backbtn") ?? leaveBtn).focus({ preventScroll: true });
    play(m);
  };
  // #257 le titre s'anime selon le niveau de la fiche affichée (longue la première fois, courte ensuite)
  const play = (m: string) => animateTitle(body, panel, { theme, mot: m, niveau: fiches[theme][m].niveau });
  const render = (m: string) => {
    const f = fiches[theme][m];
    if (isNotionUnlocked(theme, m)) markNotionRead(theme, m); // #169 plus de point « non lue » sur la page Notions
    const df = opts.defi ? defiParts(theme, f, { ...opts.defi, ...(m === mot ? {} : { keys: undefined }), back: closeFiche }, body) : null;
    const prev = stack[stack.length - 1];
    const parts: (HTMLElement | null)[] = [
      prev
        ? h(
            "div",
            { class: "nv-co" },
            h("p", { class: "nv-cmd" }, `$ git checkout ${m}`),
            opts.pipeline ? null : h("button", { class: "nv-backbtn", type: "button", "aria-label": `Revenir à la fiche ${prev}`, onclick: () => go(stack.pop()!, "back") }, "‹ git checkout -"),
          )
        : null,
      h("p", { class: "fiche-kicker" }, h("span", { class: "tag" }, "fiche"), " ", h("span", { class: "lv" }, `niveau ${f.niveau}`), " · ", h("code", {}, f.mot), df?.badge ? " " : null, df?.badge ?? null),
      h("h2", { id: "fiche-titre" }, f.titre),
      df?.question ?? null,
      ...f.sections.map((s) => h("section", { class: "fiche-sec" }, h("h3", {}, s.titre), h("div", { html: s.html }), f.pasAPas && (s.titre === "En pratique" || s.titre === "En Java") ? pasAPasEl(f.pasAPas) : null)),
      // #206 Ne pas confondre : le même git diff que dans la partie
      ...pairsOf(theme, f.mot).map((p) => {
        const other = p.words.find((x) => x !== f.mot)!;
        return h("section", { class: "fiche-sec fiche-cmp", "data-other": other }, h("h3", {}, "Ne pas confondre"), diffBlock(f.mot, other, "cette notion"));
      }),
      // #255 « Voir aussi » devient la carte des notions voisines (jamais pendant un Hotfix)
      opts.hotfix
        ? null
        : ngraphEl({
            theme,
            mot: f.mot,
            voirAussi: f.voirAussi,
            checkout: (v) => {
              stack.push(m);
              go(v, "in");
            },
            toast,
            compare: (other) => {
              const sec = body.querySelector<HTMLElement>(`.fiche-cmp[data-other="${other}"]`);
              if (!sec) return;
              sec.scrollIntoView({ block: "start", behavior: reducedMotion() ? "auto" : "smooth" });
              sec.classList.remove("nv-flash");
              void sec.offsetWidth;
              sec.classList.add("nv-flash");
            },
          }),
      h(
        "section",
        { class: "fiche-sec" },
        h("h3", {}, "Pour aller plus loin"),
        h("ul", { class: "fiche-docs" }, ...f.docs.map((d) => h("li", {}, h("a", { href: d.url, target: "_blank", rel: "noopener noreferrer" }, d.titre)))),
      ),
      df?.answerBlock ?? null,
    ];
    body.replaceChildren(...parts.filter((p): p is HTMLElement => p !== null));
    if (opts.pipeline) leaveBtn.setAttribute("aria-label", prev ? `git checkout - : revenir à la fiche ${prev}` : "git checkout - : revenir au test");
  };

  closeFiche();
  const closeBtn = h("button", { class: "fiche-close icon", type: "button", "aria-label": "Fermer la fiche" }, "×");
  // #475 Depuis le pipeline, un seul bouton : il dépile les fiches voisines, puis revient au test
  const leaveBtn = opts.pipeline ? h("button", { class: "nv-backbtn", type: "button", onclick: () => (stack.length ? go(stack.pop()!, "back") : closeFiche()) }, "‹ git checkout -") : closeBtn;
  const top = opts.pipeline ? h("div", { class: "fiche-bar" }, leaveBtn) : closeBtn;
  const panel = h("div", { class: "fiche-panel", role: "dialog", "aria-modal": "true", "aria-labelledby": "fiche-titre" }, top, opts.defi ? bankEl() : null, body);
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
    endTitleAnim();
    window.clearTimeout(toastTimer);
    document.removeEventListener("keydown", onKey, true);
    overlay.remove();
    document.documentElement.classList.remove("fiche-on");
    current = null;
    if (opener instanceof HTMLElement && opener.isConnected) opener.focus({ preventScroll: true });
    window.dispatchEvent(new CustomEvent("merge-conflict:fiche-closed"));
    opts.pipeline?.();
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
  leaveBtn.focus({ preventScroll: true });
  play(mot);
  return true;
}

export function closeFiche() {
  current?.close();
}
