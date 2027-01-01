// #692 La barre vers le prochain examen, sur la carte de HEAD ; #808 une fois atteint, la carte du boss dessous.
import { sound } from "./audio";
import { h } from "./dom";
import { examBoss, examCard } from "./examcard";
import { reducedMotion, vibrate } from "./fx";
import { GRADES, gradeState } from "./grades";
import { currentRefusals } from "./storage";

const FLY_MS = 800;
const CLIMB_MS = 700;
const NOTES = 5;

export interface ExamLine {
  el: HTMLElement;
  /** La carte du boss, à poser sous la carte de HEAD ; vide tant que l'examen n'est pas atteint. */
  boss: HTMLElement;
  /** Montre ou cache la part claire (ce que la grille de HEAD va rapporter). */
  preview(on: boolean): void;
  /** « +31 » part de la grille finie, puis la barre et le compteur montent ensemble. */
  fill(from: HTMLElement | null): void;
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
  if (s.exam && (from >= need || from === s.unlocked || currentRefusals()[i])) {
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

  let filled = from === s.unlocked;
  let wanted = true;
  const paint = () => next.classList.toggle("off", !filled || !wanted);
  paint();

  function ready() {
    line.classList.add("full");
    sound.sfx("promo");
    vibrate(40);
    window.setTimeout(() => {
      if (!line.isConnected) return;
      const b = examBoss(i);
      if (!reducedMotion()) b.classList.add("land");
      line.remove();
      boss.append(b);
    }, 450);
  }

  function climb() {
    const t0 = performance.now(), gained = s.unlocked - from;
    let note = 0;
    const step = (t: number) => {
      if (!line.isConnected) return;
      const k = Math.min(1, Math.max(0, t - t0) / CLIMB_MS), n = from + gained * k;
      now.style.width = pct(n);
      num.textContent = text(Math.round(n));
      if (note < NOTES && k * NOTES >= note + 1) sound.sfx("point", 0, note++);
      if (k < 1) return void requestAnimationFrame(step);
      if (s.exam) return ready();
      filled = true;
      paint();
    };
    requestAnimationFrame(step);
  }

  return {
    el,
    boss,
    preview(on) {
      wanted = on;
      paint();
    },
    fill(src) {
      if (filled || !line.isConnected) return;
      if (!src?.isConnected) return climb();
      const a = src.getBoundingClientRect(), z = bar.getBoundingClientRect();
      const x = a.left + a.width / 2, y = a.top + a.height / 2;
      const f = h("span", { class: "gg-fly", "aria-hidden": "true", style: `left: ${x}px; top: ${y}px` }, `+${s.unlocked - from}`);
      document.body.append(f);
      const dx = z.left + z.width * Math.min(1, from / need) - x, dy = z.top + z.height / 2 - y;
      // Changement d'écran en plein vol : rien ne reste par-dessus
      const drop = () => f.remove();
      window.addEventListener("hashchange", drop, { once: true });
      f.animate(
        [
          { transform: "translate(-50%, -50%) scale(.6)", opacity: 0 },
          { transform: "translate(-50%, -130%) scale(1.2)", opacity: 1, offset: 0.3 },
          { transform: "translate(-50%, -130%) scale(1.2)", opacity: 1, offset: 0.45 },
          { transform: `translate(calc(-50% + ${dx}px), calc(-50% + ${dy}px)) scale(.55)`, opacity: 1 },
        ],
        { duration: FLY_MS, easing: "ease-in-out" },
      ).onfinish = () => {
        window.removeEventListener("hashchange", drop);
        drop();
        climb();
      };
    },
  };
}
