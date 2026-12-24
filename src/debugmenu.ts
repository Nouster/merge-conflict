// #443 Les jokers derrière un seul bouton « Debug ◆ », dans la barre de définition : lettre, linter (niveaux 2 et 3), mot.
import { TOKEN_COST } from "./config";
import { h } from "./dom";
import { lintPrice } from "./tokencore";

export interface DebugMenuOptions {
  linter: boolean;
  /** Hotfix : le linter ne se paie jamais en points. */
  tokensOnly: boolean;
  onLetter: () => void;
  onLint: () => void;
  onWord: () => void;
  onOpen: () => void;
}

export class DebugMenu {
  readonly button: HTMLButtonElement;
  readonly panel: HTMLElement;
  private letter: HTMLButtonElement;
  private lint: HTMLButtonElement | null;
  private word: HTMLButtonElement;
  private lintCost = h("span", { class: "dbg-cost" });

  constructor(private o: DebugMenuOptions) {
    const item = (name: string, hint: string, cost: HTMLElement, fn: () => void) =>
      h(
        "button",
        {
          class: "dbg-item",
          type: "button",
          onclick: () => {
            this.close();
            fn();
          },
        },
        h("span", { class: "dbg-txt" }, h("b", {}, name), " ", h("span", { class: "dbg-hint" }, hint)),
        " ",
        cost,
      );
    const price = (n: number) => h("span", { class: "dbg-cost" }, `◆${n}`);
    this.letter = item("Lettre", "la bonne lettre dans la case", price(TOKEN_COST.letter), o.onLetter);
    this.lint = o.linter ? item("Linter", "vérifie ce que tu as tapé", this.lintCost, o.onLint) : null;
    this.word = item("Mot", "remplit le mot, 0 point", price(TOKEN_COST.word), o.onWord);
    this.panel = h("div", { class: "dbg-menu", id: "dbg-menu", role: "group", "aria-label": "Jokers", hidden: true }, this.letter, this.lint, this.word);
    this.button = h(
      "button",
      { class: "dbg-btn", type: "button", "aria-expanded": "false", "aria-controls": "dbg-menu", "aria-label": "Debug ◆ : les jokers", onclick: () => (this.isOpen ? this.close() : this.open()) },
      "Debug ",
      h("span", { class: "dbg-dia" }, "◆"),
    );
    document.addEventListener("pointerdown", this.onDown);
  }

  get isOpen() {
    return !this.panel.hidden;
  }

  close() {
    this.panel.hidden = true;
    this.button.setAttribute("aria-expanded", "false");
  }

  private open() {
    this.panel.hidden = false;
    this.button.setAttribute("aria-expanded", "true");
    this.o.onOpen();
  }

  /** Sans jeton : lettre et mot grisés, le linter se paie en points, 200 × le combo `mult` (#497 ; grisé en Hotfix). */
  refresh(tokens: number, finished: boolean, mult = 1) {
    this.button.disabled = finished;
    if (finished) this.close();
    this.letter.disabled = tokens < TOKEN_COST.letter;
    this.word.disabled = tokens < TOKEN_COST.word;
    const p = lintPrice(tokens, this.o.tokensOnly, mult);
    if (this.lint) this.lint.disabled = p.tokens > tokens;
    this.lintCost.textContent = p.points ? `−${p.points}` : `◆${p.tokens}`;
  }

  destroy() {
    document.removeEventListener("pointerdown", this.onDown);
  }

  /** Un appui ailleurs ferme le panneau. */
  private onDown = (e: Event) => {
    const t = e.target as Node;
    if (this.isOpen && !this.panel.contains(t) && !this.button.contains(t)) this.close();
  };
}
