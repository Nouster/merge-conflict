// #443 Les aides derrière un seul bouton « Debug ◆ », dans la barre de définition : lettre, linter (niveaux 2 et 3), mot.
import { TOKEN_COST } from "./config";
import { h } from "./dom";

export interface DebugMenuOptions {
  linter: boolean;
  /** #748 Grille du jour : 3 aides gratuites, puis des lettres offertes. */
  daily?: boolean;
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
    const price = (n: number) => h("span", { class: "dbg-cost" }, o.daily ? "" : `◆${n}`);
    this.letter = item("Lettre", "la bonne lettre dans la case", price(TOKEN_COST.letter), o.onLetter);
    this.lint = o.linter ? item("Linter", "vérifie ce que tu as tapé", price(TOKEN_COST.lint), o.onLint) : null;
    this.word = item("Mot", o.daily ? "remplit tout le mot" : "remplit le mot, 0 point", price(TOKEN_COST.word), o.onWord);
    this.panel = h("div", { class: "dbg-menu", id: "dbg-menu", role: "group", "aria-label": "Aides", hidden: true }, this.letter, this.lint, this.word);
    this.button = h(
      "button",
      { class: "dbg-btn", type: "button", "aria-expanded": "false", "aria-controls": "dbg-menu", "aria-label": "Debug ◆ : les aides", onclick: () => (this.isOpen ? this.close() : o.daily && this.left <= 0 ? o.onLetter() : this.open()) },
      "Debug ",
      h("span", { class: "dbg-dia" }, "◆"),
    );
    document.addEventListener("pointerdown", this.onDown);
    if (o.daily) this.refresh(this.left, false);
  }

  /** #748 Aides gratuites restantes de la grille du jour. */
  private left = 3;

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

  /** Une aide trop chère est grisée ; aucune ne se paie en points (#671). */
  refresh(tokens: number, finished: boolean) {
    this.button.disabled = finished;
    if (finished) this.close();
    if (this.o.daily) {
      this.left = tokens;
      this.button.setAttribute("aria-label", tokens ? `Aide : ${tokens} sur 3` : "Lettre offerte");
      return this.button.replaceChildren(...(tokens ? ["Aide ", h("span", { class: "dbg-left" }, String(tokens))] : ["Lettre offerte"]));
    }
    this.letter.disabled = tokens < TOKEN_COST.letter;
    this.word.disabled = tokens < TOKEN_COST.word;
    if (this.lint) this.lint.disabled = tokens < TOKEN_COST.lint;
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
