// #550 Examen refusé : une étape de pipeline par grille à terminer (accueil, fin de grille, échec, profil).
import { sound } from "./audio";
import { h } from "./dom";
import { reducedMotion, vibrate } from "./fx";
import { octicon } from "./octicons";

interface Opts { need: number; from: number; to: number; still: boolean; go: () => HTMLElement }
const left = (n: number) => `Encore ${n} grille${n > 1 ? "s" : ""}`;
const wait = (ms: number) => new Promise<void>((r) => window.setTimeout(r, ms));
const POP = "cubic-bezier(.2, 1.9, .4, 1)", IN = "cubic-bezier(.6, 0, 1, .7)", OUT = "cubic-bezier(.1, .8, .2, 1)";

/** Éclats de pixels carrés au centre d'un élément. */
function burst(box: HTMLElement, at: Element, n: number, power: number, colors = ["var(--c)", "#fff", "#f0b429"]) {
  const b = box.getBoundingClientRect(), r = at.getBoundingClientRect();
  for (let k = 0; k < n; k++) {
    const a = (k / n) * Math.PI * 2 + 0.4, d = power * (0.6 + ((k * 37) % 10) / 14), s = 4 + (k % 3) * 2;
    const p = h("span", { class: "wx-px", style: `left: ${r.left - b.left + r.width / 2}px; top: ${r.top - b.top + r.height / 2}px; width: ${s}px; height: ${s}px; background: ${colors[k % colors.length]}` });
    box.append(p);
    p.animate([{ transform: "translate(-50%, -50%)" }, { transform: `translate(${Math.cos(a) * d}px, ${Math.sin(a) * d - 14}px) rotate(${k * 50}deg)`, opacity: 1, offset: 0.6 }, { transform: `translate(${Math.cos(a) * d * 1.15}px, ${Math.sin(a) * d + 16}px) rotate(${k * 80}deg)`, opacity: 0 }], { duration: 520 + (k % 4) * 60, easing: OUT }).onfinish = () => p.remove();
  }
}
/** Onde de choc. */
function ring(box: HTMLElement, at: Element) {
  const b = box.getBoundingClientRect(), r = at.getBoundingClientRect();
  const e = h("span", { class: "wx-ring", style: `left: ${r.left - b.left}px; top: ${r.top - b.top}px; width: ${r.width}px; height: ${r.height}px` });
  box.append(e);
  e.animate([{ transform: "scale(1)", opacity: 1 }, { transform: "scale(2.6)", opacity: 0 }], { duration: 420, easing: OUT }).onfinish = () => e.remove();
}
const shake = (box: HTMLElement, y: number) => void box.closest<HTMLElement>(".exam-card, .exam-row")?.animate([{ transform: "none" }, { transform: `translateY(${y}px)`, offset: 0.25 }, { transform: `translateY(${-y / 2}px)`, offset: 0.6 }, { transform: "none" }], { duration: 240 });
const bump = (t: HTMLElement, text: string) => {
  t.textContent = text;
  t.animate([{ transform: "scale(1.22)", color: "#fff" }, { transform: "none" }], { duration: 320, easing: POP });
};
/** La carte s'éclaire à la couleur du grade, puis le bouton arrive d'un coup. */
function open(box: HTMLElement, go: () => HTMLElement) {
  const card = box.closest<HTMLElement>(".exam-card"), b = go();
  (card ?? box).replaceWith(b);
  b.animate([{ boxShadow: "0 0 0 0 var(--c)", filter: "brightness(2)" }, { boxShadow: "0 0 0 10px transparent", filter: "none" }], { duration: 600, easing: OUT });
  b.animate([{ transform: "scale(.5, .2)", opacity: 0 }, { transform: "scale(1.05, 1.12)", opacity: 1, offset: 0.55 }, { transform: "none" }], { duration: 420, easing: OUT });
  sound.sfx("go");
  vibrate([20, 40, 60]);
}

/** La ligne d'étapes : ✓ faites, halo jaune en attente (toutes tournent à l'arrivée, puis seulement la prochaine), cadenas au bout. */
function track(need: number, done: number) {
  const nodes = Array.from({ length: need }, (_, k) => h("span", { class: "wx-n", style: `--k: ${k}`, html: k < done ? octicon("check") : k === need - 1 ? octicon("lock") : "" }));
  const wires = nodes.slice(1).map((_, k) => h("span", { class: `wx-w${k + 1 < done ? " on" : ""}` }, h("i", {})));
  const mark = (d: number) =>
    nodes.forEach((n, k) => {
      n.classList.toggle("on", k < d);
      n.classList.toggle("next", k === d);
    });
  mark(done);
  return { nodes, wires, mark, line: h("span", { class: "wx-pl" }, ...nodes.flatMap((n, k) => (k ? [wires[k - 1], n] : [n]))) };
}
type Track = ReturnType<typeof track>;

/** L'étincelle file, l'étape tourne, puis le ✓ claque. */
async function step(box: HTMLElement, t: Track, k: number, rank: number, said: () => void) {
  if (k) {
    t.wires[k - 1].classList.add("go");
    sound.sfx("pipe");
    await wait(170);
  }
  t.nodes[k].classList.add("run");
  await wait(230);
  if (!box.isConnected) return;
  t.nodes[k].classList.remove("run");
  t.nodes[k].innerHTML = octicon("check");
  t.mark(k + 1);
  t.nodes[k].animate([{ transform: "scale(2.3) rotate(-25deg)" }, { transform: "scale(.8)", offset: 0.45 }, { transform: "none" }], { duration: 340, easing: "ease-out" });
  ring(box, t.nodes[k]);
  burst(box, t.nodes[k], 9, 34);
  shake(box, 4);
  vibrate(15);
  sound.sfx("ok", 0, rank);
  said();
  await wait(240);
}

/** Version seule (fin de grille, échec, profil) ; `fresh` : la dernière grille vient d'être gagnée et s'anime. */
export function waitTrack(need: number, done: number, fresh = false): HTMLElement {
  const anim = fresh && !reducedMotion() && done > 0;
  const t = track(need, anim ? done - 1 : done), box = h("span", { class: "wx wx-small", role: "img", "aria-label": `${done} grille${done > 1 ? "s" : ""} sur ${need}` }, t.line);
  if (anim) void wait(1100).then(() => (box.isConnected ? step(box, t, done - 1, 1, () => {}) : undefined));
  return box;
}

/** Carte de l'accueil : joue les grilles gagnées depuis la dernière visite ; à la dernière, le bouton explose à la place. */
export function waitCard(o: Opts): HTMLElement {
  const { need, from, to, still } = o, shown = still ? to : from;
  const text = h("p", { class: "exam-left" }, left(need - shown)), t = track(need, shown);
  const box = h("div", { class: "exam-hold wx" }, text, t.line);
  if (!still && to > from) void play();
  return box;

  async function play() {
    await wait(600);
    for (let k = from; k < to; k++) {
      if (!box.isConnected) return;
      await step(box, t, k, k - from + 1, () => bump(text, need - k - 1 ? left(need - k - 1) : "Tous les checks sont verts"));
    }
    if (to < need) return;
    await wait(250);
    t.nodes.forEach((n, k) => n.animate([{ transform: "none" }, { transform: "translateY(-13px) scale(1.15)", filter: "brightness(1.6)" }, { transform: "none" }], { duration: 300, delay: k * 45 }));
    sound.sfx("checks");
    await wait(640);
    if (!box.isConnected) return;
    const c = t.line.getBoundingClientRect(), mid = c.left + c.width / 2;
    t.wires.forEach((w) => (w.style.opacity = "0"));
    t.nodes.forEach((n) => {
      const r = n.getBoundingClientRect();
      n.animate([{ transform: "none" }, { transform: `translateX(${mid - r.left - r.width / 2}px) scale(1.25)` }], { duration: 230, easing: IN, fill: "forwards" });
    });
    await wait(235);
    if (!box.isConnected) return;
    burst(box.closest<HTMLElement>(".home")!, t.line, 22, 120);
    open(box, o.go);
  }
}
