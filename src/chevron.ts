// Le chevron « ici, ça se déplie » (voir docs/boutons.md) : bas quand c'est fermé, haut quand c'est ouvert.
// Son sens suit l'aria-expanded du bouton parent (ou details[open] > summary) ; `up` le fixe à la main.
import "./chevron.css";
import { h } from "./dom";
import { reducedMotion } from "./fx";
import { octicon } from "./octicons";

/** `pill` : pastille ronde sur une ligne ou un bouton à déplier. `bare` : le dessin seul, couleur du bouton. */
export const chevron = (kind: "pill" | "bare" = "pill", up = false) =>
  h("span", { class: `chev${kind === "bare" ? " bare" : ""}${up ? " up" : ""}`, "aria-hidden": "true", html: octicon("chevron-right") });

/** Rejoue la rotation sur une ligne redessinée après le pli (graphe d'accueil). */
export function turnChevron(btn: HTMLElement | null) {
  if (!btn || reducedMotion()) return;
  const open = btn.getAttribute("aria-expanded") === "true";
  const [from, to] = open ? [90, -90] : [-90, 90];
  btn.querySelector(".chev svg")?.animate([{ transform: `rotate(${from}deg)` }, { transform: `rotate(${to}deg)` }], { duration: 240, easing: "ease-out" });
}
