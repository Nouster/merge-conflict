// #718 « Retour aux branches » : la seule façon de rentrer à l'accueil depuis une fin d'écran (docs/boutons.md).
import { button } from "./button";
import { FORK_TAB } from "./forkicon";
import { h } from "./dom";

export function homeTile(o: { href: string } | { onPress: () => void }): HTMLElement {
  const { el } = button({ model: "secondary", text: "Retour aux branches", ...o });
  el.classList.add("mcb-home");
  el.prepend(h("span", { class: "mcb-fork", "aria-hidden": "true", html: FORK_TAB }));
  return el;
}
