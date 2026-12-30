import { colorAt } from "./branchcolor";
// #692 Accueil : la carte. Chaque niveau est un rail de grilles sur sa branche, HEAD montre laquelle jouer.
// Les lignes sont décoratives ; les boutons et leurs textes portent tout le sens.
import { chevron } from "./chevron";
import { sound } from "./audio";
import { missingText, checksText, shownFlags } from "./checkcore";
import { checkRow, checksLabel, missIcon } from "./checks";
import { ALL_GRIDS, LEVELS, THEMES, gridsOf } from "./config";
import { h } from "./dom";
import { GLYPH, markLabel, type DuelMark } from "./duelresultcore";
import { ficheExists } from "./fiche";
import { reducedMotion, vibrate } from "./fx";
import type { NextStep } from "./endscreen";
import { gainOf, nextToPlay, type HeadPos, type MapBranch } from "./headcore";
import type { GraphIncident } from "./hotfix";
import { levelInfo, type LevelInfo } from "./levelcore";
import { examLine, type ExamLine } from "./mapexam";
import { isNotionFound } from "./notions";
import { octicon } from "./octicons";
import type { Progress } from "./storage";
import { canPlayLevel } from "./testmode";
import type { Grid, Theme } from "./types";

const PLAY = '<svg viewBox="0 0 16 16" width="20" height="20" aria-hidden="true"><path fill="currentColor" d="M4.5 2.2v11.6L13.6 8z"/></svg>';
/** Au-delà, les résultats viennent d'ailleurs que d'une session de jeu : rien ne se rejoue. */
const MAX_REPLAYED = 10;

export interface MapLevel {
  level: number;
  grids: Grid[];
  info: LevelInfo;
  /** Jouable : le niveau d'avant est fini (ou celui-ci déjà entamé). */
  open: boolean;
}

/** L'état de chaque niveau d'une branche (#262), dans l'ordre. Les niveaux sans grille sont ignorés. */
export function levelsOf(theme: string, finished: (id: string) => boolean): MapLevel[] {
  let prev: LevelInfo | null = null;
  return LEVELS.map((l) => ({ level: l.level, grids: gridsOf(theme, l.level) }))
    .filter((l) => l.grids.length)
    .map((l) => {
      const info = levelInfo(l.grids.map((g) => g.id), finished);
      const open = canPlayLevel(prev, info);
      prev = info;
      return { ...l, info, open };
    });
}

/** Les branches ouvertes, pour choisir où va HEAD. */
export const mapBranches = (progress: Progress): MapBranch[] =>
  THEMES.filter((t) => t.available).map((t) => ({
    theme: t.id,
    levels: levelsOf(t.id, (id) => Boolean(progress[id])).map((l) => ({ level: l.level, open: l.open, ids: l.info.ids })),
  }));

const plural = (n: number) => `${n} grille${n > 1 ? "s" : ""}`;
const leftText = (n: number) => (n === 1 ? "plus qu'une grille" : `plus que ${plural(n)}`);
const hrefOf = (g: Grid) => `#/${g.theme}/${g.level}${(g.grid ?? 1) > 1 ? `/${g.grid}` : ""}`;

/** #718 La commande `git switch` quand le niveau n'a plus de grille suivante (`skip` : la grille qu'on vient de finir). */
export function stepToPlay(fromId: string | null, progress: Progress, skip?: string): NextStep | null {
  const pos = nextToPlay(fromId, mapBranches(progress), (id) => id === skip || Boolean(progress[id]));
  if (!pos) return null;
  const level = gridsOf(pos.theme, pos.level);
  const g = level[pos.grid - 1];
  const from = ALL_GRIDS.find((x) => x.id === fromId)?.theme;
  const short = THEMES.find((t) => t.id === pos.theme)?.short;
  return { branch: g.branch ?? "main", title: from && from !== pos.theme ? `${short} · ${g.title}` : g.title, counter: `${pos.grid}/${level.length}`, href: hrefOf(g) };
}
const gainFor = (g: Grid) => gainOf([...g.words.map((w) => w.answer), g.mystery.answer].filter((m) => ficheExists(g.theme, m)), (m) => isNotionFound(g.theme, m));
const line = (cls: string) => h("i", { class: cls, "aria-hidden": "true" });
const merged = (text = "✓ merged") => h("span", { class: "gg-pill mrg" }, text);
const faceOf = (dot: HTMLElement) => dot.querySelector<HTMLElement>(".gg-o")!;
const lock = () => h("span", { class: "gg-lock", role: "img", "aria-label": "verrouillé", html: octicon("lock") });

export interface MapOptions {
  head: HeadPos | null;
  /** La grille de HEAD est en pause. */
  paused: boolean;
  /** #148 Grilles dont le résultat a changé depuis le dernier accueil (`just`), et la progression montrée ce jour-là. */
  since: { just: string[]; before: Progress };
  /** Notions montrées à la dernière visite, pour faire monter la barre ; null : rien à rejouer. */
  notionsWas: number | null;
  /** #374 Branches pliées : elles ne gardent que leur en-tête (et la carte de HEAD). */
  folded: ReadonlySet<string>;
  onFold: (theme: string) => void;
  /** #173 Incidents hotfix, sous le niveau d'où ils partent. */
  incidents: GraphIncident[];
  onIncident: (n: number, el: HTMLElement) => void;
  /** #174 Tutoriel git init terminé. */
  initDone: boolean;
  /** #384 Dernier résultat de défi ouvert, par grille. */
  duelMarks?: Record<string, DuelMark>;
}

export interface MapView {
  el: HTMLElement;
  /** Le retour d'une grille gagnée se rejoue ; sans rien à montrer, ne fait rien. */
  play(): void;
  /** Amène HEAD à l'écran (la première fois, après la grille qui vient d'être gagnée si elle est loin). */
  arrive(): void;
}

export function gitGraph(progress: Progress, o: MapOptions): MapView {
  const { head, since } = o;
  const { before } = since;
  const won = since.just.filter((id) => progress[id] && !before[id]);
  const better = since.just.filter((id) => progress[id] && before[id] && progress[id].stars > before[id].stars);
  const anim = !reducedMotion() && won.length + better.length > 0 && won.length + better.length <= MAX_REPLAYED;
  const headGrid = head ? gridsOf(head.theme, head.level)[head.grid - 1] : undefined;
  const moves = anim && won.length > 0 && Boolean(headGrid) && !progress[headGrid!.id];
  const lastWon = won.at(-1);
  const exam = headGrid ? examLine(progress[headGrid.id] ? 0 : gainFor(headGrid), anim && won.length ? o.notionsWas : null) : null;

  const steps: [number, () => void][] = [];
  const later = (ms: number, f: () => void) => void steps.push([ms, f]);
  const rows: HTMLElement[] = [];
  /** Carte ouverte hors du niveau de HEAD : une seule à la fois. */
  let other: (() => void) | null = null;
  let landing: { dot: HTMLElement; card: HTMLElement } | null = null;
  let start = 1350; // départ de la ligne vers HEAD ; plus tard quand un niveau vient de se terminer

  rows.push(h("li", { class: "gg-init" }, line("gg-trunk first"), line("gg-knot"), h("span", {}, o.initDone ? "git init ✓" : "git init")));
  for (const t of THEMES) {
    if (!t.available) {
      rows.push(h("li", { class: "gg-bhead locked", style: `--c: ${t.color}` }, line("gg-trunk"), line("gg-fork"), line("gg-knot"), h("span", { class: "gg-soon" }, h("b", {}, t.name), lock(), "bientôt")));
      continue;
    }
    branch(t);
  }
  rows.at(-1)!.classList.add("end");

  const said = h("p", { class: "sr-only", role: "status", "data-head-announce": "" });
  const el = h("div", { class: `gitgraph${anim ? " gg-won" : ""}` }, h("ol", { class: "gg-list", "aria-label": "Branches et grilles" }, ...rows), said);
  // HEAD arrive sur la grille suivante : la ligne court jusqu'à elle, puis la carte s'ouvre
  if (landing) {
    const { dot, card } = landing as { dot: HTMLElement; card: HTMLElement };
    dot.classList.add("wait");
    card.classList.add("wait");
    later(start, () => dot.querySelector(".gg-seg")!.append(h("u")));
    later(start + 320, () => {
      dot.classList.remove("wait");
      card.classList.remove("wait");
      said.textContent = `Prochaine grille : ${headGrid!.title}`;
      sound.sfx("branch");
      faceOf(dot).animate([{ transform: "scale(.4)" }, { transform: "scale(1.25)", offset: 0.6 }, { transform: "scale(1)" }], { duration: 380 });
      card.animate([{ opacity: 0, transform: "translateY(-8px)" }, { opacity: 1, transform: "none" }], { duration: 220 });
    });
  }
  if (anim && won.length) later(start + 620, () => exam?.fill(el.querySelector("[data-won] .gg-o")));

  /** Une carte : la grille choisie, ce qu'il reste à y gagner, le bouton. */
  function card(exam: ExamLine | null) {
    const inf = h("div", { class: "gg-inf", "aria-live": "polite" });
    const slot = h("div", { class: "gg-card" }, inf);
    const show = (g: Grid, isHead: boolean) => {
      const p = progress[g.id];
      const gain = p ? 0 : gainFor(g);
      const second = !p ? (gain ? h("small", {}, `+${gain} notion${gain > 1 ? "s" : ""}`) : "") : p.stars < 3 ? h("small", { class: "goal" }, `à gagner : ${missingText(p, g.words.length)}`) : h("small", {}, `record ${p.best.toLocaleString("fr-FR")}`);
      inf.replaceChildren(h("b", {}, g.title), second);
      const text = p ? "Rejouer" : isHead ? `HEAD · ${o.paused ? "Reprendre" : "Jouer"}` : "Jouer";
      const go = h("a", { class: `gg-go${p ? " again" : ""}`, href: hrefOf(g), "aria-label": `${text}, ${g.title}` }, isHead && !p ? `${text} ▸` : text);
      exam?.preview(isHead);
      slot.replaceChildren(inf, go, ...(exam ? [exam.el] : []));
    };
    return { el: slot, show };
  }

  function branch(t: Theme) {
    const levels = levelsOf(t.id, (id) => Boolean(progress[id]));
    const folded = o.folded.has(t.id);
    const cur = head?.theme === t.id;
    const done = levels.reduce((n, l) => n + l.info.done, 0), total = levels.reduce((n, l) => n + l.info.total, 0);
    const complete = total > 0 && done === total;
    const style = `--c: ${t.color}`;
    const btn = h(
      "button", // hors-modele: ligne à déplier
      { class: "gg-branch", type: "button", "aria-expanded": String(!folded), "aria-label": `${t.name}, ${done} grille${done > 1 ? "s" : ""} sur ${total}` },
      h("b", {}, t.name),
      complete ? merged() : done ? h("span", { class: "gg-count" }, `${done}/${total}`) : null,
      chevron(),
    );
    btn.addEventListener("click", () => o.onFold(t.id));
    rows.push(h("li", { class: `gg-bhead${cur ? " cur" : ""}${done || cur ? " used" : ""}`, style, "data-head": t.id }, line("gg-trunk"), line("gg-fork"), folded ? null : line("gg-lane from"), line("gg-knot"), btn));
    if (folded) {
      if (!cur || !headGrid) return;
      const c = card(exam);
      c.el.classList.add("flat");
      c.show(headGrid, true);
      rows.push(h("li", { class: "gg-lv cur", style }, line("gg-trunk"), c.el));
      return;
    }
    levels.forEach((lv, i) => {
      const incidents = o.incidents.filter((x) => x.theme === t.id && x.level === lv.level);
      const ends = i === levels.length - 1 && !complete;
      rows.push(level(t, lv, levels[i - 1], ends && !incidents.length));
      incidents.forEach((inc, k) => rows.push(hotfixRow(inc, style, ends && k === incidents.length - 1)));
    });
    if (complete) rows.push(h("li", { class: "gg-merge", style: `--c: ${t.color2 ?? t.color}` }, line("gg-trunk"), line("gg-back"), line("gg-knot"), merged("✓ mergée dans main")));
  }

  function level(t: Theme, lv: MapLevel, above: MapLevel | undefined, ends: boolean): HTMLElement {
    const { info, open } = lv;
    const cur = head?.theme === t.id && head.level === lv.level;
    // #720 Deux couleurs : chaque niveau prend celle de sa hauteur (le milieu de son tronçon de la branche)
    const n = levelsOf(t.id, () => false).length, from = (lv.level - 1) / n, to = lv.level / n;
    const tint = t.color2 ? `--c: ${colorAt(t, (from + to) / 2)}; --c1: ${t.color}; --from: ${colorAt(t, from)}; --to: ${colorAt(t, to)}` : `--c: ${t.color}`;
    const note = !open ? lock() : info.full ? merged() : cur ? h("span", { class: "gg-left" }, leftText(info.total - info.done)) : null;
    const rail = h("div", { class: "gg-rail", role: "group", "aria-label": `Niveau ${lv.level}` });
    const c = card(cur ? exam : null);
    c.el.hidden = true;
    const li = h(
      "li",
      { class: `gg-lv${cur ? " cur" : ""}${open ? "" : " locked"}${t.color2 ? " two" : ""}`, style: tint, "data-theme": t.id, "data-level": String(lv.level) },
      line("gg-trunk"),
      line(`gg-lane${ends ? " last" : ""}${info.full ? " on" : ""}`),
      line(`gg-bend${info.done ? " on" : ""}`),
      h("p", { class: "gg-cap" }, `Niveau ${lv.level}`, note),
      rail,
      c.el,
    );
    const isHead = (k: number) => cur && head!.grid === k + 1;
    const close = () => {
      c.el.hidden = true;
      select(-1);
    };
    const select = (k: number) =>
      dots.forEach((d, i) => {
        d.classList.toggle("sel", i === k);
        if (i === k) d.setAttribute("aria-current", "true");
        else d.removeAttribute("aria-current");
      });
    const show = (k: number) => {
      if (!cur) {
        if (other !== close) other?.();
        other = close;
      }
      select(k);
      c.el.style.setProperty("--k", String(k));
      c.el.hidden = false;
      c.show(lv.grids[k], isHead(k));
    };
    const refuse = () => {
      sound.sfx("type");
      if (!reducedMotion()) rail.animate([{ transform: "none" }, { transform: "translateX(-5px)" }, { transform: "translateX(4px)" }, { transform: "none" }], 220);
      el.querySelector(".gg-toast")?.remove();
      const toast = h("p", { class: "gg-toast", role: "status" }, `Encore ${plural(above!.info.total - above!.info.done)} au niveau ${above!.level}`);
      li.append(toast);
      window.setTimeout(() => toast.remove(), 1800);
    };
    const dots = lv.grids.map((g, k) => {
      const p = progress[g.id];
      const mark = o.duelMarks?.[g.id];
      const label = [`Grille ${k + 1}`, ...(open ? [g.title, ...(p ? [checksLabel(p.stars)] : []), ...(isHead(k) && !p ? ["à jouer"] : [])] : ["verrouillée"]), ...(mark ? [markLabel(mark)] : [])].join(", ");
      const face = h("span", { class: "gg-o", ...(isHead(k) ? { html: PLAY } : {}) }, ...(isHead(k) || !open ? [] : [String(k + 1)]));
      if (mark) face.append(h("span", { class: `gg-duel ${mark.res}`, "aria-hidden": "true" }, GLYPH[mark.res]));
      const dot = h(
        "button", // hors-modele: grille de la carte
        { class: `gg-dot${p ? " done" : ""}${p?.stars === 3 ? " full" : ""}${isHead(k) ? " head" : ""}`, type: "button", "aria-label": label, "data-key": `${t.id}:${lv.level}:${k + 1}` },
        line(`gg-seg${p ? " on" : ""}`),
        face,
        p ? checkRow(p, g.words.length) : null,
      );
      if (p) dot.setAttribute("aria-description", checksText(p, g.words.length));
      dot.addEventListener("click", () => {
        if (!open) return refuse();
        // La grille de HEAD se lance d'un appui ; les autres montrent d'abord leur carte
        if (isHead(k) || dot.classList.contains("sel")) return void (location.hash = hrefOf(g));
        sound.sfx("type");
        show(k);
      });
      return dot;
    });
    rail.append(...dots);
    if (cur) show(head!.grid - 1);
    if (anim) replay(lv, above, li, dots, c.el, cur);
    return li;
  }

  /** Le retour d'une partie, sur ce niveau. Temps depuis l'arrivée sur l'accueil, dans l'issue #692. */
  function replay(lv: MapLevel, above: MapLevel | undefined, li: HTMLElement, dots: HTMLElement[], cardEl: HTMLElement, cur: boolean) {
    lv.grids.forEach((g, k) => {
      const d = dots[k], checks = [...d.querySelectorAll<HTMLElement>(".mck")];
      if (won.includes(g.id)) {
        const loud = g.id === lastWon; // plusieurs grilles gagnées d'affilée : un seul son
        d.classList.add("wait");
        if (loud) d.dataset.won = "";
        later(450, () => {
          d.classList.remove("wait");
          faceOf(d).animate([{ transform: "scale(.7)" }, { transform: "scale(1.35)", offset: 0.45 }, { transform: "scale(1)" }], { duration: 420, easing: "ease-out" });
          burst(faceOf(d));
          if (!loud) return;
          sound.sfx("ok", 0, 2);
          vibrate(20);
        });
        checks.forEach((c) => (c.style.visibility = "hidden"));
        checks.forEach((c, i) =>
          later(800 + i * 170, () => {
            c.style.visibility = "";
            if (!c.classList.contains("on")) return;
            c.animate([{ transform: "scale(0)" }, { transform: "scale(1.5)", offset: 0.6 }, { transform: "scale(1)" }], { duration: 260 });
            if (loud) sound.sfx("ok", 0, 3 + i);
          }),
        );
      }
      if (better.includes(g.id)) {
        d.dataset.better = "";
        const was = shownFlags(before[g.id]);
        const perfect = d.classList.contains("full");
        d.classList.remove("full");
        checks.filter((c, i) => c.classList.contains("on") && !was[i]).forEach((c, i) => {
          const ghost = missIcon();
          c.replaceWith(ghost);
          later(700 + i * 300, () => {
            ghost.replaceWith(c);
            sound.sfx("ok", 0, 4 + i);
            vibrate(20);
            c.animate([{ transform: "scale(.4)" }, { transform: "scale(1.9)", offset: 0.5 }, { transform: "scale(1)" }], { duration: 420, easing: "ease-out" });
          });
        });
        if (perfect)
          later(1500, () => {
            d.classList.add("full");
            sound.sfx("lvmerge");
            burst(faceOf(d));
            faceOf(d).animate([{ transform: "scale(1)" }, { transform: "scale(1.3)" }, { transform: "scale(1)" }], { duration: 380 });
          });
      }
    });

    if (lv.info.full && lv.info.ids.some((id) => won.includes(id))) {
      start = 2150;
      const pill = li.querySelector<HTMLElement>(".gg-cap .mrg")!;
      pill.style.visibility = "hidden";
      later(1500, () => {
        pill.style.visibility = "";
        sound.sfx("lvmerge", 0, 1);
        vibrate(40);
        pill.animate([{ transform: "scale(2.2)", opacity: 0 }, { transform: "scale(1)", opacity: 1 }], { duration: 260, easing: "ease-in" });
        dots.forEach((d, i) => faceOf(d).animate([{ transform: "none" }, { transform: "translateY(-7px)" }, { transform: "none" }], { duration: 300, delay: 120 + i * 60, easing: "ease-out" }));
      });
    }
    // Le niveau du dessus vient d'être fini : celui-ci s'ouvre
    if (lv.open && !lv.info.done && above?.info.full && above.info.ids.some((id) => won.includes(id))) {
      li.classList.add("shut");
      later(1900, () => {
        li.classList.remove("shut");
        dots.forEach((d, i) => faceOf(d).animate([{ transform: "scale(0)" }, { transform: "scale(1.2)", offset: 0.7 }, { transform: "scale(1)" }], { duration: 300, delay: i * 60, fill: "backwards" }));
      });
    }
    if (cur && moves) landing = { dot: dots[head!.grid - 1], card: cardEl };
  }

  function hotfixRow(inc: GraphIncident, style: string, ends: boolean): HTMLElement {
    const fresh = inc.fresh ? " gg-hf-fresh" : "";
    const name = `hotfix/incident-${inc.n}`;
    const node = h("i", { class: `gg-node gg-n-hf-${inc.status === "pending" ? "pend" : inc.status}`, "aria-hidden": "true" }, inc.status === "lost" ? h("b", { class: "gg-hf-x" }, "×") : null);
    const chip = (cls: string, text: string) => h("span", { class: `gg-pill ${cls}` }, text);
    const texts = {
      pending: () => [chip("gg-hf-chip", name), h("span", { class: "gg-rec" }, `niveau ${inc.level} · ${inc.clock}`)],
      won: () => [h("span", { class: "gg-msg" }, "fix(prod): ", h("span", { class: "wide-only" }, "incident "), `#${inc.n}`), chip(`gg-hf-tag${fresh}`, `${inc.tag} · SLA ${inc.sla}`)],
      lost: () => [h("s", { class: "gg-msg muted gg-hf-name" }, name), chip("gg-hf-chip", "reverted")],
      missed: () => [h("span", { class: "gg-msg muted gg-hf-name" }, name), chip("gg-hf-missed", "incident manqué")],
    };
    const txt = h("span", { class: `gg-txt${inc.status === "lost" ? fresh : ""}` }, ...texts[inc.status]());
    const lines = [line("gg-trunk"), line(`gg-lane${ends ? " upto" : ""}`), line("gg-hf-fork"), inc.status === "won" ? line(`gg-hf-back${fresh}`) : null];
    const cls = `gg-hf gg-hf-${inc.status}`;
    if (inc.status !== "pending" || !inc.playable) return h("li", { class: cls, style, "data-incident": String(inc.n) }, ...lines, h("div", { class: "gg-hfrow" }, node, txt));
    const b = h(
      "button", // hors-modele: branche hotfix à ouvrir
      { class: "gg-hfrow gg-hotfix", type: "button", "data-incident": String(inc.n), "aria-label": `Incident #${inc.n} : la prod est tombée ! Niveau ${inc.level}, ${inc.clock} chrono` },
      node,
      txt,
    );
    b.addEventListener("click", () => o.onIncident(inc.n, b));
    return h("li", { class: cls, style }, ...lines, b);
  }

  const centre = (target: Element | null, smooth: boolean) => {
    if (!target) return;
    const r = target.getBoundingClientRect();
    window.scrollTo({ top: Math.max(0, r.top + r.height / 2 + window.scrollY - window.innerHeight / 2), behavior: smooth && !reducedMotion() ? "smooth" : "auto" });
  };
  let arrived = false;
  const headRow = () => el.querySelector(".gg-lv.cur");

  return {
    el,
    play() {
      for (const [ms, f] of steps) window.setTimeout(() => el.isConnected && f(), ms);
    },
    arrive() {
      const again = arrived;
      arrived = true;
      if (!anim || again) return centre(headRow(), true);
      // Grille gagnée loin de HEAD (autre branche) : elle d'abord, puis on suit la ligne
      const from = el.querySelector("[data-won]") ?? el.querySelector("[data-better]");
      const far = from && headRow() && Math.abs(from.getBoundingClientRect().top - headRow()!.getBoundingClientRect().top) > window.innerHeight * 0.4;
      centre(far ? from : headRow(), false);
      if (far && moves) window.setTimeout(() => el.isConnected && centre(headRow(), true), start);
    },
  };
}

/** Le point d'une grille de la carte, selon « branche:niveau:grille » (posKey). */
export const dotOf = (graph: HTMLElement, key: string) => graph.querySelector<HTMLElement>(`.gg-dot[data-key="${key}"]`);

/** Étincelles à la couleur de la branche. */
function burst(el: HTMLElement) {
  for (let i = 0; i < 10; i++) {
    const a = (i / 10) * Math.PI * 2, d = 26 + (i % 3) * 7;
    const p = h("i", { class: "gg-spark" });
    el.append(p);
    p.animate([{ transform: "translate(-50%, -50%)", opacity: 1 }, { transform: `translate(calc(-50% + ${Math.cos(a) * d}px), calc(-50% + ${Math.sin(a) * d}px)) scale(.3)`, opacity: 0 }], { duration: 520, easing: "ease-out" }).onfinish = () => p.remove();
  }
}
