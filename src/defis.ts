// #214 Vrai ou faux dans la fiche : la question sous le titre, la réponse à la fin, sans chrono ni pénalité.
import type { FicheData } from "virtual:fiches";
import { IS_DEVELOP } from "./env";
import { h } from "./dom";
import { reducedMotion } from "./fx";
import { sound } from "./audio";
import { PER_TOKEN, answer, canAnswer, cardKey, emptyDefis, gauge, nextCard, parseDefis, release, statementIndex, statusOf, takeBonus, type AnswerResult, type DefisState } from "./defiscore";

import { markTip } from "./onboarding";

const KEY = IS_DEVELOP ? "merge-conflict:develop:defis:v1" : "merge-conflict:defis:v1";

export function loadDefis(): DefisState {
  try {
    return parseDefis(JSON.parse(localStorage.getItem(KEY) ?? "null"));
  } catch {
    return emptyDefis();
  }
}

function saveDefis(s: DefisState) {
  try {
    localStorage.setItem(KEY, JSON.stringify(s));
  } catch {
    /* navigation privée */
  }
}

/** git reset --hard : les fiches redeviennent à tester. */
export function resetDefis() {
  try {
    localStorage.removeItem(KEY);
  } catch {
    /* navigation privée */
  }
}

/** Fin de grille : les fiches ratées reviennent. */
export function releaseDefis() {
  saveDefis(release(loadDefis()));
}

/** Début d'une grille (hors Hotfix) : les ◆ gagnées s'ajoutent à ses jetons. */
export function takeBonusTokens(): number {
  const { state, bonus } = takeBonus(loadDefis());
  if (bonus) saveDefis(state);
  return bonus;
}

export const defiStatus = (theme: string, mot: string) => statusOf(loadDefis(), cardKey(theme, mot));

/** Une réponse au vrai ou faux : enregistrée tout de suite, avec son bruit. `null` si la notion ne peut plus être testée. */
export function answerDefi(theme: string, f: FicheData, idx: number, choice: "vrai" | "faux"): AnswerResult | null {
  const key = cardKey(theme, f.mot);
  const before = loadDefis();
  if (!canAnswer(before, key)) return null;
  const r = answer(before, key, idx, choice, f.defis);
  saveDefis(r.state);
  sound.sfx(r.ok ? "hit" : "miss");
  window.dispatchEvent(new CustomEvent("merge-conflict:defi", { detail: { key, ok: r.ok } }));
  return r;
}

/** D'où la fiche est ouverte : fin de grille (enchaînement des fiches de la grille), en partie, page Notions. */
export interface DefiContext {
  from: "fin" | "grid" | "notions";
  /** Fin de grille : les fiches de la grille (thème/MOT), dans l'ordre. */
  keys?: string[];
  /** Ouvre une autre fiche de la grille. */
  open?: (key: string) => void;
  /** Retour à l'écran d'origine (ferme la fiche). */
  back: () => void;
}

/**
 * Les deux morceaux du vrai/faux pour une fiche : la ligne de question (sous le titre)
 * et le bloc de réponse (à la fin). `body` : le corps de la fiche, pour surligner la phrase.
 */
export function defiParts(theme: string, f: FicheData, ctx: DefiContext, body: HTMLElement) {
  if (f.defis.length !== 2) return { question: null, answerBlock: null, badge: null };
  const key = cardKey(theme, f.mot);
  let s = loadDefis();
  const idx = statementIndex(s, key, Math.random() < 0.5 ? 0 : 1);
  const d = f.defis[idx];

  const badge = h("span", { class: "defi-badge", hidden: statusOf(s, key) !== "tested" }, "✓ testée");
  const qline = h("p", { class: "defi-q" }, h("span", { class: "defi-mark", "aria-hidden": "true" }, "◆ "), h("b", {}, "Vrai ou faux ? "), h("span", { html: d.affirmation }));
  const hint = !s.hinted && canAnswer(s, key) ? h("p", { class: "defi-hint", role: "note" }, h("span", { class: "h" }, "hint: "), "Trouve la réponse dans la fiche. 5 bonnes réponses = +1 ◆.") : null;
  if (hint) {
    saveDefis((s = { ...s, hinted: true }));
    markTip("defis"); // #459 rejouable dans git help
  }
  const question = h("div", { class: "defi-top" }, qline, hint);

  const btn = (choice: "vrai" | "faux", label: string) => h("button", { class: "btn defi-vf", type: "button", "data-choice": choice, onclick: () => onAnswer(choice) }, label);
  const vrai = btn("vrai", "Vrai"), faux = btn("faux", "Faux");
  const result = h("div", { class: "defi-res", role: "status" });
  const after = h("div", { class: "defi-after" });
  const answerBlock = h("section", { class: "fiche-sec defi-a" }, h("h3", {}, "Alors, vrai ou faux ?"), h("div", { class: "defi-btns" }, vrai, faux), result, after);

  /** La phrase de la fiche qui porte la réponse. */
  const phraseEl = () => {
    const want = d.phrase.replace(/\s+/g, " ").trim();
    return [...body.querySelectorAll<HTMLElement>(".fiche-sec li, .fiche-sec p")].find((el) => (el.textContent ?? "").replace(/\s+/g, " ").includes(want)) ?? null;
  };

  const showResult = (ok: boolean, choice: "vrai" | "faux", fresh: boolean, token = false, firstFail = false) => {
    for (const b of [vrai, faux]) {
      b.setAttribute("aria-disabled", "true");
      b.classList.toggle("picked", b.dataset.choice === choice);
      b.classList.toggle(ok ? "good" : "bad", b.dataset.choice === choice);
    }
    question.classList.add(ok ? "ok" : "ko");
    hint?.remove();
    const hl = phraseEl();
    hl?.classList.add("defi-hl");
    result.className = `defi-res ${ok ? "ok" : "ko"}`;
    result.replaceChildren(
      ...[h("b", {}, ok ? "✓ 1 passed" : "✗ 1 failed"),
      " ",
      h("span", { html: `· ${ok ? "" : d.reponse === "vrai" ? "C'était vrai. " : "C'était faux. "}${d.explication}` }),
      hl ? h("button", { class: "defi-see", type: "button", onclick: () => hl.scrollIntoView({ block: "center", behavior: reducedMotion() ? "auto" : "smooth" }) }, "↑ voir la phrase surlignée") : null,
      ].filter((x): x is HTMLElement | string => x !== null),
    );
    const parts: (HTMLElement | null)[] = [];
    if (ok && fresh) {
      const n = gauge(loadDefis().tested);
      const dots = h("span", { class: "defi-dots", "aria-hidden": "true" }, ...Array.from({ length: PER_TOKEN }, (_, i) => h("span", { class: i < n ? (i === n - 1 ? "on new" : "on") : "" }, i < n ? "●" : "○")));
      parts.push(h("p", { class: "defi-gauge", "aria-label": `${n} fiches testées sur ${PER_TOKEN} pour le prochain jeton` }, "✓ fiche testée · ", dots, ` ${n}/${PER_TOKEN} → +1 ◆`));
    }
    if (!ok) parts.push(firstFail ? h("p", { class: "defi-hint" }, h("span", { class: "h" }, "hint: "), "Pas de pénalité. Cette fiche reviendra à ta prochaine fin de grille.") : h("p", { class: "defi-later" }, "La fiche reviendra à ta prochaine fin de grille."));
    parts.push(nav());
    after.replaceChildren(...parts.filter((p): p is HTMLElement => p !== null));
    badge.hidden = !ok;
    if (token) tokenWon(answerBlock);
  };

  /** Après la réponse : fiche suivante de la grille, résumé, ou retour. */
  const nav = () => {
    const st = loadDefis();
    const backLabel = ctx.from === "grid" ? "Retour à la grille" : ctx.from === "notions" ? "Retour aux notions" : "Retour à la fin de grille";
    const back = h("button", { class: "btn", type: "button", onclick: ctx.back }, backLabel);
    if (ctx.from !== "fin" || !ctx.keys) return h("div", { class: "defi-nav" }, back);
    const nx = nextCard(st, ctx.keys, key);
    if (nx && ctx.open) return h("div", { class: "defi-nav" }, h("button", { class: "btn primary", type: "button", onclick: () => ctx.open!(nx) }, "Fiche suivante ›"), back);
    const done = ctx.keys.filter((k) => statusOf(st, k) === "tested").length, later = ctx.keys.filter((k) => statusOf(st, k) === "waiting").length;
    return h("div", { class: "defi-nav" }, h("p", { class: "defi-sum" }, `Grille testée : ${done}/${ctx.keys.length} ${ctx.keys.length > 1 ? "fiches testées" : "fiche testée"}${later ? ` · ${later} à retenter plus tard` : " ✓"}`), back);
  };

  const onAnswer = (choice: "vrai" | "faux") => {
    const r = answerDefi(theme, f, idx, choice);
    if (r) showResult(r.ok, choice, true, r.token, r.firstFail);
  };

  // Déjà répondue : on réaffiche le résultat
  const c = s.cards[key];
  if (c?.last && !canAnswer(s, key)) showResult(c.last.ok, c.last.choice, false);

  return { question, answerBlock, badge };
}

/** 5 fiches testées : la ◆ s'envole vers le compteur, une cloche, le compteur saute, un toast. */
function tokenWon(from: HTMLElement) {
  const counter = bonusCounter();
  const done = () => {
    counter.hidden = false;
    counter.textContent = `◆ ${loadDefis().bonus}`;
    counter.classList.remove("bump");
    void counter.offsetWidth;
    counter.classList.add("bump");
    const t = h("p", { class: "defi-toast", role: "status" }, "+1 ◆ · 5 fiches testées");
    document.querySelector("dialog[open]")?.append(t) ?? document.body.append(t);
    window.setTimeout(() => t.remove(), 2600);
  };
  window.setTimeout(() => {
    sound.sfx("token");
    if (reducedMotion()) return done();
    const a = from.getBoundingClientRect(), b = counter.getBoundingClientRect();
    const fly = h("span", { class: "defi-fly", "aria-hidden": "true" }, "◆");
    fly.style.left = `${a.left + a.width / 2}px`;
    fly.style.top = `${a.top + 20}px`;
    fly.style.setProperty("--dx", `${b.left + b.width / 2 - (a.left + a.width / 2)}px`);
    fly.style.setProperty("--dy", `${b.top + b.height / 2 - (a.top + 20)}px`);
    (document.querySelector("dialog[open]") ?? document.body).append(fly);
    window.setTimeout(() => {
      fly.remove();
      done();
    }, 1000);
  }, 700);
}

/** Le compteur ◆ des jetons gagnés pour la prochaine grille, dans l'en-tête de la fiche. */
function bonusCounter(): HTMLElement {
  return document.querySelector<HTMLElement>(".fiche-panel .defi-bank") ?? h("span");
}

/** Le compteur à placer dans l'en-tête de la fiche (caché tant qu'aucune ◆ n'attend). */
export function bankEl(): HTMLElement {
  const n = loadDefis().bonus;
  return h("span", { class: "defi-bank", title: "Jetons ◆ en plus pour ta prochaine grille", hidden: n === 0 }, `◆ ${n}`);
}

