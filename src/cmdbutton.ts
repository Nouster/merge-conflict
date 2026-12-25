// Modèle « Principal terminal » de docs/boutons.md : le geste principal d'un écran, écrit comme une commande.
import { sound } from "./audio";
import { h } from "./dom";
import { reducedMotion, vibrate } from "./fx";
import { octicon } from "./octicons";

/** Double appui : le bouton qui apparaît sous le doigt ne répond qu'après ce délai (ms). */
export const ARM_MS = 600;
const RUN_MS = 420;

export interface CmdButton {
  /** « git switch » ; `target` est la fin de la commande, en gras. */
  cmd: string;
  target?: string;
  /** Nom lu par les lecteurs d'écran. */
  label: string;
  /** 2e ligne : seulement une information que la commande ne donne pas. */
  sub?: string;
  run: () => void;
}

export function cmdButton({ cmd, target = "", label, sub, run }: CmdButton): HTMLButtonElement {
  const text = target ? `${cmd} ` : cmd;
  const b = h(
    "button",
    { class: "np-sh cmd-p", type: "button", "aria-label": label, "aria-disabled": "true" },
    h(
      "span",
      { class: "cmd-txt", "aria-hidden": "true" },
      h("span", { class: "cmd-line" }, h("span", { class: "np-ps" }, "$"), h("span", { class: "cmd-ty", style: `--n: ${text.length + target.length}` }, text, target ? h("b", {}, target) : null)),
      sub ? h("span", { class: "cmd-sub" }, sub) : null,
    ),
    h("span", { class: "cmd-ent", "aria-hidden": "true" }, h("span", { class: "k-pc" }, "↵"), h("span", { class: "k-tel", html: octicon("chevron-right") })),
  );
  window.setTimeout(() => b.removeAttribute("aria-disabled"), ARM_MS);
  // Une touche restée enfoncée ne compte pas : il faut la relâcher et appuyer de nouveau
  b.addEventListener("keydown", (e) => {
    if (e.repeat && (e.key === "Enter" || e.key === " ")) e.preventDefault();
  });
  b.addEventListener("click", () => {
    if (b.classList.contains("busy") || b.hasAttribute("aria-disabled")) return;
    b.classList.add("busy");
    sound.sfx("keyenter");
    vibrate(15);
    const go = () => {
      b.classList.remove("busy");
      run();
    };
    if (reducedMotion()) go();
    else window.setTimeout(go, RUN_MS);
  });
  return b;
}
