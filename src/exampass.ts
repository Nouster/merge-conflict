// Examen réussi : la ligne de carrière charge le boss, il explose, l'avatar passe au nouveau grade.
// Les paliers et les temps sont dans exampasscore.ts.
import "./exampass.css";
import { sound, type SoundEvent } from "./audio";
import { LAST } from "./careercore";
import { cmdButton } from "./cmdbutton";
import { h } from "./dom";
import { afterExam } from "./examafter";
import { switchButton } from "./examnext";
import { ARM, CHARGE, DASH, DASH_AT, NEXT_AT, examTier, skipTo } from "./exampasscore";
import { reducedMotion, vibrate } from "./fx";
import { GRADES } from "./grades";
import { homeTile } from "./hometile";
import { lookAvatar } from "./look";
import { wonAt } from "./setupkit";
import { showWonWorld } from "./wonscreen";
import { bossSize, hexagon } from "./xpscreen";

const X = 36;
/** Les symboles de code des fêtes du profil et de la carrière. */
const BITS = ["{ }", ";", "</>", "&&", "✓", "++", "=>", "#"];
const GLYPHS = "<>/{}[];=#_01";
const inn = (k: number) => k * k * k;
const both = (k: number) => (k < 0.5 ? 4 * k ** 3 : 1 - (-2 * k + 2) ** 3 / 2);
const mix = (a: number, b: number, k: number) => a + (b - a) * k;

export function showExamPass(i: number) {
  document.querySelector(".ex")?.remove();
  const to = GRADES[i], from = GRADES[i - 1], still = reducedMotion();
  const T = examTier(i), last = i === LAST, world = wonAt(i);
  let over = false, run = 0, phase = 0, shown = false; // phase : 0 charge, 1 explosé, 2 grade tenu
  const timers: number[] = [];
  const at = (ms: number, f: () => void) => { const mine = run; timers.push(window.setTimeout(() => !over && mine === run && el.isConnected && f(), ms)); };
  const sfx = (ms: number, ev: SoundEvent, arg = 0) => at(ms, () => sound.sfx(ev, 0, arg));
  /** Anime de 0 à 1 ; un appui coupe tout et pose l'état final. */
  const tween = (start: number, ms: number, ease: (k: number) => number, f: (k: number) => void) =>
    at(start, () => {
      const t0 = performance.now(), mine = run;
      const step = (now: number) => {
        if (over || mine !== run || !el.isConnected) return;
        const k = Math.min(1, Math.max(0, (now - t0) / ms));
        f(ease(k));
        if (k < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    });

  // ── la ligne de carrière : mêmes losanges, hexagones et avatar que l'écran d'après-grille
  const y = [40];
  for (let r = 1; r <= LAST; r++) y.push(y[r - 1] + bossSize(r) + (r === i ? 136 : 72)); // de la place devant le boss battu : la ligne y prend son élan
  const bossY = (r: number) => (r === i ? y[r] - 36 - bossSize(r) / 2 : (y[r - 1] + y[r]) / 2);
  const total = y[LAST] + 40;
  const put = (e: HTMLElement, top: number) => ((e.style.top = `${top}px`), e);
  const lit = put(h("span", { class: "xp-lit ex-lit" }), y[0]);
  lit.style.background = `linear-gradient(180deg, ${GRADES.slice(0, i + 1).map((g, r) => `${g.color} ${y[r] - y[0]}px`).join(", ")})`;
  const track = h("div", { class: "xp-track ex-track", style: `height: ${total}px` }, put(h("span", { class: "xp-rail", style: `height: ${y[LAST] - y[0]}px` }), y[0]), lit);
  const marks = GRADES.map((g, r) => put(h("span", { class: `xp-d${r < i ? " lit" : ""}`, style: `--c: ${g.color}` }), y[r]));
  const names = GRADES.map((g, r) => put(h("span", { class: `xp-name${r < i ? " done" : ""}`, style: `--c: ${g.color}` }, g.name), y[r]));
  const bosses = GRADES.map((_, r) => (r ? put(hexagon(r, r < i ? "done" : r === i ? "next" : "fut", bossSize(r)), bossY(r) - bossSize(r) / 2) : null));
  const me = put(h("span", { class: "xp-me ex-me", style: `--c: ${from.color}` }, lookAvatar(48, undefined, 42)), y[i - 1]);
  const okay = put(h("i", { class: "ex-ok" }, "✓"), bossY(i) + bossSize(i) / 2 - 12);
  track.append(...marks, ...names, ...bosses.filter((b): b is HTMLElement => !!b), okay, me);
  const boss = bosses[i]!;
  boss.classList.add("gold"); // en or depuis que l'examen est débloqué

  const cam = h("div", { class: "xp-stage ex-stage" }, track);
  const wash = h("div", { class: "ex-wash" });
  const big = h("div", { class: "ex-big", style: `--n: ${[...to.name].length}` }, to.name);
  const label = h("div", { class: "ex-label" }, h("i", {}, "✓"), "Examen réussi");
  const layer = h("div", { class: "ex-fx" });
  const act = h("div", { class: "ex-act" });
  // hors-modele: voile transparent, un appui n'importe où passe la séquence
  const skip = h("button", { class: "xp-skip", type: "button", "aria-label": "Passer" });
  const shake = h("div", { class: "ex-shake" }, wash, cam, layer, label, big);
  const el = h("div", { class: "ex", role: "dialog", "aria-modal": "true", "aria-label": `Examen réussi, tu passes ${to.name}`, tabindex: "-1", style: `--c: ${to.color}; --o: ${from.color}` }, shake, act, skip);
  document.body.append(el);
  /** L'écran part avec la page, jamais à l'appui : un appui pendant la protection d'un bouton ne fait rien. */
  const remove = () => {
    el.remove();
    document.removeEventListener("keydown", onKey, true);
    window.removeEventListener("hashchange", remove);
    window.removeEventListener("resize", onResize);
  };
  el.focus({ preventScroll: true });
  let W = 0, H = 0, left = 0;
  const measure = () => { W = el.clientWidth; H = el.clientHeight; left = cam.getBoundingClientRect().left; };
  measure();

  // ── caméra : le point (X, py) de la ligne se pose en (sx, sy) de l'écran
  type View = { py: number; s: number; sx: number; sy: number };
  let view: View;
  const look = (v: View) => {
    view = v;
    track.style.transform = `translate(${v.sx - left - X * v.s}px, ${v.sy - v.py * v.s}px) scale(${v.s})`;
  };
  const go = (start: number, ms: number, to: () => View, ease = both) => {
    let a: View, b: View;
    at(start, () => ((a = view), (b = to())));
    tween(start, ms, ease, (k) => look({ py: mix(a.py, b.py, k), s: mix(a.s, b.s, k), sx: mix(a.sx, b.sx, k), sy: mix(a.sy, b.sy, k) }));
  };
  const close = (py: number, s: number, sy = 0.4): View => ({ py, s, sx: W / 2, sy: H * sy });
  const whole = (): View => {
    const s = Math.min(1, (H - 190) / total); // au-dessus des boutons
    return { py: 0, s, sx: W / 2 - 90 * s, sy: 20 };
  };
  const END = (): View => ({ py: y[i], s: 1, sx: left + X, sy: Math.min(H * 0.42, 24 + y[i]) });
  const light = (py: number) => (lit.style.height = `${Math.max(0, py - y[0])}px`);
  const move = (py: number) => (me.style.top = `${py}px`);

  // ── effets
  const hitstop = (n = 1) => {
    shake.classList.remove("hit");
    void shake.offsetWidth;
    shake.style.setProperty("--k", String(n));
    shake.classList.add("hit");
  };
  const ring = (x: number, py: number, color: string, size = 1) => {
    const r = h("i", { class: "ex-ring", style: `left: ${x}px; top: ${py}px; --c: ${color}; --z: ${size}` });
    layer.append(r);
    window.setTimeout(() => r.remove(), 900);
  };
  const flash = (x: number, py: number) => {
    const f = h("i", { class: "ex-flash", style: `--x: ${x}px; --y: ${py}px` });
    layer.append(f);
    window.setTimeout(() => f.remove(), 500);
  };
  const burst = (x: number, py: number, n: number, colors: string[], reach: number) => {
    for (let k = 0; k < n; k++) {
      const a = k * 2.399, r = reach * (0.45 + ((k * 53) % 100) / 160);
      const b = h("i", { class: "ex-bit", style: `left: ${x}px; top: ${py}px; color: ${colors[k % colors.length]}; font-size: ${14 + (k % 4) * 5}px` }, BITS[k % BITS.length]);
      layer.append(b);
      b.animate(
        [{ transform: "translate(-50%,-50%) scale(.6)", opacity: 1 }, { transform: `translate(calc(-50% + ${Math.cos(a) * r}px), calc(-50% + ${Math.sin(a) * r}px)) rotate(${(k % 5) * 12 - 24}deg)`, opacity: 1, offset: 0.55, easing: "ease-in" }, { transform: `translate(calc(-50% + ${Math.cos(a) * r * 1.15}px), calc(-50% + ${Math.sin(a) * r + reach * 0.5}px)) rotate(${(k % 5) * 20 - 40}deg)`, opacity: 0 }],
        { duration: 1000 + (k % 5) * 90, easing: "cubic-bezier(.1,.8,.4,1)", fill: "forwards" },
      ).onfinish = () => b.remove();
    }
  };
  /** Le nom du grade se décode, comme à l'arrivée sur la ligne du profil. */
  const decode = () => {
    const full = [...to.name];
    for (let n = 1; n <= 16; n++) at(n * 32, () => (big.textContent = n > 15 ? to.name : full.map((c, k) => (c === " " || k < (n * full.length) / 14 ? c : GLYPHS[(k * 7 + n * 3) % GLYPHS.length])).join("")));
  };
  /** Le grade est tenu : losange, anneau de l'avatar et nom prennent sa couleur. */
  const land = () => {
    me.style.setProperty("--c", to.color);
    marks[i].classList.add("lit");
    el.classList.add("held");
  };
  const validate = () => {
    if (boss.classList.contains("done")) return;
    boss.classList.remove("next", "gold", "ex-gone", "ex-white");
    boss.classList.add("done");
    boss.style.transform = "";
    if (!over) boss.animate([{ transform: "scale(0)" }, { transform: "scale(1.15)", offset: 0.7 }, { transform: "none" }], 250);
    okay.classList.add("on");
  };
  const showName = () => { big.classList.add("on"); label.classList.add("on"); el.classList.add("named"); decode(); };
  const rowName = () => {
    big.classList.add("off");
    label.classList.add("off");
    names[i].classList.add("cur");
    el.classList.add("rest");
  };

  const finish = () => {
    if (over) return;
    over = true;
    sound.stopExam(0); // #800
    timers.forEach(clearTimeout);
    if (phase < 2 && !still) sound.sfx("grade", 0, i);
    el.classList.add("end");
    layer.replaceChildren();
    light(y[i]); move(y[i]); land(); validate(); rowName(); look(END());
    marks.forEach((m, r) => r < i && m.classList.add("lit"));
    buttons();
  };
  const leave = (then: () => void) => { remove(); then(); };
  const buttons = () => {
    if (shown) return;
    shown = true;
    el.classList.add("acts");
    const next = world ? null : afterExam();
    const home = () => leave(() => (location.hash = "#/"));
    const main = world
      ? cmdButton({ cmd: "ouvrir", target: "l'univers", label: `Ouvrir l'univers ${world.name}`, run: () => leave(() => showWonWorld(i, () => (location.hash = "#/"))) })
      : next
        ? switchButton(next, true)
        : cmdButton({ cmd: "continuer", label: "Continuer", run: home });
    act.append(main, ...(next ? [homeTile({ onPress: home })] : []));
    main.focus({ preventScroll: true });
    // les deux boutons naissent sous le doigt
    act.classList.add("arm");
    window.setTimeout(() => act.classList.remove("arm"), ARM);
  };
  /** Un appui : rien tout au début, puis saute à l'explosion, puis à la fin. */
  const tap = () => {
    const to = skipTo(performance.now() - began, phase);
    if (to === "boom") { run++; explode(); } else if (to === "end") finish();
  };
  skip.addEventListener("click", tap);
  const onKey = (e: KeyboardEvent) => {
    const buttons = [...act.querySelectorAll<HTMLElement>("button")];
    if (e.key === "Tab") {
      e.preventDefault();
      (buttons[(buttons.indexOf(document.activeElement as HTMLElement) + 1) % buttons.length] ?? el).focus();
    } else if (e.key === "Enter" || e.key === " " || e.key === "Escape") {
      if (e.repeat) return e.preventDefault();
      if (over) return; // les boutons répondent seuls
      e.preventDefault();
      tap();
    }
  };
  // le voile ne prend pas le focus : le clavier reste sur le dialogue
  skip.tabIndex = -1;
  document.addEventListener("keydown", onKey, true);
  window.addEventListener("hashchange", remove); // retour du navigateur
  const onResize = () => { measure(); finish(); look(END()); };
  window.addEventListener("resize", onResize);
  const began = performance.now();

  light(y[i - 1]);
  // #800 La musique de l'examen s'efface pendant la charge ; elle s'est tue à l'explosion
  sound.stopExam(CHARGE / 1000);
  if (still) return finish();

  // ═════════ La ligne charge, le boss explose, l'avatar passe
  const size = Math.min(2.2, 130 / bossSize(i)), mid = bossY(i), edge = mid - bossSize(i) / 2 + 3, HIT_Y = 0.48;
  const reach = Math.min(W, 620) * 0.55;
  const scaleBoss = (k: number, dx = 0, dy = 0) => (boss.style.transform = `translate(${dx}px, ${dy}px) scale(${1 + k * 0.1})`);
  look(close(mid - 30, size * 0.72, HIT_Y));
  scaleBoss(0);
  go(0, CHARGE, () => close(mid, size, HIT_Y), inn);
  sfx(60, "rise");
  tween(80, CHARGE - 80, inn, (k) => {
    light(mix(y[i - 1], edge, k));
    scaleBoss(k, Math.sin(k * 90) * k * 4, Math.cos(k * 70) * k * 2);
  });
  at(CHARGE, () => boss.classList.add("ex-white"));
  at(CHARGE + T.stop, explode);

  function explode() {
    phase = 1;
    sound.stopExam(0); // un appui a pu écourter la charge
    look(close(mid, size, HIT_Y));
    light(edge);
    const cy = H * HIT_Y;
    shatter(W / 2, cy, bossSize(i) * size * 1.1, boss.querySelector("svg")!);
    boss.classList.remove("ex-white");
    boss.classList.add("ex-gone");
    flash(W / 2, cy);
    ring(W / 2, cy, "#f0b429", 1.2 + T.k * 0.2);
    if (last) at(140, () => ring(W / 2, cy, "#fff", 1.9));
    burst(W / 2, cy, T.bits, last ? GRADES.map((g) => g.color) : ["#f0b429", "#fff", to.color, "#f0b429"], reach);
    hitstop(T.k);
    sound.sfx("boom", 0, T.boom);
    vibrate([60, 30, 60 + T.boom * 10]);
    // la voie est libre : l'avatar traverse
    tween(DASH_AT, DASH, both, (k) => { move(mix(y[i - 1], y[i], k)); light(mix(edge, y[i], k)); });
    go(DASH_AT, DASH, () => close(y[i], 1.9));
    at(DASH_AT + DASH, arrive);
  }

  function arrive() {
    phase = 2;
    const cy = H * 0.4;
    land();
    ring(W / 2, cy, to.color, 1.2);
    burst(W / 2, cy, Math.round(T.bits * 0.6), last ? GRADES.map((g) => g.color) : [to.color, "#fff", to.color], reach * 0.8);
    hitstop(0.5);
    showName();
    sound.sfx("grade", 0, i);
    vibrate([40, 40, 80]);
    at(300, validate);
    // le bouton n'attend pas la fin : la carrière se déroule derrière
    at(NEXT_AT, buttons);
    at(NEXT_AT + 100, rowName);
    // avant un univers, la fête continue là-bas : pas de vue d'ensemble
    if (world) { go(NEXT_AT, 600, END); return at(NEXT_AT + 620, finish); }
    go(NEXT_AT, 600, whole);
    for (let r = 0; r <= i; r++) at(NEXT_AT + 450 + r * 40, () => { marks[r].animate([{ transform: "rotate(45deg) scale(2.2)", filter: "brightness(2)" }, { transform: "rotate(45deg)" }], 380); sound.sfx("pt", 0, 67 + r); });
    const e = NEXT_AT + 450 + i * 40 + 300;
    go(e, 550, END);
    at(e + 570, finish);
  }

  function shatter(cx: number, cy: number, sz: number, icon: SVGElement) {
    const P = [[50, 0], [100, 25], [100, 75], [50, 100], [0, 75], [0, 25]];
    const mids = P.map((p, k) => { const q = P[(k + 1) % 6]; return [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2]; });
    const tri = P.flatMap((p, k) => [[p, mids[k]], [mids[k], P[(k + 1) % 6]]]);
    tri.forEach(([a, b], k) => {
      const d = h("i", { class: "ex-shard", style: `left: ${cx - sz / 2}px; top: ${cy - sz / 2}px; width: ${sz}px; height: ${sz}px; clip-path: polygon(50% 50%, ${a[0]}% ${a[1]}%, ${b[0]}% ${b[1]}%)` });
      const c = icon.cloneNode(true) as SVGElement;
      d.append(c);
      layer.append(d);
      const ang = Math.atan2((a[1] + b[1]) / 2 - 50, (a[0] + b[0]) / 2 - 50), r = Math.min(W, 620) * (0.45 + (k % 3) * 0.12);
      d.animate(
        [{ transform: "none", opacity: 1 }, { transform: `translate(${Math.cos(ang) * r}px, ${Math.sin(ang) * r}px) rotate(${(k % 2 ? 1 : -1) * 160}deg)`, opacity: 1, offset: 0.5, easing: "ease-in" }, { transform: `translate(${Math.cos(ang) * r * 1.3}px, ${Math.sin(ang) * r + H * 0.5}px) rotate(${(k % 2 ? 1 : -1) * 330}deg)`, opacity: 0 }],
        { duration: 1150, easing: "cubic-bezier(.05,.9,.4,1)", fill: "forwards" },
      ).onfinish = () => d.remove();
    });
  }
}
