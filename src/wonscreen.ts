// #551 « Univers débloqué » : après la promotion, les 8 puces se branchent autour de l'avatar, puis le look s'anime.
import { sound } from "./audio";
import { cmdButton } from "./cmdbutton";
import { h } from "./dom";
import { afterExam } from "./examafter";
import { goAfter, nextGridButton } from "./examnext";
import { reducedMotion, vibrate } from "./fx";
import { lookCanvas } from "./look";
import { avatar } from "./profile";
import { PARTS, SLOTS, WON, kit, wonAt } from "./setupkit";

/** Première puce, puis une toutes les `GAP` ms ; `LAND` : la durée du vol. */
const START = 450, GAP = 150, LAND = 260;

/** Montre l'univers que donne l'examen `grade`, puis ouvre le Setup dessus ; sinon passe à `next`. */
export function showWonWorld(grade: number, next: () => void) {
  const u = wonAt(grade);
  if (!u) return next();
  document.querySelector(".won")?.remove();
  const still = reducedMotion(), timers: number[] = [];
  const act = h("div", { class: "won-act" });
  const el = h(
    "div",
    { class: `won${still ? " still" : ""}`, role: "dialog", "aria-modal": "true", tabindex: "-1", "aria-label": `Univers débloqué : ${u.name}, 8 puces et un nouveau look pour ton avatar`, style: `--bg: ${u.bg}; --c1: ${u.c1}` },
    h(
      "div",
      { class: "won-stage", "aria-hidden": "true" },
      h("i", { class: "won-wave" }),
      ...SLOTS.map((s, i) => {
        const a = (i / SLOTS.length) * Math.PI * 2 - Math.PI / 2, x = Math.cos(a), y = Math.sin(a);
        return h("span", { class: "won-chip", style: `--x: ${Math.round(x * 126)}px; --y: ${Math.round(y * 126)}px; --fx: ${Math.round(x * 460)}px; --fy: ${Math.round(y * 460)}px; --d: ${START + i * GAP}ms`, html: `<svg viewBox="0 0 24 24">${PARTS[s.id]}</svg>` });
      }),
      h("div", { class: "won-me" }, avatar(84), lookCanvas(u)),
    ),
    h("div", { class: "won-txt" }, h("span", { class: "won-lab" }, "Univers débloqué"), h("strong", {}, u.name), h("span", {}, "8 puces et un nouveau look pour ton avatar")),
    act,
  );
  const close = () => {
    timers.forEach((t) => window.clearTimeout(t));
    document.removeEventListener("keydown", onKey, true);
    window.removeEventListener("hashchange", close);
    el.remove();
  };
  const leave = () => {
    close();
    const next = afterExam();
    if (next) next.setup = true; // #690 la grille reste épinglée en bas du Setup
    kit.arrival = u.id;
    location.hash = "#/setup";
  };
  const onKey = (e: KeyboardEvent) => {
    if (e.key === "Escape") { e.preventDefault(); leave(); }
    if (e.key === "Tab") { e.preventDefault(); const all = [...act.querySelectorAll<HTMLElement>("button")]; (all[(all.indexOf(document.activeElement as HTMLElement) + 1) % all.length] ?? el).focus(); }
  };
  const done = () => {
    // Le bouton naît ici : sa protection contre le double appui part du moment où on le voit
    const go = cmdButton({ cmd: "ouvrir", target: "le Setup", label: "Ouvrir le Setup", run: leave });
    act.append(go);
    const next = afterExam();
    if (next) act.append(nextGridButton(next, () => { close(); goAfter(); }));
    el.classList.add("on");
    sound.sfx("universe", 0, WON.indexOf(u));
    vibrate([40, 40, 90]);
    go.focus({ preventScroll: true });
  };
  document.body.append(el);
  document.addEventListener("keydown", onKey, true);
  window.addEventListener("hashchange", close); // retour du navigateur
  el.focus({ preventScroll: true });
  if (still) return done();
  SLOTS.forEach((_, i) => timers.push(window.setTimeout(() => { sound.sfx("plug"); vibrate(12); }, START + i * GAP + LAND)));
  timers.push(window.setTimeout(done, START + SLOTS.length * GAP + LAND));
}
