// #561 Composant unique des boutons : les 5 modèles de docs/boutons.md.
// L'écran choisit un modèle ; taille, couleur, survol, son, vibration et protection contre le double appui viennent avec.
import "./button.css";
import { sound, type SoundEvent } from "./audio";
import { h } from "./dom";
import { reducedMotion, vibrate } from "./fx";

/** Délai pendant lequel un principal qui vient d'apparaître ignore les appuis (ms). Se règle en jouant. */
export const GUARD_MS = 600;

interface Common {
  /** L'action. Le son et la vibration du bouton partent juste avant. */
  onPress?: () => void;
  /** Adresse : le bouton devient un lien, même apparence. */
  href?: string;
  /** Nom lu par les lecteurs d'écran, si le texte visible ne suffit pas (il doit le contenir). */
  label?: string;
  disabled?: boolean;
  /** L'action joue tout de suite son propre son de résultat (mot juste, erreur, merge) : celui du bouton se tait. */
  resultSound?: boolean;
}

/** Le geste principal de l'écran, un seul par écran : `$ commande`. */
export interface PrimaryOptions extends Common {
  model: "primary";
  /** Vraie commande git, sinon le mot français. Sans le `$`. */
  text: string;
  /** 2e ligne, seulement si elle apporte une information que la commande ne donne pas. */
  sub?: string;
  /** En pleine grille : une ligne, 48 px, sans repère. */
  compact?: boolean;
  /** Urgence : en rouge, avec les deux bips. */
  hotfix?: boolean;
  /**
   * Protection contre le double appui. Par défaut, elle se déclenche si le joueur vient d'appuyer quand le bouton
   * est créé (sauf en compact). `true` : toujours, `false` : jamais.
   */
  guard?: boolean;
}

export type ButtonOptions =
  | PrimaryOptions
  /** Rare (défi, examen). `accent` colore l'icône seule. */
  | (Common & { model: "event"; text: string; icon: Node | string; accent?: string })
  /** Autre action utile. */
  | (Common & { model: "secondary"; text: string })
  /** Sortir, reporter, voir plus. */
  | (Common & { model: "quiet"; text: string })
  /** Contour : ouvre une action qui efface. `confirm` (rouge plein) : la confirme. */
  | (Common & { model: "risky"; text: string; confirm?: boolean });

export interface ButtonHandle {
  el: HTMLElement;
  setDisabled(on: boolean): void;
  /** En cours : curseur après le texte, appuis ignorés sans son. */
  setBusy(on: boolean): void;
  /** Relance la protection, pour un principal créé d'avance et montré plus tard. */
  arm(): void;
}

/** Son et vibration de chaque modèle. */
function feedback(o: ButtonOptions): { sfx?: SoundEvent; buzz?: number } {
  switch (o.model) {
    case "primary": return o.hotfix ? { sfx: "go", buzz: 40 } : { sfx: "keyenter", buzz: 15 };
    case "event": return { sfx: "branch", buzz: 30 };
    case "secondary": return { sfx: "type" };
    case "quiet": return {};
    case "risky": return o.confirm ? { sfx: "erase", buzz: 40 } : { sfx: "type" };
  }
}

// Dernier appui du joueur, où que ce soit (une touche Entrée maintenue compte aussi)
let lastPress = -Infinity;
const pressed = () => { lastPress = performance.now(); };
document.addEventListener("pointerdown", pressed, true);
document.addEventListener("click", pressed, true);
document.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") pressed(); }, true);

/** Texte découpé en mots insécables (« docker-02 » ne se coupe pas au tiret), qui sait s'écrire lettre par lettre. */
function typedText(text: string) {
  const words = text.split(" ").map((w) => ({ w, on: h("span", {}, w), off: h("span", { class: "mcb-off" }) }));
  const el = h("span", {});
  words.forEach(({ on, off }, i) => el.append(i ? " " : "", h("span", { class: "mcb-w" }, on, off)));
  /** Montre les `n` premières lettres ; les autres gardent leur place, le bouton ne bouge pas. */
  const show = (n: number) => {
    let left = n;
    for (const { w, on, off } of words) {
      const k = Math.max(0, Math.min(w.length, left));
      on.textContent = w.slice(0, k);
      off.textContent = w.slice(k);
      left -= w.length + 1;
    }
  };
  return { el, show };
}

export function button(o: ButtonOptions): ButtonHandle {
  const { sfx, buzz } = feedback(o);
  const text = typedText(o.text);
  const classes = ["mcb", `mcb-${o.model}`];
  const kids: (Node | null)[] = [];
  let name = o.label;
  if (o.model === "primary") {
    if (o.compact) classes.push("mcb-compact");
    if (o.hotfix) classes.push("mcb-hotfix");
    const sub = o.compact ? undefined : o.sub;
    name ??= sub ? `${o.text}, ${sub}` : o.text; // le nom reste entier pendant que la commande s'écrit
    kids.push(
      h("span", { class: "mcb-body" }, h("span", { class: "mcb-line" }, h("span", { class: "mcb-prompt" }, "$"), " ", text.el), sub ? h("small", {}, sub) : null),
      o.compact ? null : h("span", { class: "mcb-key", "aria-hidden": "true" }),
    );
  } else {
    if (o.model === "risky" && o.confirm) classes.push("mcb-confirm");
    if (o.model === "event") {
      const icon = h("span", { class: "mcb-icon", "aria-hidden": "true" }, o.icon);
      if (o.accent) icon.style.color = o.accent;
      kids.push(icon);
    }
    kids.push(text.el);
  }

  const attrs = { class: classes.join(" "), "aria-label": name };
  const el: HTMLElement = o.href === undefined ? h("button", { type: "button", ...attrs }, ...kids) : h("a", { href: o.href, ...attrs }, ...kids);

  let disabled = false, busy = false, waiting = false;
  let timer = 0;
  const sync = () => {
    // Pendant l'attente, le bouton garde le focus : `aria-disabled`, pas `disabled`
    if (el instanceof HTMLButtonElement) el.disabled = disabled;
    if (disabled || busy || waiting) el.setAttribute("aria-disabled", "true");
    else el.removeAttribute("aria-disabled");
    if (busy) el.setAttribute("aria-busy", "true");
    else el.removeAttribute("aria-busy");
    el.classList.toggle("mcb-wait", waiting);
  };

  el.addEventListener("click", (e) => {
    if (disabled || busy || waiting) {
      e.preventDefault();
      e.stopPropagation();
      return;
    }
    if (sfx && !o.resultSound) sound.sfx(sfx);
    if (buzz) vibrate(buzz);
    o.onPress?.();
  });
  // Touche restée enfoncée : il faut la relâcher et appuyer de nouveau
  el.addEventListener("keydown", (e) => {
    if (e.key === "Enter" && e.repeat) e.preventDefault();
  });

  const arm = () => {
    window.clearInterval(timer);
    const start = performance.now();
    waiting = true;
    sync();
    const still = reducedMotion();
    text.show(still ? Infinity : 0);
    timer = window.setInterval(() => {
      const p = (performance.now() - start) / GUARD_MS;
      if (!still) text.show(p >= 1 ? Infinity : Math.floor(p * o.text.length));
      if (p < 1) return;
      window.clearInterval(timer);
      waiting = false;
      sync();
    }, 30);
  };

  const handle: ButtonHandle = {
    el,
    setDisabled(on) { disabled = on; sync(); },
    setBusy(on) { busy = on; sync(); },
    arm,
  };
  if (o.disabled) handle.setDisabled(true);
  if (o.model === "primary" && (o.guard ?? (!o.compact && performance.now() - lastPress < GUARD_MS))) arm();
  return handle;
}
