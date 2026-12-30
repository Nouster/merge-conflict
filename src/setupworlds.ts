// #702 L'univers des puces dans le Setup : l'étiquette, le logo, et le tiroir « Par univers ».
import { h } from "./dom";
import { ALL_UNIS, UNI_COLOR, art, eq, ownedIn, uniOf, wonById, type Item, type Uni } from "./setupkit";

export const nPuces = (n: number) => `${n} puce${n > 1 ? "s" : ""}`;
/** Il reste une puce possédée de cet univers à brancher. */
export const toPlug = (u: Uni) => ownedIn(u).some((it) => eq(it.slot) !== it.id);
/** Ce qu'il faut dire d'un univers quand il n'y a rien à brancher ; vide pour un univers de la boutique sans aucune puce. */
export function worldNote(u: Uni): HTMLElement | "" {
  const n = ownedIn(u).length;
  if (n) return h("p", { class: "su-on" }, n === 8 ? "✓ branché" : `✓ ${n} branchée${n > 1 ? "s" : ""}`);
  return wonById(u) ? h("p", { class: "su-exam" }, "Récompense : grille d'examen") : "";
}

export function logo(u: Uni, cls = "su-logo"): HTMLElement {
  const a = art({ id: u });
  a.classList.add(cls);
  return a;
}
/** L'étiquette en haut d'une puce : son univers. */
export const band = (it: { id: Uni }) => h("span", { class: "su-band" }, h("span", {}, uniOf(it.id).name));

/** Les deux façons de ranger le tiroir. */
export function trayTabs(go: (byWorld: boolean) => void) {
  const tab = (text: string, byWorld: boolean) => h("button", { class: "su-tab", type: "button", onclick: () => go(byWorld) }, text); // hors-modele: onglet
  const pieces = tab("Par pièce", false), worlds = tab("Par univers", true);
  return {
    el: h("div", { class: "su-tabs" }, pieces, worlds),
    paint(byWorld: boolean) {
      pieces.setAttribute("aria-pressed", String(!byWorld));
      worlds.setAttribute("aria-pressed", String(byWorld));
    },
  };
}

/** Les 9 univers, dans la même grille et la même forme que les puces. */
export const worldTiles = (view: Uni | null, choose: (u: Uni) => void, glow: (el: HTMLElement, u: Uni) => void): HTMLElement[] =>
  ALL_UNIS.map((u) => {
    const n = ownedIn(u).length;
    // hors-modele: puce d'univers
    const b = h("button",
      { class: `notion${n ? "" : " off"}${u === view ? " on" : ""}`, type: "button", style: `--c: ${UNI_COLOR[u]}; --u: ${UNI_COLOR[u]}`, "data-u": u, "aria-pressed": String(u === view), "aria-label": `Univers ${uniOf(u).name}, ${nPuces(n)} sur 8`, onclick: () => choose(u) },
      band({ id: u }),
      h("span", { class: "np-die" }, logo(u)),
      h("span", { class: `su-tag${n === 8 ? " full" : ""}` }, `${n}/8`),
    );
    glow(b, u);
    return h("li", {}, b);
  });

/** Une puce de la carte mère porte son univers : couleur et logo, ou son état quand on regarde un univers. */
export function markSocket(el: HTMLElement, it: Item, badge: HTMLElement | null, locked: boolean, reach: boolean) {
  el.style.setProperty("--u", UNI_COLOR[it.id]);
  el.classList.toggle("locked", locked);
  el.classList.toggle("reach", locked && reach);
  el.querySelectorAll(":scope > :is(.su-mark, .su-lock, .su-in)").forEach((x) => x.remove());
  if (badge) el.append(badge);
}
