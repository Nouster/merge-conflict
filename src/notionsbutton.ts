// #435 #450 Bouton Notions de l'accueil : paquet de cartes et anneau.
import { h } from "./dom";
import { ringFill, type Goal } from "./notionsbuttoncore";

const DECK =
  '<rect x="4.5" y="1" width="9" height="11" rx="1.5" fill="none" stroke="#8b949e" stroke-width="1.3" transform="rotate(9 9 6.5)"/>' +
  '<rect x="2.5" y="3" width="9" height="12" rx="1.5" fill="#21262d" stroke="#e6edf3" stroke-width="1.3"/>' +
  '<path d="M5 7h4M5 9.5h2.5" stroke="#3fb950" stroke-width="1.3" stroke-linecap="round"/>';

/** Le lien « Notions » de l'accueil. `toTest` : #475 des notions sont à tester, le point doré le dit. */
export function notionsButton(count: number, total: number, goal: Goal | null, toTest = false): HTMLElement {
  // #493 Sur téléphone, « → <grade> » se cache (CSS) : Notions et Setup tiennent sur une ligne
  const label = h("small", { class: "muted nbtn-count" }, goal ? `${goal.done}/${goal.total}` : `${count} / ${total}`, goal ? h("span", { class: "nbtn-goal" }, ` → ${goal.name}`) : null);
  const icon = h("span", {
    class: "nbtn-icon",
    "aria-hidden": "true",
    html:
      `<svg class="nbtn-ring" viewBox="0 0 36 36"><circle cx="18" cy="18" r="16"/><circle class="nbtn-arc" cx="18" cy="18" r="16" pathLength="100" stroke-dasharray="100" stroke-dashoffset="${100 - ringFill(goal) * 100}" transform="rotate(-90 18 18)"${goal ? ` style="stroke:${goal.color}"` : ""}/></svg>` +
      `<svg class="nbtn-deck" viewBox="0 0 16 16">${DECK}</svg>`,
  });
  return h("a", { class: "btn nbtn", href: "#/notions" }, icon, "Notions ", label, toTest ? h("span", { class: "sr-only" }, ", à tester") : null, toTest ? h("span", { class: "ab-dot", "aria-hidden": "true" }) : null);
}
