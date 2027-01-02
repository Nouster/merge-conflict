// #692 La barre vers le prochain examen, sur la carte de HEAD ; #808 une fois atteint, la carte du boss dessous.
import { GAIN_EVENT, SETTLED_EVENT, gainPending, wakePending } from "./careerbar";
import { h } from "./dom";
import { examBoss, examCard } from "./examcard";
import { reducedMotion } from "./fx";
import { GRADES, gradeState } from "./grades";

const CLIMB_MS = 700;

export interface ExamLine {
  el: HTMLElement;
  /** La carte du boss, à poser sous la carte de HEAD ; vide tant que l'examen n'est pas atteint. */
  boss: HTMLElement;
  /** Montre ou cache la part claire (ce que la grille de HEAD va rapporter). */
  preview(on: boolean): void;
  /** La barre et le compteur montent ensemble (#810 : sans vol ni son, la ligne de la barre du haut les porte). */
  fill(): void;
}

/** `plus` : notions de la grille de HEAD. `was` : notions montrées à la dernière visite, quand la barre doit monter. null : dernier grade atteint. */
export function examLine(plus: number, was: number | null): ExamLine | null {
  const s = gradeState();
  const i = s.exam || s.index + 1;
  if (i >= GRADES.length) return null;
  const need = s.progress[i].total;
  const from = Math.min(was ?? s.unlocked, s.unlocked);
  const el = h("div", { class: "gg-exam-slot" });
  const boss = h("div", { class: "exam-slot" });
  // #810 Le boss sort d'abord de la ligne de la barre du haut : la carte se pose après
  const waking = Boolean(s.exam) && wakePending(s.exam);
  if (s.exam && !waking) {
    boss.append(examCard()!);
    return { el, boss, preview: () => undefined, fill: () => undefined };
  }

  const pct = (n: number) => `${Math.min(100, (n / need) * 100)}%`;
  const next = h("i", { class: "next", style: `width: ${pct(s.unlocked + plus)}` });
  const now = h("i", { style: `width: ${pct(from)}` });
  const text = (n: number) => `${Math.min(n, need)}/${need}`;
  const num = h("span", {}, text(from));
  const bar = h("span", { class: "gg-bar", role: "progressbar", "aria-label": `Notions vers ${GRADES[i].name}`, "aria-valuemin": "0", "aria-valuemax": String(need), "aria-valuenow": String(Math.min(need, s.unlocked)) }, next, now);
  // Le premier grade se gagne sans examen
  const line = h("div", { class: "gg-exam" }, h("span", {}, `${i ? "Examen" : "Grade"} ${GRADES[i].name}`), bar, num);
  el.append(line);
  if (s.exam && from === s.unlocked) line.classList.add("full");

  let filled = from === s.unlocked;
  let wanted = true;
  const paint = () => next.classList.toggle("off", !filled || !wanted);
  paint();

  function climb() {
    const t0 = performance.now(), gained = s.unlocked - from;
    const step = (t: number) => {
      if (!line.isConnected) return;
      const k = Math.min(1, Math.max(0, t - t0) / CLIMB_MS), n = from + gained * k;
      now.style.width = pct(n);
      num.textContent = text(Math.round(n));
      if (k < 1) return void requestAnimationFrame(step);
      if (s.exam) return void line.classList.add("full");
      filled = true;
      paint();
    };
    requestAnimationFrame(step);
  }

  const fill = () => {
    if (filled || !line.isConnected) return;
    climb();
  };
  // Des notions volent vers la ligne du haut : cette barre monte en même temps
  const together = from !== s.unlocked && gainPending();
  if (together) document.addEventListener(GAIN_EVENT, fill, { once: true });
  if (waking) {
    document.addEventListener(
      SETTLED_EVENT,
      () => {
        if (!line.isConnected) return;
        const b = examBoss(i);
        if (!reducedMotion()) b.classList.add("land");
        line.remove();
        boss.append(b);
      },
      { once: true },
    );
  }

  return {
    el,
    boss,
    preview(on) {
      wanted = on;
      paint();
    },
    fill() {
      if (!together) fill();
    },
  };
}
