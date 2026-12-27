// #145, #146 Les 3 conditions d'une grille (ex-étoiles) sont des checks de CI : rond vert coché, ou coche grisée quand il reste à gagner.
import { checksText, shownFlags, type Checks } from "./checkcore";
import { h } from "./dom";
import { octicon } from "./octicons";

/** Un check gagné (check-circle-fill). */
export const checkIcon = (cls: string) => h("span", { class: cls, "aria-hidden": "true", html: octicon("check-circle-fill").replace("<svg ", '<svg class="ck" ') });

/** #692 Un check à gagner : une coche grisée dans un cercle en pointillés, à la même place et à la même taille. */
export const missIcon = () =>
  h("span", {
    class: "mck miss",
    "aria-hidden": "true",
    html: '<svg viewBox="0 0 16 16"><circle cx="8" cy="8" r="6.9" fill="none" stroke="currentColor" stroke-width="1.5" stroke-dasharray="2.4 1.93"/><path d="M4.9 8.3l2.1 2.1 4.1-4.4" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  });

export const checksLabel = (n: number, max = 3) => `${n} check${n > 1 ? "s" : ""} sur ${max}`;

/** Les 3 checks d'une grille finie de `words` mots, nommés pour les lecteurs d'écran. */
export const checkRow = (c: Checks, words: number) =>
  h("span", { class: "checks", role: "img", "aria-label": checksText(c, words) }, ...shownFlags(c).map((on) => (on ? checkIcon("mck on") : missIcon())));
