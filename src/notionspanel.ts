// #475 Page Notions : les petites pièces du panneau (jauge ◆, pastilles de CI, ligne de terminal) et l'en-tête.
import { h } from "./dom";
import { PER_TOKEN } from "./defiscore";

export const ENTER = `<svg width="18" height="18" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M13 3.5v4a1.5 1.5 0 0 1-1.5 1.5H3.5M6.5 5.8 3.3 9l3.2 3.2"/></svg>`;
export const DECK = `<svg viewBox="0 0 16 16" aria-hidden="true"><rect x="4.5" y="1" width="9" height="11" rx="1.5" fill="none" stroke="#8b949e" stroke-width="1.1" transform="rotate(9 9 6.5)"/><rect x="2.5" y="3" width="9" height="12" rx="1.5" fill="#21262d" stroke="#e6edf3" stroke-width="1.1"/><path d="M5 7h4M5 9.5h2.5" stroke="#3fb950" stroke-width="1.1" stroke-linecap="round"/></svg>`;

/** La jauge : cinq points reliés, puis le compteur des ◆ en réserve (« +2 ◆ »). */
export function gaugeEl(on: number, bank: number): HTMLElement {
  const el = h("div", { class: "np-gauge", role: "img" });
  for (let i = 0; i < PER_TOKEN; i++) {
    if (i) el.append(h("i", { class: "np-gw" }));
    el.append(h("span", { class: "np-dot" }));
  }
  el.append(h("i", { class: "np-gw" }), h("span", { class: "np-bank" }, h("span"), h("span", { class: "np-gem" }, "◆")));
  setGauge(el, on, bank);
  return el;
}

/** #684 La jauge avec ce que montrent ses deux côtés : le prochain debug, et la réserve. */
export const gaugeBox = (on: number, bank: number): HTMLElement =>
  h("div", { class: "np-gbox" }, h("p", { class: "np-gcap", "aria-hidden": "true" }, h("span", {}, "prochain debug"), h("span", {}, "réserve")), gaugeEl(on, bank));

/** `on` peut être fractionnaire pendant la cascade : le point en cours se remplit comme une part de tarte. */
export function setGauge(el: HTMLElement, on: number, bank?: number) {
  if (bank !== undefined) el.dataset.bank = String(bank);
  const b = Number(el.dataset.bank);
  el.setAttribute("aria-label", `${Math.floor(on)} sur ${PER_TOKEN} bonnes réponses avant le prochain debug, ${b} en réserve`);
  el.querySelectorAll<HTMLElement>(".np-dot").forEach((d, i) => {
    d.classList.toggle("on", i + 1 <= on);
    d.style.setProperty("--p", String(Math.max(0, Math.min(1, on - i))));
  });
  el.querySelectorAll(".np-gw").forEach((w, i) => w.classList.toggle("on", i + 1 < on || on === PER_TOKEN));
  const counter = el.querySelector<HTMLElement>(".np-bank")!;
  counter.classList.toggle("zero", b === 0);
  counter.firstElementChild!.textContent = `+${b} `;
}

export type Round = "todo" | "run" | "ok" | "ko";
export const roundEl = (r: Round) => h("span", { class: `np-round ${r}`, "aria-hidden": "true" }, r === "ok" ? "✓" : r === "ko" ? "✗" : "");

/** Les pastilles de CI reliées, pendant les questions. */
export function roundsEl(rounds: Round[], at: number): HTMLElement {
  const n = (r: Round) => rounds.filter((x) => x === r).length;
  const el = h("div", { class: "np-rounds", role: "img", "aria-label": `Pipeline : question ${at + 1} sur ${rounds.length}, bonnes réponses : ${n("ok")}, erreurs : ${n("ko")}` });
  rounds.forEach((r, i) => {
    if (i) el.append(h("span", { class: `np-wire ${rounds[i - 1]}` }));
    el.append(roundEl(r));
  });
  return el;
}

/** Une ligne de terminal qui se tape toute seule, avec sa touche ↵ : `$ git show <mot>`. */
export function termButton(cmd: string, arg: string, label: string, run: () => void, opts: { go?: boolean; typed?: boolean } = {}): HTMLButtonElement {
  const text = h("span", { class: opts.typed === false ? "np-ty still" : "np-ty", style: `--n: ${cmd.length + (arg ? arg.length + 1 : 0)}` }, cmd, arg ? " " : null, arg ? h("b", {}, arg) : null);
  return h(
    "button",
    { class: `np-sh${opts.go ? " go" : ""}`, type: "button", "aria-label": label, onclick: run },
    h("span", { class: "np-ps", "aria-hidden": "true" }, "$"),
    h("span", { class: "np-ln", "aria-hidden": "true" }, text, h("span", { class: "np-cur" })),
    h("span", { class: "np-ent", "aria-hidden": "true", html: ENTER }),
  );
}

/** En-tête de la page : son titre (#562 : la marche vers le prochain grade reste sur l'accueil et le profil). */
export function notionsHead(): HTMLElement {
  return h("div", { class: "np-head" }, h("div", { class: "np-title" }, h("span", { class: "np-deck", html: DECK }), h("h1", {}, "Notions")));
}
