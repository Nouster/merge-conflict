// #145, #146 Les 3 conditions d'une grille (ex-étoiles) sont des checks de CI : rond vert coché ou rond vide (Octicons).
// La progression enregistrée ne change pas : toujours un nombre de 0 à 3.
import { h } from "./dom";
import { octicon } from "./octicons";

/** Un check : `ck` (check-circle-fill) et `em` (circle) superposés, la classe `on` allume le premier. */
export const checkIcon = (cls: string) =>
  h("span", {
    class: cls,
    "aria-hidden": "true",
    html: octicon("check-circle-fill").replace("<svg ", '<svg class="ck" ') + octicon("circle").replace("<svg ", '<svg class="em" '),
  });

export const checksLabel = (n: number, max = 3) => `${n} check${n > 1 ? "s" : ""} sur ${max}`;

/** Une rangée de petits checks (✓✓○), lue « N checks sur 3 ». */
export function checkRow(n: number, max = 3) {
  return h(
    "span",
    { class: "checks", role: "img", "aria-label": checksLabel(n, max) },
    ...Array.from({ length: max }, (_, i) => {
      const c = checkIcon("mck");
      c.style.setProperty("--i", String(i));
      if (i < n) c.classList.add("on");
      return c;
    }),
  );
}
