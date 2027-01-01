// #661 Après une grille : toute la carrière s'allume, la caméra zoome sur le grade tenu, les mots appris
// s'accrochent à la ligne, puis le tout se replie en carte sur l'écran de fin. Un appui passe.
import { closeOnBack } from "./backclose";
import { chevron } from "./chevron";
import { sound } from "./audio";
import { button } from "./button";
import { LAST } from "./careercore";
import { h } from "./dom";
import { IS_DEVELOP } from "./env";
import { EXAMS } from "./examcore";
import { examEnd, examWait } from "./examcard";
import { reducedMotion, vibrate } from "./fx";
import { GRADES, gradeState } from "./grades";
import { lookAvatar } from "./look";
import { octicon } from "./octicons";
import { between, cardChips, commitLabels, goalText, wordDelay } from "./xpcore";

interface Xp {
  /** Grade tenu (-1 sous Stagiaire) et grade visé (absent au dernier grade). */
  index: number;
  next: number | null;
  words: string[];
  before: number;
  after: number;
  from: number;
  goal: number;
}

function xpData(words: string[]): Xp {
  const s = gradeState();
  const next = s.index >= LAST ? null : s.index + 1;
  const from = s.index < 0 ? 0 : s.progress[s.index].total;
  const goal = next === null ? s.unlocked : s.progress[next].total;
  return { index: s.index, next, words, before: Math.max(0, s.unlocked - words.length), after: s.unlocked, from, goal };
}

const colorOf = (i: number) => (i < 0 ? "#6e7681" : GRADES[i].color);
const BITS = ["{ }", ";", "</>", "&&", "✓", "++", "=>", "#"];
const countText = (x: Xp, value: number) => (x.next === null ? `${value.toLocaleString("fr-FR")} notions` : goalText(value, x.goal, x.next));
export const bossSize = (i: number) => (i <= 4 ? 34 : i <= 8 ? 42 : i <= 11 ? 52 : 70);

/** L'hexagone d'un examen (les mêmes icônes que la ligne du profil). */
export function hexagon(i: number, state: "done" | "next" | "fut", size: number): HTMLElement {
  return h(
    "span",
    { class: `xp-boss ${state}${i === LAST ? " final" : ""}`, style: `--s: ${size}px; --c: ${colorOf(i)}`, "aria-hidden": "true" },
    h("span", { class: "xp-hex" }, h("span", { class: "xp-hex-in", html: octicon(EXAMS[i]!.icon) })),
  );
}

/** La carrière entière, posée en absolu pour que la caméra n'ait qu'à la déplacer. */
function career(x: Xp) {
  const off = x.index < 0 ? 1 : 0;
  const cur = Math.max(0, x.index);
  const count = GRADES.length + off;
  const n = x.words.length;
  const gradeAt = (row: number) => row - off;
  /** Entre le grade tenu et le suivant : le boss, et la ligne des mots appris. */
  const gap = (row: number) => {
    const size = bossSize(Math.max(1, gradeAt(row)));
    return row === cur + 1 ? 56 + (Math.min(n, 12) + 1) * 14 + size + 84 : size + 44;
  };
  const y = [28];
  for (let row = 1; row < count; row++) y.push(y[row - 1] + gap(row));
  const total = y[count - 1] + 40;
  const at = (el: HTMLElement, top: number) => {
    el.style.top = `${top}px`;
    return el;
  };
  const bossTop = (row: number) => (row === cur + 1 ? y[row] - bossSize(gradeAt(row)) / 2 - 34 : (y[row - 1] + y[row]) / 2);

  const track = h("div", { class: "xp-track", style: `height: ${total}px` });
  const span = (cls: string, top: number, height: number) => at(h("span", { class: cls, style: `height: ${height}px`, "aria-hidden": "true" }), top);
  const lit = span("xp-lit", y[0], 0);
  lit.style.background = `linear-gradient(180deg, ${Array.from({ length: cur + 1 }, (_, row) => `${colorOf(gradeAt(row))} ${y[row] - y[0]}px`).join(", ")}${cur ? "" : `, ${colorOf(x.index)}`})`;
  track.append(span("xp-rail", y[0], y[count - 1] - y[0]), lit);

  // La ligne des mots, vers le boss
  const y0 = y[cur] + 26;
  const length = x.next === null ? 0 : bossTop(cur + 1) - (x.next > 0 ? bossSize(x.next) / 2 : 0) - 2 - y0;
  const wordsRail = span("xp-words-rail", y0, Math.max(0, length));
  const wordsFill = span("xp-words-fill", y0, 56);
  const commits = h("div", { class: "xp-commits", style: `--c: ${colorOf(x.next ?? x.index)}` });
  if (length > 0) track.append(wordsRail);
  track.append(wordsFill, commits);
  wordsFill.style.background = colorOf(x.next ?? x.index);

  const marks: HTMLElement[] = [];
  const bosses: (HTMLElement | null)[] = [];
  let counter: HTMLElement | null = null;
  for (let row = 0; row < count; row++) {
    const i = gradeAt(row);
    const me = row === cur;
    const isNext = i === x.next;
    const mark = me
      ? at(h("span", { class: "xp-me", style: `--c: ${colorOf(i)}`, "aria-hidden": "true" }, lookAvatar(48, undefined, 42)), y[row])
      : at(h("span", { class: `xp-d${isNext ? " next" : ""}`, style: `--c: ${colorOf(i)}`, "aria-hidden": "true" }), y[row]);
    marks[row] = mark;
    const name = i < 0 ? "Sans grade" : GRADES[i].name;
    track.append(mark, at(h("span", { class: `xp-name${me ? " cur" : i < x.index ? " done" : ""}`, style: me ? `--c: ${colorOf(i)}` : "" }, name), y[row]));
    bosses[row] = null;
    if (i > 0) {
      const boss = hexagon(i, i <= x.index ? "done" : isNext ? "next" : "fut", bossSize(i));
      at(boss, bossTop(row) - bossSize(i) / 2);
      bosses[row] = boss;
      track.append(boss);
    }
    if (isNext) {
      counter = h("span", {}, countText(x, x.before));
      track.append(at(h("div", { class: "xp-next" }, i > 0 ? h("b", {}, EXAMS[i]!.name) : null, counter), (i > 0 ? bossTop(row) : y[row] - 32) - 20));
    }
  }

  /** `k` mots accrochés. */
  const words = (k: number) => {
    commits.replaceChildren(
      ...commitLabels(x.words, k).map((w, j) => {
        const more = k > 12 && j === 11;
        return at(h("span", { class: `xp-commit${more ? " more" : ""}${j === Math.min(k, 12) - 1 && k <= 12 ? " born" : ""}` }, w), y0 + 56 + (j + 1) * 14 + (more ? 4 : 0));
      }),
    );
    wordsFill.style.height = `${56 + Math.min(k, 12) * 14}px`;
    if (counter) counter.textContent = countText(x, x.before + k);
  };
  /** La ligne s'allume jusqu'au grade tenu. */
  const light = () => {
    lit.style.height = `${y[cur] - y[0]}px`;
    marks.forEach((m, row) => row < cur && m.classList.add("lit"));
  };
  const boss = x.next === null ? null : bosses[cur + 1];
  /** #690 Seuil atteint : la ligne continue jusqu'au logo et finit en or. */
  const reach = () => {
    if (!boss) return;
    wordsFill.classList.add("reach");
    wordsFill.style.height = `${length + 4}px`;
  };
  return { track, total, y, cur, words, light, reach, boss };
}

/** Durée de la ligne qui file jusqu'au logo (xp.css). */
const REACH_MS = 380;

const OFF_KEY = IS_DEVELOP ? "merge-conflict:develop:xp-screen:v1" : "merge-conflict:xp-screen:v1";

/** Les tests de bout en bout qui ne portent pas sur la séquence la coupent (playwright.config.ts) ; la carte reste. */
export function xpSequenceOff(): boolean {
  try {
    return localStorage.getItem(OFF_KEY) === "off";
  } catch {
    return false;
  }
}

/** La séquence plein écran. `done` est appelé une fois (fin ou appui), sauf si la page a changé. */
export function xpScreen(fresh: string[], done: () => void): { el: HTMLElement; play: () => void } {
  const x = xpData(fresh);
  const c = career(x);
  const gain = h("b", { class: "xp-gain", "aria-hidden": "true" });
  const stage = h("div", { class: "xp-stage" }, c.track);
  // hors-modele: voile transparent, un appui n'importe où passe la séquence
  const skip = h("button", { class: "xp-skip", type: "button", "aria-label": "Passer" });
  const said = h("p", { class: "sr-only", role: "status" });
  const el = h("main", { class: "xp-screen", tabindex: "-1", style: `--c: ${colorOf(x.next ?? x.index)}` }, h("div", { class: "xp-top" }, gain), stage, said, skip);
  const timers: number[] = [];
  let over = false;
  const finish = () => {
    if (over) return;
    over = true;
    timers.forEach(clearTimeout);
    if (el.isConnected) done();
  };
  skip.addEventListener("click", finish);
  el.addEventListener("keydown", (e) => {
    if (e.key === "Escape" || (e.target === el && (e.key === "Enter" || e.key === " "))) {
      e.preventDefault();
      finish();
    }
  });
  const later = (ms: number, f: () => void) => timers.push(window.setTimeout(() => el.isConnected && f(), ms));

  const play = () => {
    closeOnBack(el, finish);
    el.focus({ preventScroll: true }); // pas d'anneau sur le voile : ↵ et Échap passent quand même
    said.textContent = `Plus ${fresh.length} notion${fresh.length > 1 ? "s" : ""}, ${countText(x, x.after)}`;
    const view = stage.clientHeight;
    const small = Math.min(1, (view - 16) / c.total);
    c.track.style.transform = `translate(${Math.round((stage.clientWidth * (1 - small)) / 2)}px, 8px) scale(${small})`;
    later(80, c.light);
    for (let i = 0; i <= c.cur; i++) sound.sfx("pt", 120 + i * (800 / (c.cur + 1)), 67 + i);
    later(1250, () => {
      c.track.classList.add("move");
      c.track.style.transform = `translate(0px, ${-(c.y[c.cur] - (c.cur ? 70 : 40))}px)`;
      sound.sfx("rise");
    });
    for (let j = 1; j <= fresh.length; j++) {
      later(2200 + wordDelay(j), () => {
        c.words(j);
        gain.replaceChildren(`+${j} `, h("span", {}, j > 1 ? "notions" : "notion"));
        gain.classList.remove("tick");
        void gain.offsetWidth;
        gain.classList.add("tick");
        sound.sfx("pt", 0, 72 + Math.min(j, 14));
        vibrate(8);
      });
    }
    const end = 2200 + wordDelay(fresh.length) + 200;
    const reached = x.next !== null && x.before < x.goal && x.after >= x.goal;
    const touch = reached && c.boss ? REACH_MS : 0; // le temps que la ligne arrive au logo
    later(end, () => {
      if (x.next !== null && x.after >= x.goal) c.reach();
      if (!reached) {
        if (x.next !== null && x.after >= x.goal) c.boss?.classList.add("gold");
        sound.sfx("ok", 0, 3);
      }
    });
    if (reached)
      later(end + touch, () => {
        el.classList.add("hit");
        c.boss?.classList.add("struck");
        el.append(party(colorOf(x.next!)));
        sound.sfx("promo");
        vibrate([30, 40, 60]);
      });
    later(end + (reached ? touch + 1500 : 900), finish);
  };
  return { el, play };
}

function party(color: string): HTMLElement {
  const bits = Array.from({ length: 34 }, (_, i) => {
    const a = i * 2.399, r = 80 + ((i * 53) % 180);
    const c = [color, "#f0b429", "#3fb950", "#58a6ff", "#f778ba"][i % 5];
    return h("span", { style: `--dx: ${Math.round(Math.cos(a) * r)}px; --dy: ${Math.round(Math.sin(a) * r * 1.3 - 50)}px; color: ${c}; font-size: ${14 + (i % 4) * 5}px; animation-delay: ${(i % 6) * 0.04}s` }, BITS[i % BITS.length]);
  });
  return h("div", { class: "cl-party", "aria-hidden": "true", style: `--c: #f0b429` }, ...bits);
}

/** La carrière dépliée depuis la carte : à faire défiler, « Replier » la referme. */
function unfold(x: Xp, host: HTMLElement, opener: HTMLElement) {
  const c = career(x);
  c.words(x.words.length);
  c.light();
  if (x.next !== null && x.after >= x.goal) {
    c.reach();
    c.boss?.classList.add("gold");
  }
  const stage = h("div", { class: "xp-stage scroll", tabindex: "0", "aria-label": "Carrière" }, c.track);
  const close = button({ model: "quiet", text: "Replier", onPress: () => shut() }).el;
  close.prepend(chevron("bare", true));
  close.classList.add("xp-fold");
  const el = h("div", { class: "xp-screen open", role: "dialog", "aria-label": "Carrière", style: `--c: ${colorOf(x.next ?? x.index)}` }, stage, close);
  const shut = () => {
    el.remove();
    opener.focus({ preventScroll: true });
  };
  el.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      e.preventDefault();
      shut();
    }
  });
  sound.sfx("tab");
  host.append(el);
  closeOnBack(el, shut);
  stage.scrollTop = Math.max(0, c.y[c.cur] - 70);
  close.focus({ preventScroll: true });
}

/** La carte repliée de l'écran de fin ; `host` reçoit la carrière dépliée. */
export function xpCard(fresh: string[], host: HTMLElement, reveal = false): { el: HTMLElement; exam: boolean } {
  const x = xpData(fresh);
  const part = x.next === null ? 1 : between(x.after, x.from, x.goal);
  const pct = `${Math.round(part * 100)}%`;
  const exam = x.next !== null && x.next > 0 && gradeState().exam === x.next && !examWait(x.next);
  const name = x.index < 0 ? "Sans grade" : GRADES[x.index].name;
  // hors-modele: chevron qui déplie la carte
  const open = h("button", { class: "xp-open", type: "button", "aria-label": "Déplier la carrière" }, chevron());
  const el = h(
    "section",
    { class: "xp-card", "aria-label": `Carrière : ${name}, ${countText(x, x.after)}`, style: `--c: ${colorOf(x.next ?? x.index)}; --cur: ${colorOf(x.index)}` },
    h("div", { class: "xp-head" }, h("b", {}, name), h("span", {}, countText(x, x.after)), open),
    h(
      "div",
      { class: "xp-bar-row" },
      h("span", { class: "xp-av", "aria-hidden": "true" }, lookAvatar(34, undefined, 30)),
      h("span", { class: "xp-bar", "aria-hidden": "true" }, h("i", { style: `width: ${pct}` }), h("em", { style: `left: ${pct}` })),
      x.next !== null && x.next > 0 ? hexagon(x.next, "next", 40) : null,
    ),
    fresh.length ? h("ul", { class: "xp-chips", "aria-label": `${fresh.length} notions apprises` }, ...cardChips(fresh).map((w) => h("li", {}, w))) : null,
    exam && !reveal ? examEnd(x.next!) : null,
  );
  // #690 En or tant que l'examen attend ; l'annonce, elle, passe en or après le score
  if (exam && !reveal) {
    el.classList.add("ready");
    el.querySelector(".xp-head span")!.textContent = "Examen débloqué";
  }
  if (fresh.length && !reducedMotion()) el.classList.add("folding"); // la carte ne se replie que si la séquence a pu la précéder
  el.addEventListener("click", (e) => {
    const b = (e.target as Element).closest("button");
    if (!b || b === open) unfold(x, host, open);
  });
  return { el, exam };
}
