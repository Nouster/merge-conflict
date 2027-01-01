// #810 La barre des onglets : la ligne de carrière, l'avatar posé au grade tenu, et le son. Les notions gagnées volent vers la
// tête de la ligne ; quand l'examen s'ouvre, son boss sort de la ligne, se montre en grand, puis devient un bouton.
import "./careerbar.css";
import { avatarButton, capsule, homeMenu } from "./appbar";
import { sound } from "./audio";
import { LAST } from "./careercore";
import { lineState, lineText, wakeDue, type LineState } from "./careerbarcore";
import { h } from "./dom";
import { IS_DEVELOP } from "./env";
import { examPause, examTake, examWait } from "./examcard";
import { reducedMotion, vibrate } from "./fx";
import { GRADES, gradeState } from "./grades";
import { introClosed } from "./intro";
import { loadOnboarding, markMet } from "./onboarding";
import { saveSlot } from "./saveui";
import { currentRefusals } from "./storage";
import { testGrade } from "./testmode";
import { openGrades } from "./gradespanel";
import { hexagon } from "./xpscreen";

/** Les notions montrées sur la ligne à la dernière page à onglets. */
const SHOWN_KEY = IS_DEVELOP ? "merge-conflict:develop:bar-notions:v1" : "merge-conflict:bar-notions:v1";
/** La ligne avance : la carte de HEAD remplit sa barre en même temps. */
export const GAIN_EVENT = "career:gain";
/** Le boss est rentré dans la ligne (ou le réveil a été coupé) : la carte du boss peut se poser. */
export const SETTLED_EVENT = "career:settled";

const START_MS = 500, AFTER_GRID_MS = 900, DOTS = 8;
const WAKE = { shake: 420, out: 420, stay: 1350, back: 380, still: 2400 };
const BITS = ["{ }", ";", "</>", "&&", "✓", "++", "=>", "#"];
const fr = (n: number) => n.toLocaleString("fr-FR");

const wakeId = (i: number) => `exam:wake:${testGrade() === null ? "" : "test-"}${i}`;

function state(): LineState & { done: number; total: number } {
  const s = gradeState();
  const p = s.progress[s.index + 1] ?? null;
  const line = lineState({ index: s.index, last: LAST, next: p, exam: s.exam, wait: s.exam ? examWait(s.exam) : 0 });
  return { ...line, done: p?.done ?? 0, total: p?.total ?? 0 };
}

function due(i: number, ready: boolean) {
  return wakeDue({ ready, woken: loadOnboarding().met.includes(wakeId(i)), attempted: Boolean(currentRefusals()[i] || examPause(i)) });
}

/** Le réveil de l'examen `i` reste à jouer : la carte du boss attend. */
export const wakePending = (i: number) => due(i, !examWait(i)) === "play";

function shownNotions(): number | null {
  try {
    const v = localStorage.getItem(SHOWN_KEY);
    return v === null ? null : Number(v);
  } catch {
    return null;
  }
}

/** Des notions gagnées vont faire avancer la ligne à la prochaine barre affichée. */
export function gainPending(): boolean {
  const s = state(), was = shownNotions();
  return was !== null && s.next !== null && Math.min(was, s.total) < s.done;
}

const stops = new Set<() => void>();
/** Changement d'écran : tout s'arrête et rien ne reste par-dessus. */
export function endCareer() {
  [...stops].forEach((stop) => stop());
}

/** La barre des 4 onglets (Branches, Daily, Notions, Setup). */
export function careerBar(mute: HTMLElement): HTMLElement {
  const s = state();
  const unlocked = gradeState().unlocked;
  const was = shownNotions();
  const gain = gainPending() ? unlocked - was! : 0;
  try {
    localStorage.setItem(SHOWN_KEY, String(unlocked));
  } catch {
    /* navigation privée */
  }

  const i = s.next ?? 0;
  const wake = due(i, s.boss === "ready");
  if (wake === "skip") markMet(wakeId(i));

  const avatar = avatarButton(homeMenu, false);
  const strip = line(s, avatar, wake === "play");
  const bar = h("header", { class: `appnav cb-bar${s.boss === "ready" && wake !== "play" ? " cb-ready" : ""}` }, strip, saveSlot(), capsule(mute));
  fitTabs(strip);

  if (gain || wake === "play") {
    const paint = (k: number) => strip.style.setProperty("--k", String(k));
    const from = gain ? Math.min(1, was! / s.total) : s.part;
    paint(from);
    const timers: number[] = [];
    const at = (ms: number, f: () => void) => timers.push(window.setTimeout(() => bar.isConnected && f(), ms));
    const stop = () => {
      timers.forEach(clearTimeout);
      document.querySelectorAll(".cb-fly").forEach((e) => e.remove());
      stops.delete(stop);
    };
    stops.add(stop);
    const next = () => {
      if (wake !== "play") return;
      // Une fenêtre passe devant (promotion, git help…) : le réveil attend qu'elle soit fermée
      if (document.querySelector("dialog[open], .gh-overlay, .fiche-overlay, .hf-overlay, [aria-modal='true']")) return void at(300, next);
      markMet(wakeId(i));
      wakeUp(bar, strip, i, at);
    };
    void introClosed().then(() =>
      at(gain ? AFTER_GRID_MS : START_MS, () => {
        if (!gain) return next();
        fly(strip, gain, from, s.part, paint, at, next);
      }),
    );
  }
  return bar;
}

/** La ligne elle-même. `hold` : l'examen vient de s'ouvrir, son hexagone n'est pas encore un bouton. */
function line(s: LineState & { done: number; total: number }, button: HTMLElement, hold: boolean): HTMLElement {
  // La pastille des défis reçus se pose sur l'avatar (un bouton ne peut pas en contenir un autre)
  const avatar = h("span", { class: "cb-me" }, button);
  const nextColor = GRADES[s.next ?? LAST].color;
  const diamond = (k: number) => {
    const kind = k <= s.index ? "done" : k === s.next ? "next" : "fut";
    return h("i", { class: `cb-d ${kind}`, style: `--c: ${GRADES[k].color}`, "aria-hidden": "true" });
  };
  const segment = (kind: string, color: string, to: string, ...body: HTMLElement[]) => h("span", { class: `cb-s ${kind}`, style: `--c: ${color}; --n: ${to}`, "aria-hidden": "true" }, ...body);
  const head = () => segment("cur", s.index < 0 ? "#6e7681" : GRADES[s.index].color, nextColor, h("em", {}), h("b", {}));
  const nodes: HTMLElement[] = s.index < 0 ? [avatar, head()] : [];
  GRADES.forEach((g, k) => {
    nodes.push(k === s.index ? avatar : diamond(k));
    const to = GRADES[k + 1];
    if (!to) return;
    if (k !== s.index) return void nodes.push(segment(k < s.index ? "done" : "fut", g.color, to.color));
    nodes.push(head());
    if (s.boss) nodes.push(bossNode(s.next!, hold && s.boss === "ready" ? "far" : s.boss));
  });
  // hors-modele: la ligne de carrière, qui déplie les grades ; posée sous l'avatar et le bouton « Examen »
  const open = h(
    "button",
    { class: "cb-open", type: "button", "aria-haspopup": "dialog", "aria-expanded": "false" },
    h("span", { class: "sr-only cb-text" }, lineText(GRADES.map((g) => g.name), s.index, s.next === null ? null : { done: s.done, total: s.total }).replace(/\d+/g, (n) => fr(Number(n)))),
    h("span", { class: "sr-only" }, ", voir les grades"),
  );
  const el = h("div", { class: "cb-line", style: `--n: ${nextColor}; --k: ${s.part}` }, open, ...nodes);
  // Un appui sur la ligne (hors avatar et examen) déplie les grades
  el.addEventListener("click", (e) => {
    const button = (e.target as Element).closest("button");
    if (!button || button === open) openGrades(el);
  });
  return el;
}

function bossNode(i: number, state: "far" | "ready" | "wait"): HTMLElement {
  if (state !== "ready") return h("span", { class: `cb-boss ${state}` }, hexagon(i, state === "wait" ? "fut" : "next", 26));
  const { label, onclick } = examTake(i);
  // hors-modele: examen prêt dans la barre, le boss devient un bouton (docs/boutons.md)
  return h("button", { class: "cb-boss cb-exam", type: "button", "aria-label": label, onclick }, hexagon(i, "next", 32), h("span", { "aria-hidden": "true" }, "Examen"));
}

/** Sur ordinateur, les onglets sont posés sur la gauche de la barre : la ligne commence après eux. */
function fitTabs(strip: HTMLElement) {
  const wide = matchMedia("(min-width: 900px)");
  const fit = () => {
    const tabs = document.querySelector(".tabbar")?.getBoundingClientRect();
    strip.style.marginLeft = wide.matches && tabs ? `${Math.round(tabs.right)}px` : "";
  };
  requestAnimationFrame(() => {
    fit();
    const tabs = document.querySelector(".tabbar");
    if (!tabs) return;
    const watch = new ResizeObserver(() => (strip.isConnected ? fit() : watch.disconnect()));
    watch.observe(tabs);
  });
}

type At = (ms: number, f: () => void) => void;

/** « +N » et 8 points volent vers la tête de la ligne, qui avance avec eux. */
function fly(strip: HTMLElement, n: number, from: number, to: number, paint: (k: number) => void, at: At, done: () => void) {
  document.dispatchEvent(new Event(GAIN_EVENT));
  const aim = strip.querySelector<HTMLElement>(".cb-s.cur b");
  if (reducedMotion() || !aim) {
    paint(to);
    return done();
  }
  const z = aim.getBoundingClientRect(), tx = z.left + z.width / 2, ty = z.top + z.height / 2, sx = innerWidth / 2, sy = innerHeight * 0.55;
  const color = strip.style.getPropertyValue("--n");
  const plus = h("span", { class: "cb-fly cb-plus", "aria-hidden": "true", style: `left:${sx}px;top:${sy}px;color:${color}` }, `+${n}`);
  document.body.append(plus);
  plus.animate(
    [
      { transform: "translate(-50%,-50%) scale(.5)", opacity: 0 },
      { transform: "translate(-50%,-50%) scale(1.25)", opacity: 1, offset: 0.35 },
      { transform: "translate(-50%,-50%) scale(1)", opacity: 1, offset: 0.7 },
      { transform: "translate(-50%,-90%) scale(.8)", opacity: 0 },
    ],
    { duration: 800, fill: "both" },
  ).onfinish = () => plus.remove();
  for (let d = 0; d < DOTS; d++) {
    const dot = h("span", { class: "cb-fly cb-dot", "aria-hidden": "true", style: `left:${sx}px;top:${sy}px;background:${color}` });
    document.body.append(dot);
    const a = d * 2.4, bx = Math.cos(a) * 60, by = Math.sin(a) * 40;
    dot.animate(
      [
        { transform: "translate(-50%,-50%) scale(0)" },
        { transform: `translate(calc(-50% + ${bx}px),calc(-50% + ${by}px)) scale(1)`, offset: 0.35, easing: "ease-in" },
        { transform: `translate(calc(-50% + ${tx - sx}px),calc(-50% + ${ty - sy}px)) scale(.6)` },
      ],
      { duration: 620, delay: 250 + d * 70, fill: "both" },
    ).onfinish = () => {
      if (!dot.isConnected) return;
      dot.remove();
      paint(from + ((to - from) * (d + 1)) / DOTS);
      sound.sfx("point", 0, Math.min(4, d));
      if (d === DOTS - 1) at(100, done);
    };
  }
}

/** L'examen s'ouvre : le boss tremble, sort de la ligne, se montre en grand, puis reprend sa place. Un appui abrège, rien n'est bloqué. */
function wakeUp(bar: HTMLElement, strip: HTMLElement, i: number, at: At) {
  const small = strip.querySelector<HTMLElement>(".cb-boss");
  if (!small) return;
  const color = GRADES[i].color, still = reducedMotion();
  const title = () => h("div", { class: "cb-wt" }, h("small", {}, "Examen prêt"), h("b", {}, GRADES[i].name));
  const layer = h("div", { class: `cb-wake${still ? " still" : ""}`, role: "status", style: `--c: ${color}` });
  let over = false;
  const finish = () => {
    if (over) return;
    over = true;
    layer.remove();
    stops.delete(finish);
    removeEventListener("pointerdown", finish, true);
    removeEventListener("hashchange", finish);
    if (!small.isConnected) return;
    const button = bossNode(i, "ready");
    // Le temps que l'appui en cours atteigne ce qu'il visait, avant de changer la barre
    window.setTimeout(() => {
      if (!small.isConnected) return;
      small.replaceWith(button);
      bar.classList.add("cb-ready");
      if (!still) button.animate([{ scale: "1.5" }, { scale: ".88" }, { scale: "1" }], { duration: 320, easing: "ease-out" });
      document.dispatchEvent(new Event(SETTLED_EVENT));
    });
  };
  stops.add(finish);
  addEventListener("hashchange", finish);
  addEventListener("pointerdown", finish, true);
  const later = (ms: number, f: () => void) => at(ms, () => !over && f());
  document.body.append(layer);
  if (still) {
    layer.append(hexagon(i, "next", 120), title());
    sound.sfx("promo");
    vibrate(40);
    return later(WAKE.still, finish);
  }
  sound.sfx("beat");
  small.animate(
    Array.from({ length: 9 }, (_, n) => ({ transform: `translate(${n && n < 8 ? (n % 2 ? -1 : 1) * n * 0.6 : 0}px, 0) scale(${1 + n * 0.04})` })),
    { duration: WAKE.shake },
  );
  later(WAKE.shake, () => {
    const r = small.querySelector(".xp-boss")!.getBoundingClientRect(), S = 132, cx = innerWidth / 2, cy = Math.round(innerHeight * 0.4);
    const home = `translate(${r.left + r.width / 2 - cx}px, ${r.top + r.height / 2 - cy}px) scale(${r.width / S})`;
    small.style.visibility = "hidden";
    sound.sfx("promo");
    vibrate([30, 60, 60]);
    // L'onde part du boss et rallume les 13 grades
    strip.querySelectorAll<HTMLElement>(".cb-d, .ab-av").forEach((n) => {
      const d = Math.abs(n.getBoundingClientRect().left - r.left);
      n.animate([{ scale: "1" }, { scale: n.matches(".cb-d") ? "1.7" : "1.2" }, { scale: "1" }], { duration: 380, delay: d * 0.9 });
    });
    const boss = h("div", { class: "cb-big", style: `left:${cx}px;top:${cy}px` }, hexagon(i, "next", S));
    const t = title();
    t.style.top = `${cy + S / 2 + 22}px`;
    layer.append(h("div", { class: "cb-veil" }), boss, t);
    boss.animate([{ transform: home }, { transform: "scale(1.14)", offset: 0.8 }, { transform: "none" }], { duration: WAKE.out, easing: "cubic-bezier(.3,.7,.3,1)", fill: "backwards" });
    t.animate([{ opacity: 0, transform: "translateY(14px)" }, { opacity: 1, transform: "none" }], { duration: 240, delay: WAKE.out - 60, fill: "both", easing: "ease-out" });
    later(WAKE.out * 0.8, () => {
      for (const w of [0, 130]) layer.append(h("i", { class: "cb-ring", style: `left:${cx}px;top:${cy}px;animation-delay:${w}ms` }));
      for (let n = 0; n < 22; n++) {
        const a = n * 2.399, d = 110 + ((n * 53) % 110), x = Math.cos(a) * d, y = Math.sin(a) * d;
        const bit = h("span", { class: "cb-bit", style: `left:${cx}px;top:${cy}px;color:${[color, "#f0b429", "#e6edf3"][n % 3]};font-size:${13 + (n % 3) * 4}px` }, BITS[n % BITS.length]);
        layer.append(bit);
        bit.animate(
          [
            { transform: "translate(-50%,-50%) scale(.4)", opacity: 1 },
            { transform: `translate(calc(-50% + ${x}px), calc(-50% + ${y}px)) scale(1)`, opacity: 1, offset: 0.6 },
            { transform: `translate(calc(-50% + ${x * 1.1}px), calc(-50% + ${y * 1.1 + 24}px)) scale(.8)`, opacity: 0 },
          ],
          { duration: 900, easing: "cubic-bezier(.1,.8,.3,1)", fill: "both" },
        );
      }
    });
    later(WAKE.out + 520, () => {
      sound.sfx("beat");
      boss.animate([{ transform: "none" }, { transform: "scale(1.1)" }, { transform: "none" }], 300);
    });
    later(WAKE.out + WAKE.stay, () => {
      layer.classList.add("out");
      t.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 160, fill: "forwards" });
      boss.animate([{ transform: "none" }, { transform: home }], { duration: WAKE.back, easing: "cubic-bezier(.6,0,.8,.4)", fill: "forwards" });
    });
    later(WAKE.out + WAKE.stay + WAKE.back, finish);
  });
}
