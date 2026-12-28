// #690 Les boutons qui ramènent à la grille en attente, et l'annonce de l'examen sur l'écran de fin.
import "./examnext.css";
import { sound } from "./audio";
import { button } from "./button";
import { h } from "./dom";
import { commandButton, type EndReveal, type NextStep } from "./endscreen";
import { afterExam, afterName, forgetAfter, keepAfter, type AfterExam } from "./examafter";
import { examPause, openBrief } from "./examcard";
import { EXAMS } from "./examcore";
import { reducedMotion, vibrate } from "./fx";
import { GRADES } from "./grades";

/** Va à la grille en attente, qui est alors oubliée. */
export function goAfter() {
  const next = afterExam();
  forgetAfter();
  location.hash = next?.href ?? "#/";
}

/** « $ git switch <branche> » vers la grille en attente. */
export const switchButton = (next: AfterExam, guard?: boolean) =>
  button({ model: "primary", text: `git switch ${next.branch}`, sub: afterName(next), label: `Grille suivante : ${afterName(next)}`, guard, onPress: goAfter }).el;

/** « Grille suivante 3/5 », modèle Secondaire. */
export const nextGridButton = (next: AfterExam, run: () => void = goAfter) =>
  button({ model: "secondary", text: next.counter ? `Grille suivante ${next.counter}` : "Grille suivante", label: `Grille suivante : ${afterName(next)}`, onPress: run }).el;

/** Le Setup ouvert depuis un univers gagné : la grille qui attend reste en bas.
 *  Secondaire tant que « brancher » est proposé, principal ensuite : un seul principal à la fois. */
export function nextBar(all: HTMLElement): HTMLElement | null {
  const next = afterExam();
  if (!next?.setup) return null;
  const bar = h("div", { class: "su-next" });
  let was: boolean | null = null;
  const paint = () => {
    const offered = Boolean(all.querySelector("button")) && !all.classList.contains("go");
    if (offered === was) return;
    was = offered;
    bar.replaceChildren(offered ? nextGridButton(next) : switchButton(next));
  };
  new MutationObserver(paint).observe(all, { childList: true, attributes: true, attributeFilter: ["class"] });
  paint();
  return bar;
}

/** Après le score : la barre file au logo (550), il est touché (1000), l'étincelle part (1350) puis la commande se tape. */
const RUN_AT = 550, HIT_AT = 1000, SPARK_AT = 1350, FLY = 520, TYPE_MS = 26;

/** L'annonce de l'examen du grade `i` : la commande de l'écran de fin attend le score, puis devient l'examen. */
export function examReveal(i: number, next: NextStep): EndReveal {
  const g = GRADES[i];
  const cmd = examPause(i) ? "reprendre" : "passer";
  const go = commandButton(`${cmd === "passer" ? "Passer" : "Reprendre"} l'examen ${g.name}`, h("span", {}, `${g.name} · ${EXAMS[i]!.name}`));
  go.el.classList.add("exam-next", "wait");
  go.el.setAttribute("aria-disabled", "true");
  go.el.addEventListener("click", () => {
    if (go.el.getAttribute("aria-disabled") === "true" || go.el.classList.contains("busy")) return;
    go.el.classList.add("busy");
    keepNext();
    sound.sfx("keyenter");
    vibrate(15);
    window.setTimeout(() => {
      go.el.classList.remove("busy");
      openBrief(i);
    }, reducedMotion() ? 0 : 420);
  });
  /** Sur la dernière grille d'une branche, rien n'attend : l'examen ramène à l'accueil. */
  const keepNext = () => (next.counter ? keepAfter(next) : forgetAfter());
  const other = next.counter
    ? nextGridButton(next, () => (location.hash = next.href))
    : button({ model: "secondary", text: "Branches", label: "Retour aux branches", onPress: () => (location.hash = "#/") }).el;
  other.classList.add("end-other");
  const said = h("p", { class: "sr-only", role: "status" });

  const timers: number[] = [];
  let done = false, root: HTMLElement | null = null;
  const card = () => root?.querySelector<HTMLElement>(".xp-card") ?? null;
  const gold = () => {
    const c = card();
    c?.classList.add("ready");
    const head = c?.querySelector(".xp-head span");
    if (head) head.textContent = "Examen débloqué";
  };
  const enable = () => {
    go.el.removeAttribute("aria-disabled");
    const a = document.activeElement;
    if (go.el.isConnected && (!a || a === document.body || a.classList.contains("end-main")) && !document.querySelector("dialog:modal, .ab-menu")) go.el.focus({ preventScroll: true });
  };
  const write = (still: boolean) => {
    go.el.classList.remove("wait");
    said.textContent = `Examen débloqué : ${g.name}`;
    const ms = go.type(still, cmd === "passer" ? "passer " : "reprendre ", "l'examen", TYPE_MS);
    for (let t = 60; t < ms; t += 95) sound.sfx("type", t);
    if (still) enable();
    else timers.push(window.setTimeout(enable, ms + 200));
  };
  /** Tout de suite l'état final (animations réduites, ou le joueur part revoir la grille). */
  const finish = () => {
    if (!root) return;
    timers.splice(0).forEach(clearTimeout);
    root.querySelectorAll(".exam-spark").forEach((s) => s.remove());
    card()?.classList.remove("weld");
    gold();
    if (!done) write(true);
    else enable();
    done = true;
  };
  const land = (page: HTMLElement, still: boolean) => {
    root = page;
    if (still || reducedMotion()) return finish();
    const at = (ms: number, f: () => void) => timers.push(window.setTimeout(f, ms));
    at(RUN_AT, () => {
      gold();
      card()?.classList.add("weld");
      sound.sfx("rise");
    });
    at(HIT_AT, () => {
      sound.sfx("branch");
      vibrate([30, 40, 60]);
    });
    at(SPARK_AT, () => {
      const logo = card()?.querySelector<HTMLElement>(".xp-boss");
      if (logo && go.el.isConnected) spark(page, logo, go.el);
    });
    at(SPARK_AT + FLY, () => {
      done = true;
      go.el.classList.add("lit");
      vibrate(15);
      write(false);
    });
  };
  return { command: go.el, nodes: [go.el, other, said], land, finish, keepNext };
}

/** Une étincelle part du logo et tombe dans la commande : l'œil suit. */
function spark(root: HTMLElement, from: HTMLElement, to: HTMLElement) {
  const a = from.getBoundingClientRect(), b = to.getBoundingClientRect();
  const x0 = a.left + a.width / 2, y0 = a.top + a.height / 2, x1 = b.left + 26, y1 = b.top + 24;
  const cx = x0 + 10, cy = (y0 + y1) / 2 + 40; // courbe qui longe le bord droit
  for (let k = 0; k < 6; k++) {
    const dot = h("i", { class: "exam-spark", "aria-hidden": "true" });
    root.append(dot);
    const scale = 1 - k * 0.13;
    const path = Array.from({ length: 13 }, (_, n) => {
      const t = n / 12;
      const x = (1 - t) ** 2 * x0 + 2 * t * (1 - t) * cx + t * t * x1, y = (1 - t) ** 2 * y0 + 2 * t * (1 - t) * cy + t * t * y1;
      return { transform: `translate(${x}px, ${y}px) scale(${scale})`, opacity: 1 - k * 0.15 };
    });
    dot.animate(path, { duration: FLY, delay: k * 22, easing: "cubic-bezier(.5, 0, .7, .6)", fill: "backwards" }).onfinish = () => dot.remove();
  }
}
