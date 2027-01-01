// #586 Profil · la carrière en une ligne : les 13 grades reliés, qui s'allument jusqu'au grade du joueur.
import { sound } from "./audio";
import { LAST, linePosition } from "./careercore";
import { h } from "./dom";
import { button } from "./button";
import { examPill, examWait, waitBar } from "./examcard";
import { EXAMS } from "./examcore";
import { reducedMotion, vibrate } from "./fx";
import { lastWords } from "./lastwords";
import { GRADES, gradeState } from "./grades";
import { lookAvatar } from "./look";
import { octicon } from "./octicons";
import { goalText } from "./xpcore";
import { bossSize, hexagon } from "./xpscreen";

/** 420 ms par grade, entre 0,7 et 2,6 s, après une courte attente. */
const PER_GRADE = 420, MIN_MS = 700, MAX_MS = 2600, WAIT_MS = 350;
const GLYPHS = "<>/{}[];=#_01";
const BITS = ["{ }", ";", "</>", "&&", "✓", "++", "=>", "#"];

/** `seen` : grade affiché à la dernière visite du profil ; s'il a monté, l'arrivée est fêtée. */
export function careerCard(seen: number | undefined, save: (index: number) => void): HTMLElement {
  const s = gradeState();
  const still = reducedMotion();
  const promoted = seen !== undefined && s.index > seen;
  save(s.index);

  /** Sous Stagiaire, une ligne « Sans grade » précède les grades. */
  const off = s.index < 0 ? 1 : 0;
  const curRow = Math.max(0, s.index);
  const nextI = s.index + 1;
  const next = GRADES[nextI];
  const target = linePosition(s.index, next ? s.progress[nextI] : null) + off;

  const colorOf = (i: number) => (i < 0 ? "#6e7681" : GRADES[i].color);
  const me = () => h("span", { class: "cl-me", "aria-hidden": "true" }, lookAvatar(38, undefined, 34));

  let open: { btn: HTMLElement; panel: HTMLElement } | null = null;

  /** Le panneau d'un grade : examen réussi, à venir avec sa jauge, ou seulement le seuil. */
  function panel(i: number): HTMLElement {
    const g = GRADES[i];
    const got = i <= s.index, isNext = i === nextI;
    const kind = got ? "Examen réussi" : "Examen à venir";
    const threshold = `${s.progress[i].total} notions`;
    const text = got || isNext ? EXAMS[i]!.name : threshold;
    const p = s.progress[i];
    return h(
      "div",
      { class: "cl-panel", id: `cl-p${i}` },
      // #591 Pas de coche tant que le tutoriel n'a pas donné Stagiaire ; la place reste, pour l'alignement.
      h("span", { class: "cl-exic", "aria-hidden": "true", style: `color: ${got || isNext ? g.color : "#8b949e"}`, html: octicon(EXAMS[i]!.icon) }),
      h(
        "div",
        { class: "cl-pbody" },
        kind ? h("div", { class: "cl-kind" }, kind) : null,
        h("div", { class: "cl-what" }, text),
        isNext ? h("div", { class: "cl-gauge", "aria-hidden": "true" }, h("i", { style: `width: ${Math.round((p.done / p.total) * 100)}%` })) : null,
        isNext ? h("div", { class: "cl-kind" }, goalText(p.done, p.total, i)) : null,
      ),
    );
  }

  function toggle(btn: HTMLElement, i: number) {
    const again = open?.btn === btn;
    if (open) {
      open.panel.remove();
      open.btn.setAttribute("aria-expanded", "false");
      open.btn.removeAttribute("aria-controls");
      open = null;
    }
    if (again) return;
    const p = panel(i);
    (btn.closest(".cl-ready") ?? btn).after(p);
    btn.setAttribute("aria-expanded", "true");
    btn.setAttribute("aria-controls", p.id);
    open = { btn, panel: p };
    sound.sfx("tab");
  }

  /** #661 Le boss sur la ligne, avant le grade qu'il garde ; seul le prochain est nommé. */
  function boss(i: number): HTMLElement[] {
    const g = GRADES[i];
    const got = i <= s.index, isNext = i === nextI;
    const p = s.progress[i];
    const hex = hexagon(i, got ? "done" : isNext ? "next" : "fut", Math.min(44, bossSize(i)));
    // hors-modele: hexagone d'un examen, qui déplie son détail
    const btn = h(
      "button",
      { class: `cl-boss${isNext ? " next" : ""}`, type: "button", "aria-expanded": "false", "aria-label": `Examen ${g.name} : ${got ? "réussi" : "à venir"}${isNext ? `, ${goalText(p.done, p.total, i)}` : ""}` },
      h("span", { class: "cl-hex" }, hex, got ? h("i", { "aria-hidden": "true" }, "✓") : null),
      isNext ? h("span", { class: "cl-bname" }, h("b", {}, EXAMS[i]!.name), h("span", {}, goalText(p.done, p.total, i))) : null,
    );
    btn.addEventListener("click", () => toggle(btn, i));
    if (!isNext || s.exam !== i) return [btn];
    const left = examWait(i);
    if (!left) return [h("div", { class: "cl-ready" }, btn, examPill(i))];
    return [btn, h("div", { class: "cl-exam" }, h("p", { class: "cl-wait" }, `Examen dans ${left} grille${left > 1 ? "s" : ""}`), waitBar(i))];
  }

  const nameEls: HTMLElement[] = [];
  const rows = Array.from({ length: GRADES.length + off }, (_, row) => {
    const i = row - off;
    const cur = row === curRow;
    const isNext = i === nextI;
    const ready = isNext && s.exam === i;
    const label = i < 0 ? "Sans grade" : GRADES[i].name;
    const name = h("span", { class: `cl-name${label.length > 16 ? " long" : ""}` }, label);
    nameEls[row] = name;
    const li = h("li", {
      class: `career-step ${cur ? "cur" : i < s.index ? "done" : isNext ? "next" : "fut"}${ready ? " ready" : ""}`,
      style: `--c: ${colorOf(i)}; --cn: ${colorOf(Math.min(LAST, i + 1))}`,
      "aria-current": cur ? "true" : undefined,
    });
    const head = h("div", { class: "cl-row" }, name);
    li.append(
      h("span", { class: "cl-rail", "aria-hidden": "true" }, h("span", { class: "cl-fill" }), h("span", { class: "cl-tip" })),
      h("span", { class: "cl-d", "aria-hidden": "true" }),
      cur ? me() : "",
      head,
    );
    // #591 Stagiaire n'a pas d'examen (`s.exam` vaut 0 quand aucun n'est ouvert) : on propose le tutoriel.
    if (isNext && i === 0) {
      li.append(h("div", { class: "cl-exam" }, button({ model: "primary", text: "git init", sub: "Faire le tutoriel", onPress: () => (location.hash = "#/init") }).el));
    }
    if (cur) {
      const last = lastWords();
      if (last) li.append(last);
      if (nextI === 0) li.append(h("p", { class: "cl-count" }, goalText(s.progress[0].done, s.progress[0].total, 0)));
    }
    if (row + 1 < GRADES.length + off && i + 1 > 0) li.append(...boss(i + 1));
    return li;
  });
  const list = h("ol", { class: "career", "aria-label": "Grades de carrière" }, ...rows);
  const card = h("section", { class: "pf-card pf-career", "aria-labelledby": "pf-career" }, h("h2", { id: "pf-career", class: "pf-sec" }, '$ git tag --list "carriere/*"'), list);

  /** Dessine la ligne à la position `p` (en rangs) : traits, losanges allumés, arrivée de l'avatar. */
  function paint(p: number, moving: boolean) {
    rows.forEach((li, row) => {
      li.style.setProperty("--f", String(Math.max(0, Math.min(1, p - row))));
      li.classList.toggle("lit", row < curRow && row <= Math.floor(p));
      li.classList.toggle("here", row === curRow && p >= curRow);
      li.classList.toggle("tip", moving && row === Math.min(rows.length - 1, Math.floor(p)));
    });
  }

  /** Fait suivre la page : la position `p` reste un peu au-dessus du milieu de l'écran. */
  function follow(p: number) {
    const k = Math.max(0, Math.min(rows.length - 1, Math.floor(p)));
    const n = Math.min(rows.length - 1, k + 1);
    const y = (li: HTMLElement) => li.getBoundingClientRect().top + window.scrollY + 26;
    const at = y(rows[k]) + (y(rows[n]) - y(rows[k])) * Math.max(0, Math.min(1, p - k));
    window.scrollTo({ top: Math.max(0, at - innerHeight * 0.42), behavior: "instant" });
  }

  /** Le nom du grade se décode à l'arrivée. */
  function decode(el: HTMLElement) {
    const full = [...el.textContent!];
    let n = 0;
    const timer = window.setInterval(() => {
      n++;
      el.textContent = n > 22 ? full.join("") : full.map((ch, i) => (ch === " " || i < n * 0.9 ? ch : GLYPHS[(i * 7 + n * 3) % GLYPHS.length])).join("");
      if (n > 22) window.clearInterval(timer);
    }, 35);
  }

  /** Après une promotion : éclair, symboles de code, son qui monte, courte vibration. */
  function party() {
    const bits = Array.from({ length: 34 }, (_, i) => {
      const a = i * 2.399, r = 90 + ((i * 53) % 170);
      const color = [colorOf(s.index), "#f0b429", "#3fb950", "#58a6ff", "#f778ba"][i % 5];
      return h("span", { style: `--dx: ${Math.round(Math.cos(a) * r)}px; --dy: ${Math.round(Math.sin(a) * r * 1.3 - 60)}px; color: ${color}; font-size: ${13 + (i % 4) * 4}px; animation-delay: ${(i % 6) * 0.04}s` }, BITS[i % BITS.length]);
    });
    const el = h("div", { class: "cl-party", "aria-hidden": "true", style: `--c: ${colorOf(s.index)}` }, ...bits);
    card.append(el);
    window.setTimeout(() => el.remove(), 1700);
    sound.sfx("promo");
    vibrate(40);
  }

  function start() {
    if (!card.isConnected) return;
    if (still) {
      paint(target, false);
      follow(Math.min(target, curRow));
      return;
    }
    const duration = Math.min(MAX_MS, Math.max(MIN_MS, target * PER_GRADE));
    const t0 = performance.now() + WAIT_MS;
    let frame = 0, landed = false;
    const events = ["pointerdown", "wheel", "touchstart", "keydown"] as const;
    const stop = () => {
      cancelAnimationFrame(frame);
      events.forEach((e) => removeEventListener(e, skip, true));
      card.classList.remove("running");
    };
    /** Un geste arrête tout de suite le défilement : la ligne est posée dans son état final. */
    function skip() {
      stop();
      paint(target, false);
    }
    const step = (now: number) => {
      if (!card.isConnected) return stop();
      const k = Math.max(0, Math.min(1, (now - t0) / duration));
      const p = target * (1 - (1 - k) ** 3);
      paint(p, k < 1);
      follow(Math.min(p, curRow));
      if (!landed && p >= curRow) {
        landed = true;
        decode(nameEls[curRow]);
        if (promoted) party();
      }
      if (k < 1) frame = requestAnimationFrame(step);
      else stop();
    };
    events.forEach((e) => addEventListener(e, skip, { capture: true, passive: true }));
    window.scrollTo({ top: 0, behavior: "instant" });
    frame = requestAnimationFrame(step);
  }

  card.classList.toggle("running", !still);
  paint(still ? target : 0, false);
  requestAnimationFrame(start);
  return card;
}
