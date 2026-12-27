// #684 Build parfait : les 5 ✓ s'envolent un par un et fusionnent en un ◆ « +1 », puis le titre apparaît à côté.
import { sound } from "./audio";
import { h } from "./dom";
import { reducedMotion } from "./fx";
import { PIPE_SIZE } from "./notionscore";

/** Le ◆ « +1 » : le même dans le titre et en vol au git push. */
export const PRIZE = `<span class="np-prize"><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M8 0l8 8-8 8-8-8z"/></svg><b>+1</b></span>`;

const START_MS = 180, STEP_MS = 130, FLIGHT_MS = 420;
/** Le « ding » d'un ✓ sonne 300 ms après son départ (comme au git push) : il tombe à l'impact. */
const DING_MS = 310;
const BALL = 24;

const wait = (ms: number) => new Promise<void>((r) => window.setTimeout(r, ms));
const middle = (e: Element) => {
  const b = e.getBoundingClientRect();
  return { x: b.left + b.width / 2, y: b.top + b.height / 2 };
};

export function winTitle(): HTMLElement {
  return h("div", { class: "np-win" }, h("span", { class: "np-gemslot", role: "img", "aria-label": "plus un debug", html: PRIZE }), h("p", {}, "Build parfait"));
}

/** Joue la fusion ; se termine quand le ◆ est entier, ou si le panneau a changé. */
export async function playFusion(win: HTMLElement, rounds: readonly HTMLElement[]): Promise<void> {
  if (reducedMotion()) return;
  const gem = win.querySelector<HTMLElement>(".np-prize")!;
  win.classList.add("busy");
  let hits = 0;
  const fly = async (round: HTMLElement, i: number) => {
    await wait(START_MS + i * STEP_MS);
    if (!win.isConnected) return;
    const a = middle(round), z = middle(gem);
    const at = (x: number, y: number, k: number) => `translate(${x - BALL / 2}px, ${y - BALL / 2}px) scale(${k})`;
    const ball = h("i", { class: "np-winball", "aria-hidden": "true" }, "✓");
    document.body.append(ball);
    round.animate([{ transform: "none" }, { transform: "scale(1.5)", filter: "brightness(1.6)" }, { transform: "none" }], { duration: 260 });
    sound.sfx("ok", FLIGHT_MS - DING_MS, i + 1);
    await ball.animate([{ transform: at(a.x, a.y, 1) }, { transform: at(a.x + 46, (a.y + z.y) / 2, 1.35), offset: 0.5, easing: "ease-in" }, { transform: at(z.x, z.y, 0.7) }], { duration: FLIGHT_MS, easing: "ease-out", fill: "both" }).finished;
    ball.remove();
    if (!win.isConnected) return;
    gem.style.setProperty("--k", String(++hits / PIPE_SIZE));
    gem.animate([{ transform: "scale(1.25)" }, { transform: "none" }], { duration: 160 });
  };
  await Promise.all(rounds.map(fly));
  if (!win.isConnected) return;
  win.classList.remove("busy");
  win.classList.add("done");
  sound.sfx("gem");
}
