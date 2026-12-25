// #550 Examens de promotion hors partie : le bouton ★, l'attente après un refus et la consigne.
import { sound } from "./audio";
import { button } from "./button";
import { ALL_GRIDS } from "./config";
import { h } from "./dom";
import { EXAMS, countGrid, nextAttempt, parseExamSave, pausedAttempt, retryLeft, retryNeed, type ExamSave } from "./examcore";
import { waitCard, waitTrack } from "./examwait";
import { reducedMotion, vibrate } from "./fx";
import { GRADES, gradeState } from "./grades";
import { octicon, type Octicon } from "./octicons";
import { currentRefusals, examSaveId, examShown, loadGridSave, saveRefusals, takeExamShown } from "./storage";

/** Grilles à terminer après un refus : 5 % des grilles du jeu, nouvelles branches comprises. */
export const RETRY_NEED = retryNeed(ALL_GRIDS.length);

/** Branche de l'examen : la version qu'il donne. */
export const examBranch = (i: number) => `exam/v${i + 1}`;
/** Grilles qui manquent encore pour passer l'examen du grade `i`, 0 s'il est ouvert. */
export const examWait = (i: number) => retryLeft(currentRefusals(), i, RETRY_NEED);
const doneSince = (i: number) => Math.min(RETRY_NEED, currentRefusals()[i]?.done.length ?? 0);

/** L'examen en pause, s'il est lisible et que sa tentative n'a pas été refusée ailleurs. */
export function examPause(i: number): ExamSave | null {
  const save = parseExamSave(loadGridSave(examSaveId(i)));
  return save && pausedAttempt(save) >= nextAttempt(currentRefusals(), i) ? save : null;
}

/** Une grille vient d'être terminée : elle compte pour le prochain essai. */
export function countForExam(gridId: string) {
  const { exam } = gradeState();
  if (exam && examWait(exam)) saveRefusals(countGrid(currentRefusals(), exam, gridId));
}

/** L'attente seule (fin de grille, refus, profil) ; `fresh` : la dernière grille vient d'être gagnée et s'anime. */
export const waitBar = (i: number, fresh = false) => waitTrack(RETRY_NEED, doneSince(i), fresh);

/** Modèle « Événement » de docs/boutons.md : la couleur du grade sur l'étoile seulement. */
export function eventButton(i: number): HTMLElement {
  const p = examPause(i);
  const go = () => {
    sound.sfx("branch");
    vibrate(30);
    openBrief(i);
  };
  return h(
    "button",
    { class: "exam-event", type: "button", style: `--c: ${GRADES[i].color}`, onclick: go },
    h("span", { class: "exam-star", "aria-hidden": "true" }, "★"),
    h("span", {}, p ? `Reprendre l'examen ${GRADES[i].name} · ${p.found}/${p.grid.words.length}` : `Passer l'examen ${GRADES[i].name}`),
  );
}

/** Accueil : le bouton ★, ou l'attente après un refus, avec les grilles gagnées depuis la dernière visite. */
export function examCard(): HTMLElement | null {
  const { exam: i } = gradeState();
  if (!i) return null;
  const refusal = currentRefusals()[i];
  const button = () => {
    const b = eventButton(i);
    b.classList.add("on-home");
    return b;
  };
  if (!refusal) return button();
  const key = `${i}.${refusal.attempt}`;
  if (!examWait(i) && examShown(key) >= RETRY_NEED) return button();
  const to = doneSince(i);
  const from = takeExamShown(key, to);
  if (to >= RETRY_NEED && (reducedMotion() || from >= to)) return button();
  return h(
    "section",
    { class: "exam-card", style: `--c: ${GRADES[i].color}`, "aria-label": `Examen ${GRADES[i].name}` },
    h("h2", {}, "Examen ", h("span", {}, GRADES[i].name)),
    waitCard({ need: RETRY_NEED, from, to, still: reducedMotion(), go: button }),
  );
}

/** Fin de grille : le bouton ★, ou le nombre de grilles qui manquent. */
export function examRow(): HTMLElement | null {
  const { exam: i } = gradeState();
  if (!i) return null;
  const left = examWait(i);
  if (!left) {
    const b = eventButton(i);
    b.classList.add("pop");
    return b;
  }
  return h(
    "div",
    { class: "exam-row", style: `--c: ${GRADES[i].color}` },
    h("b", {}, `Examen ${GRADES[i].name}`),
    h("span", {}, `Encore ${left} grille${left > 1 ? "s" : ""}`),
    waitBar(i, true),
  );
}

// ───────────────────────────── cartes

export const badge = (cls: string, icon: Octicon, text: string) => h("span", { class: `hf-badge ${cls}` }, h("span", { "aria-hidden": "true", html: octicon(icon) }), text);
export const checkLine = (cls: string, icon: Octicon, text: string) => h("span", { class: `hf-ck ${cls}` }, h("span", { "aria-hidden": "true", html: octicon(icon) }), h("span", {}, text));

/** Une carte de pull request par-dessus l'écran ; le focus y reste, sur son bouton principal. `leave` : Échap. */
export function examDialog(cls: string, label: string, go: HTMLElement, body: (HTMLElement | null)[], leave?: () => void): HTMLElement {
  document.querySelector(".exam-ov")?.remove();
  const card = h("div", { class: `hf-pr ${cls}`, role: "dialog", "aria-modal": "true", "aria-label": label }, ...body);
  const el = h("div", { class: "hf-overlay exam-ov" }, card);
  el.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && leave) {
      e.preventDefault();
      leave();
    }
    if (e.key !== "Tab") return;
    const all = [...card.querySelectorAll<HTMLElement>("button")];
    const at = all.indexOf(document.activeElement as HTMLElement);
    e.preventDefault();
    all[(at + (e.shiftKey ? -1 : 1) + all.length) % all.length]?.focus();
  });
  document.body.append(el);
  go.focus({ preventScroll: true });
  return el;
}

/** La consigne, avant une nouvelle tentative ; un examen en pause reprend tout de suite. */
export function openBrief(i: number) {
  if (examWait(i)) return;
  const start = () => (location.hash = "#/examen");
  if (examPause(i)) return void start();
  const rule = EXAMS[i]!, g = GRADES[i];
  const opener = document.activeElement as HTMLElement | null;
  const close = () => {
    el.remove();
    opener?.focus?.({ preventScroll: true });
  };
  const go = button({ model: "primary", text: `git switch ${examBranch(i)}`, label: `Commencer l'examen ${g.name}`, guard: true, onPress: () => { el.remove(); start(); } });
  const el = examDialog(
    "exam-open",
    `Examen ${g.name}`,
    go.el,
    [
      h("div", { class: "hf-prh" }, badge("open", "git-pull-request", "Open"), h("strong", { class: "hf-prt" }, `Examen ${g.name}`)),
      h("p", { class: "hf-prb" }, h("span", { style: `color: ${g.color}` }, examBranch(i)), " → main"),
      h("div", { class: "exam-rule", style: `--c: ${g.color}` }, h("span", { class: "exam-ic", "aria-hidden": "true", html: octicon(rule.icon) }), h("div", {}, h("h2", {}, rule.name), h("p", {}, rule.say(rule.words)))),
      h(
        "div",
        { class: "hf-checks" },
        checkLine("no", "x", rule.errors === 1 ? "Aucune erreur permise" : `Refusé à la ${rule.errors}ᵉ erreur`),
        checkLine("mut", "lock", "Sans jeton ◆"),
        checkLine("mut", "history", `Échec : ${RETRY_NEED} grilles avant de réessayer`),
      ),
      go.el,
      h("button", { class: "exam-ghost", type: "button", onclick: close }, "Plus tard"),
    ],
    close,
  );
}
