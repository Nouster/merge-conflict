import { IS_DEVELOP } from "./env";
import { h } from "./dom";

// « Réponses en anglais, sauf badge FR » : dit une seule fois, à la première grille, sans rien bloquer.
const KEY = IS_DEVELOP ? "merge-conflict:develop:lang-hint:v1" : "merge-conflict:lang-hint:v1";
const HINT_MS = 8000;

export function showLangHint(host: HTMLElement): void {
  try {
    if (localStorage.getItem(KEY)) return;
    localStorage.setItem(KEY, "1");
  } catch {
    return; // stockage refusé : pas de rappel à chaque grille
  }
  const hint = h("p", { class: "lang-hint", role: "status" }, h("span", { class: "h" }, "hint: "), "réponses en anglais, sauf badge FR.");
  host.append(hint);
  window.setTimeout(() => hint.remove(), HINT_MS);
}
