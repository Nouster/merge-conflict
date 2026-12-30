// « git merge --abort » : abandonner la grille depuis la ligne HUD, en maintenant le bouton.
import { h } from "./dom";
import { vibrate } from "./fx";

export const ABORT_HOLD_MS = 1200;
const LEAVE_MS = 500;
const CONFIRM_MS = 4000;

function toast(text: string, below: HTMLElement) {
  document.querySelector(".abort-msg")?.remove();
  const el = h("div", { class: "abort-msg", role: "status" }, text);
  el.style.top = `${Math.round(below.getBoundingClientRect().bottom + 8)}px`;
  document.body.append(el);
  window.setTimeout(() => el.remove(), 2200);
}

/** `ready` : faux quand la saisie est bloquée (partie finie, carte ouverte). */
export function abortButton(ready: () => boolean, abort: () => void, what = "la grille", said = "merge annulé · grille remise à zéro", verb = "abandonner") {
  const btn = h(
    "button",
    { type: "button", class: "abort", "aria-label": `${verb[0].toUpperCase()}${verb.slice(1)} ${what} (git merge --abort) : maintenir` },
    h("i", { class: "abort-gauge", "aria-hidden": "true" }),
    h("span", { class: "abort-prompt", "aria-hidden": "true" }, "$"),
    h("span", { class: "abort-cmd" }, h("span", { class: "wide-only" }, "git "), h("span", { class: "abort-merge" }, "merge "), h("b", {}, "--abort")),
    h("span", { class: "abort-cur", "aria-hidden": "true" }),
  );
  let timer = 0;
  let leaving = 0;
  let confirmUntil = 0;

  const done = () => {
    timer = 0;
    btn.classList.remove("hold");
    vibrate(40);
    toast(said, btn);
    leaving = window.setTimeout(abort, LEAVE_MS);
  };
  const start = () => {
    if (timer || leaving || !ready()) return;
    btn.classList.add("hold");
    timer = window.setTimeout(done, ABORT_HOLD_MS);
  };
  const stop = () => {
    if (!timer) return;
    window.clearTimeout(timer);
    timer = 0;
    btn.classList.remove("hold");
    toast(`Maintiens pour ${verb}`, btn);
  };

  btn.addEventListener("pointerdown", (e) => {
    e.preventDefault(); // la case en cours garde le focus
    if (e.button === 0) start();
  });
  for (const type of ["pointerup", "pointerleave", "pointercancel", "blur"]) btn.addEventListener(type, stop);
  btn.addEventListener("contextmenu", (e) => e.preventDefault());
  // Clavier : on maintient Entrée ou Espace, sans valider le mot en cours
  btn.addEventListener("keydown", (e) => {
    if (e.key !== "Enter" && e.key !== " ") return;
    e.preventDefault();
    e.stopPropagation();
    if (!e.repeat) start();
  });
  btn.addEventListener("keyup", stop);
  // Lecteur d'écran (clic sans pointeur) : deux activations au lieu d'un maintien
  btn.addEventListener("click", (e) => {
    if (e.detail !== 0 || leaving || !ready()) return;
    if (Date.now() < confirmUntil) return done();
    confirmUntil = Date.now() + CONFIRM_MS;
    toast(`Active encore une fois pour ${verb}`, btn);
  });

  return {
    el: btn,
    destroy() {
      window.clearTimeout(timer);
      window.clearTimeout(leaving);
    },
  };
}
