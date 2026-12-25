// #475 Page Notions : les petites pièces du panneau (jauge ◆, pastilles de CI, ligne de terminal) et la ligne du grade.
import { h } from "./dom";
import { PER_TOKEN } from "./defiscore";
import { GRADES, gradeState } from "./grades";
import { gradeFill } from "./notionscore";

export const ENTER = `<svg width="18" height="18" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M13 3.5v4a1.5 1.5 0 0 1-1.5 1.5H3.5M6.5 5.8 3.3 9l3.2 3.2"/></svg>`;
export const DECK = `<svg viewBox="0 0 16 16" aria-hidden="true"><rect x="4.5" y="1" width="9" height="11" rx="1.5" fill="none" stroke="#8b949e" stroke-width="1.1" transform="rotate(9 9 6.5)"/><rect x="2.5" y="3" width="9" height="12" rx="1.5" fill="#21262d" stroke="#e6edf3" stroke-width="1.1"/><path d="M5 7h4M5 9.5h2.5" stroke="#3fb950" stroke-width="1.1" stroke-linecap="round"/></svg>`;

/** La jauge : cinq points reliés, puis le compteur des ◆ gagnées pour la prochaine grille (« +2 ◆ »). */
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

/** `on` peut être fractionnaire pendant la cascade : le point en cours se remplit comme une part de tarte. */
export function setGauge(el: HTMLElement, on: number, bank?: number) {
  if (bank !== undefined) el.dataset.bank = String(bank);
  const b = Number(el.dataset.bank);
  el.setAttribute("aria-label", `${Math.floor(on)} sur ${PER_TOKEN} notions testées avant la prochaine ◆, ${b} ◆ en plus pour ta prochaine grille`);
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

/** En-tête de la page : titre, et la marche vers le prochain grade (information seulement : le vrai ou faux n'y compte pas). */
export function notionsHead(): HTMLElement {
  const s = gradeState();
  const cur = s.index >= 0 ? GRADES[s.index] : null;
  const next = GRADES[s.index + 1];
  const color = cur?.color ?? "#8b949e";
  const title = h("div", { class: "np-title" }, h("span", { class: "np-deck", html: DECK }), h("h1", {}, "Notions"));
  if (!next) return h("div", { class: "np-head" }, title, h("p", { class: "np-grade top", style: `color: ${color}` }, `${cur!.name} · plus haut grade`));
  const p = s.progress[s.index + 1];
  const left = p.total - p.done, many = left > 1 ? "s" : "";
  const unit = `${s.unit === "découvertes" ? "découverte" : "maîtrisée"}${many}`;
  const fill = gradeFill(p.done, cur ? s.progress[s.index].total : 0, p.total);
  return h(
    "div",
    { class: "np-head" },
    title,
    h(
      "div",
      { class: "np-grade", style: `--g: ${color}` },
      h("div", { class: "np-gtext" }, h("b", { style: `color: ${color}` }, cur?.name ?? "Sans grade"), h("b", { style: `color: ${next.color}` }, next.name)),
      h(
        "div",
        { class: "np-gline", role: "img", "aria-label": `Prochain grade : ${next.name}, ${left ? `encore ${left} notion${many} ${unit}` : "seuil atteint"}` },
        h("span", { class: "np-dia full" }),
        h("span", { class: "np-gbar" }, h("i", { style: `width: ${fill}%` })),
        h("span", { class: "np-dia", style: `border-color: ${next.color}` }),
      ),
    ),
  );
}
