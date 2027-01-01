// #550 Examens de promotion hors partie : la carte du boss et le bouton « Tenter » (#808), l'attente après un refus et la consigne.
import { closeOnBack } from "./backclose";
import { sound } from "./audio";
import { button } from "./button";
import { h } from "./dom";
import { EXAMS, countGrid, nextAttempt, parseExamSave, pausedAttempt, retryLeft, retryNeed, type ExamSave } from "./examcore";
import { waitCard, waitTrack } from "./examwait";
import { reducedMotion, vibrate } from "./fx";
import { GRADES, gradeState } from "./grades";
import { octicon, type Octicon } from "./octicons";
import { currentRefusals, examSaveId, examShown, loadGridSave, saveRefusals, takeExamShown } from "./storage";
import { hexagon } from "./xpscreen";

/** Branche de l'examen : la version qu'il donne. */
export const examBranch = (i: number) => `exam/v${i + 1}`;
/** Grilles qui manquent encore pour passer l'examen du grade `i`, 0 s'il est ouvert. */
export const examWait = (i: number) => retryLeft(currentRefusals(), i);
const doneSince = (i: number) => Math.min(retryNeed(i), currentRefusals()[i]?.done.length ?? 0);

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
export const waitBar = (i: number, fresh = false) => waitTrack(retryNeed(i), doneSince(i), fresh);

/** #808 Doré = examen, couleur du grade = grade, blanc = jouer. Son et vibration du modèle « Événement ». */
export function examTake(i: number) {
  const p = examPause(i), verb = p ? "Reprendre" : "Tenter";
  const label = `${verb} l'examen ${GRADES[i].name}, ${EXAMS[i]!.name}${p ? `, ${p.found} mot${p.found > 1 ? "s" : ""} sur ${p.grid.words.length}` : ""}`;
  const onclick = () => {
    sound.sfx("branch");
    vibrate(30);
    openBrief(i);
  };
  return { p, verb, label, onclick };
}

const gradeName = (i: number) => h("em", { style: `color: ${GRADES[i].color}` }, GRADES[i].name);
const pillText = (verb: string) => [h("span", { class: "exam-verb" }, verb), h("span", { "aria-hidden": "true" }, "▸")];

/** Le bouton seul, là où l'hexagone est déjà à l'écran (profil, fin de grille). */
export function examPill(i: number): HTMLElement {
  const { verb, label, onclick } = examTake(i);
  // hors-modele: pastille « Tenter » des examens (docs/boutons.md)
  return h("button", { class: "exam-pill", type: "button", "aria-label": label, onclick }, ...pillText(verb));
}

/** Accueil : la carte du boss, sous la carte de HEAD ; toute la carte est le bouton. */
export function examBoss(i: number): HTMLElement {
  const { p, verb, label, onclick } = examTake(i);
  // hors-modele: carte du boss, exception au modèle « Événement » (docs/boutons.md)
  return h(
    "button",
    { class: "exam-boss", type: "button", "aria-label": label, style: "--c: var(--gold)", onclick },
    h("span", { class: "exam-hex" }, hexagon(i, "next", 48)),
    h("span", { class: "exam-t" }, h("b", {}, EXAMS[i]!.name), h("small", {}, ...(p ? [`En pause · ${p.found}/${p.grid.words.length}`] : ["Examen ", gradeName(i)]))),
    h("span", { class: "exam-pill", "aria-hidden": "true" }, ...pillText(verb)),
  );
}

/** Fin de grille : l'épreuve, le grade et le bouton. */
export function examEnd(i: number): HTMLElement {
  return h("div", { class: "exam-end" }, h("span", { class: "exam-t" }, h("b", {}, EXAMS[i]!.name), h("small", {}, "Examen ", gradeName(i))), examPill(i));
}

/** Accueil (#692, #808) : la carte du boss, éteinte après un refus, avec les grilles gagnées depuis la dernière visite. */
export function examCard(): HTMLElement | null {
  const { exam: i } = gradeState();
  if (!i) return null;
  const refusal = currentRefusals()[i];
  if (!refusal) return examBoss(i);
  const key = `${i}.${refusal.attempt}`;
  if (!examWait(i) && examShown(key) >= retryNeed(i)) return examBoss(i);
  const to = doneSince(i);
  const from = takeExamShown(key, to);
  if (to >= retryNeed(i) && (reducedMotion() || from >= to)) return examBoss(i);
  const relit = () => {
    const b = examBoss(i);
    b.classList.add("relit");
    return b;
  };
  return h(
    "section",
    { class: "exam-card exam-wait", style: "--c: var(--gold)", "aria-label": `Examen ${GRADES[i].name}` },
    h("span", { class: "exam-hex" }, hexagon(i, "fut", 48)),
    h("div", { class: "exam-t" }, h("b", {}, EXAMS[i]!.name), waitCard({ need: retryNeed(i), from, to, still: reducedMotion(), go: relit })),
  );
}

/** Fin de grille : le bouton « Tenter », ou le nombre de grilles qui manquent. */
export function examRow(): HTMLElement | null {
  const { exam: i } = gradeState();
  if (!i) return null;
  const left = examWait(i);
  if (!left) {
    const row = examEnd(i);
    row.classList.add("exam-row", "pop");
    return row;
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
  if (leave) closeOnBack(el, leave);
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
        checkLine("mut", "lock", "Sans debug ◆"),
        checkLine("mut", "history", `Échec : ${retryNeed(i)} grilles avant de réessayer`),
      ),
      go.el,
      h("button", { class: "exam-ghost", type: "button", onclick: close }, "Plus tard"),
    ],
    close,
  );
}
