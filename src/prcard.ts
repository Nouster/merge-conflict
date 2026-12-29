// #723 La pull request attend le joueur : le mot trouvé ouvre la carte, l'appui sur « Merge pull request » lance la fête.
import { sound } from "./audio";
import { h } from "./dom";
import { exampleLines } from "./examplecore";
import { ficheData } from "./fiche";
import { reducedMotion, vibrate } from "./fx";
import { factHtml } from "./gitlog";
import { octicon } from "./octicons";

export interface PrCardOptions {
  root: HTMLElement;
  theme: string;
  answer: string;
  fact: string;
  branch: string;
  /** La carte est partie : la fusion peut être fêtée. */
  onMerged(): void;
}

const PRESS_GUARD_MS = 600, LEAVE_MS = 420, GONE_MS = 480;

function sample(theme: string, mot: string): HTMLElement[] {
  const html = ficheData(theme, mot)?.sections.find((s) => s.titre === "En pratique" || s.titre === "En Java")?.html;
  const box = h("div", { html: html ?? "" }), code = box.querySelector("pre code") ?? box.querySelector("pre");
  return exampleLines(code?.textContent ?? "", code?.className ?? "").map((l) =>
    l.kind === "note" ? h("div", { class: "pt-line dim" }, l.text) : l.kind === "cmd" ? h("div", { class: "pt-line cmd" }, "$ ", h("b", {}, l.text)) : h("div", { class: "pt-line cmd" }, l.text),
  );
}

/** Ouvre la carte ; renvoie de quoi la retirer (grille quittée). */
export function openPrCard(o: PrCardOptions): () => void {
  const root = document.documentElement, still = reducedMotion();
  (document.activeElement as HTMLElement | null)?.blur?.();
  root.classList.add("pr-open");
  const pill = h("span", { class: "fx-pill open" }, h("span", { html: octicon("git-pull-request") }), "Open");
  const code = sample(o.theme, o.answer);
  const label = h("span", {}, "Merge pull request");
  // hors-modele: geste signature « Merge pull request » (#723), bouton vert plein réservé à ce moment
  const go = h("button", { class: "pr-go", type: "button" }, h("span", { "aria-hidden": "true", html: octicon("git-merge") }), label) as HTMLButtonElement;
  const card = h(
    "section",
    { class: "pr-card", role: "dialog", "aria-modal": "true", "aria-label": `Pull request : ${o.answer}` },
    h("div", { class: "fx-prhead" }, h("strong", {}, "feat: ", h("b", { class: "pr-word" }, o.answer)), pill),
    h("p", { class: "pr-branch" }, h("b", {}, o.branch), " → ", h("b", {}, "main")),
    h("p", { class: "pr-fact", html: factHtml(o.fact) }),
    code.length ? h("div", { class: "push-term" }, h("div", { class: "pt-ttl", "aria-hidden": "true" }, h("i"), h("i"), h("i"), h("span", {}, "en pratique")), ...code) : null,
    go,
  );
  const veil = h("div", { class: "pr-veil", "aria-hidden": "true" });
  o.root.append(veil, card);
  // La grille ne bouge pas : la carte se pose à côté sur ordinateur, en bas sur téléphone
  if (innerWidth >= 1000) {
    const board = o.root.querySelector(".board-wrap");
    if (board) card.style.left = `${Math.min(board.getBoundingClientRect().right + 24, innerWidth - 460)}px`;
    card.style.right = "auto";
  }
  if (!still) sound.sfx("rise");

  const born = performance.now();
  const focus = window.setTimeout(() => go.focus({ preventScroll: true }), still ? 0 : 450);
  const trap = (e: KeyboardEvent) => {
    if (!card.isConnected) return removeEventListener("keydown", trap, true);
    // Une fenêtre ouverte par-dessus (fiche, promotion) garde son clavier
    if (document.querySelector(".fiche-overlay") || (e.target instanceof Element && e.target !== document.body && !card.contains(e.target))) return;
    if (e.key === "Tab") {
      e.preventDefault();
      go.focus();
    }
    e.stopPropagation();
  };
  addEventListener("keydown", trap, true);
  const timers = [focus];
  const remove = () => {
    timers.forEach((t) => window.clearTimeout(t));
    removeEventListener("keydown", trap, true);
    veil.remove();
    card.remove();
    root.classList.remove("pr-open");
  };

  go.addEventListener("click", () => {
    if (performance.now() - born < PRESS_GUARD_MS || go.disabled) return;
    go.disabled = true;
    clearTimeout(focus);
    pill.className = "fx-pill merged";
    pill.replaceChildren(h("span", { html: octicon("git-merge") }), "Merged");
    go.classList.add("done");
    label.textContent = "Pull request merged";
    sound.sfx("keyenter");
    vibrate(20);
    const done = () => {
      remove();
      o.onMerged();
    };
    if (still) return done();
    // La carte s'en va, le voile se lève : la fête commence sur elle
    timers.push(window.setTimeout(() => (card.classList.add("out"), veil.classList.add("out")), LEAVE_MS));
    timers.push(window.setTimeout(done, LEAVE_MS + GONE_MS));
  });
  return remove;
}
