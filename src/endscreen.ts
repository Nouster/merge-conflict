// #514 Écran de fin « le pipeline » : la carte du run (les 3 checks en pastilles reliées, le score, la grille suivante),
// puis « Défier un ami » et les tuiles. Même langage visuel que la page Notions.
import { avatarVersion, screenBar } from "./appbar";
import { sound } from "./audio";
import { checksLabel } from "./checks";
import { h } from "./dom";
import { checkDots, maxErrors } from "./endcore";
import { reducedMotion } from "./fx";
import { homeTile } from "./hometile";
import maxScores from "./maxscores.json";
import { muteButton } from "./mute";
import { ENTER, roundEl } from "./notionspanel";
import { octicon } from "./octicons";
import { fmtNumber } from "./runcore";
import type { Grid, Result } from "./types";

/** Un check toutes les STEP ms, le score PAUSE ms après le dernier, en COUNT_MS ; la commande se tape à TYPE_MS par caractère. */
const STEP = 520;
const PAUSE = 200;
const COUNT_MS = 800;
const TYPE_MS = 26;

export interface NextStep {
  /** Branche de la grille suivante. */
  branch: string;
  /** Titre de la grille suivante, précédé du nom court de sa branche quand elle change. */
  title: string;
  /** « 2/5 », « niv. 2 · 1/5 ». */
  counter: string;
  href: string;
}

/** #690 L'examen débloqué prend la place de la grille suivante. */
export interface EndReveal {
  command: HTMLButtonElement;
  nodes: HTMLElement[];
  /** Le score vient d'arriver ; `still` : sans animation. */
  land: (root: HTMLElement, still: boolean) => void;
  /** Termine tout de suite l'annonce en cours. */
  finish: () => void;
  /** Garde la grille suivante pour après l'examen. */
  keepNext: () => void;
}

export interface EndPage {
  grid: Grid;
  result: Result;
  theme: { id: string; short: string; color?: string; color2?: string; branch?: string };
  branch: string;
  newBest: boolean;
  release?: { from: string; to: string } | null;
  /** null : tout est fini, il ne reste que la tuile de retour. */
  next: NextStep | null;
  /** Partie de duel : le maximum, qui suppose une grille seul, n'est pas montré. */
  duel?: boolean;
  /** Le diff de fin de duel (ou son attente), entre le score et la grille suivante. */
  duelOut: HTMLElement;
  challenge: HTMLElement | null;
  /** Absent : le run n'est pas parti au classement. */
  leaderboard: (() => Promise<unknown>) | null;
  replay: () => void;
  reveal?: EndReveal | null;
  /** #611 « ‹ » : revoir la grille remplie. */
  review: () => void;
}

const plural = (n: number, word: string) => `${n} ${word}${n > 1 ? "s" : ""}`;

/** La commande de l'écran de fin, vide puis tapée : `type` écrit « cmd cible » et renvoie la durée. */
export function commandButton(label: string, sub: Node, extra?: Node | null): { el: HTMLButtonElement; type: (still: boolean, cmd: string, target: string, ms?: number) => number } {
  const line = h("span", { class: "np-ln", "aria-hidden": "true" }, h("span", { class: "np-cur" }));
  // hors-modele: la commande tapée de l'écran de fin, un geste signature
  const el = h(
    "button",
    { class: "np-sh end-next", type: "button", "aria-label": label },
    h("span", { class: "end-next-txt" },
      h("span", { class: "end-next-cmd" }, h("span", { class: "np-ps", "aria-hidden": "true" }, "$"), line),
      h("span", { class: "end-next-sub", "aria-hidden": "true" }, sub, extra),
    ),
    h("span", { class: "np-ent", "aria-hidden": "true", html: ENTER }),
  ) as HTMLButtonElement;
  const type = (still: boolean, cmd: string, target: string, ms = TYPE_MS) => {
    const n = cmd.length + target.length;
    line.prepend(h("span", { class: still ? "np-ty still" : "np-ty", style: `--n: ${n}` }, cmd, h("b", {}, target)));
    return still ? 0 : n * ms;
  };
  return { el, type };
}

/** La grille suivante : la commande `git switch`, tapée une fois le score arrivé ; le bouton marche dès le début. */
function nextButton(next: NextStep): { el: HTMLButtonElement; type: (still: boolean) => number } {
  const counter = h("em", {}, next.counter);
  const { el, type } = commandButton(`Grille suivante : ${next.title}, ${next.counter}`, h("span", {}, next.title), counter);
  el.addEventListener("click", () => {
    if (el.classList.contains("busy")) return;
    el.classList.add("busy");
    sound.sfx("type");
    const go = () => (location.hash = next.href);
    if (reducedMotion()) go();
    else window.setTimeout(go, 420);
  });
  return { el, type: (still) => type(still, "git switch ", next.branch) };
}

function tile(cls: string, icon: string, label: string, attrs: Record<string, string> = {}): HTMLElement {
  const tag = attrs.href ? "a" : "button";
  return h(tag, { class: `end-tile ${cls}`, ...(tag === "button" ? { type: "button" } : {}), ...attrs }, h("span", { class: "et-ic", "aria-hidden": "true", html: icon }), h("span", { class: "et-lab" }, label));
}

/** Construit la page ; `play()` lance l'animation une fois la page affichée. */
export function endPage(o: EndPage): { el: HTMLDialogElement; play: () => void } {
  const { grid, result: r } = o;
  const dots = checkDots(r, grid.words.length);
  const passed = dots.filter((d) => d.ok).length;
  const checks = [
    { name: "Grille finie", detail: plural(grid.words.length, "mot") },
    { name: `${maxErrors(grid.words.length)} erreurs max`, detail: plural(r.errors, "erreur") },
    { name: "Merge anticipé", detail: r.mysteryEarly ? grid.mystery.answer : "après la fin" },
  ];

  const bar = screenBar(
    [h("i", { style: `color: ${o.theme.color ?? "var(--info)"}` }, o.theme.short), " · ", h("span", { class: "wide-only" }, "niveau "), h("span", { class: "narrow-only" }, "niv. "), String(grid.level)],
    muteButton(),
    "#/",
    o.theme.branch,
  );
  if (o.release) avatarVersion(bar, o.release.from, true);
  // #611 Ici « ‹ » revient à la grille terminée ; l'accueil a sa tuile
  const back = bar.querySelector<HTMLAnchorElement>(".back")!;
  back.setAttribute("aria-label", "Revoir la grille");
  back.addEventListener("click", (e) => {
    e.preventDefault();
    settle();
    o.reveal?.finish();
    o.review();
  });

  const count = h("b", { class: "end-count" });
  const rows = checks.map((c, i) =>
    h("li", { class: "todo", "data-ok": String(dots[i].ok) }, roundEl("todo"), h("span", { class: "nm" }, c.name), h("span", { class: "dt" }, c.detail), h("span", { class: "sr-only" }, dots[i].ok ? "réussi" : "échoué")),
  );
  // #826 Le maximum de la grille, s'il est connu et pas dépassé
  const max = o.duel ? undefined : (maxScores as Record<string, number>)[grid.id];
  const unit = max && r.score <= max ? `sur ${fmtNumber(max)} points` : "points";
  const score = h("b", { class: "ci-score", "data-target": String(r.score) }, "0");
  const record = o.newBest ? h("em", { class: "end-record" }, h("span", { "aria-hidden": "true", html: octicon("trophy") }), "record") : null;
  const next = o.reveal || !o.next ? null : nextButton(o.next);
  const said = h("p", { class: "sr-only end-said", role: "status" });
  const card = h(
    "section",
    { class: `end-card${o.theme.color2 ? " two" : ""}`, style: `--c: ${o.theme.color ?? "var(--info)"}${o.theme.color2 ? `; --c2: ${o.theme.color2}` : ""}` },
    h("p", { class: "end-cmd" }, h("span", {}, `$ git merge ${o.branch}`), count),
    h("h2", {}, grid.title),
    h("ul", { class: "end-checks", "aria-label": checksLabel(passed) }, ...rows),
    h(
      "div",
      { class: "end-score" },
      h("div", { class: "pts" }, score, h("span", {}, unit)),
      h("div", {}, h("b", {}, String(r.bestStreak)), h("span", {}, "d'affilée")),
      record,
    ),
    o.duelOut,
    ...(o.reveal ? o.reveal.nodes : next ? [next.el] : []),
    said,
  );

  let busy = false;
  const rank = o.leaderboard ? tile("end-rank", octicon("bar-chart"), "Classement") : null;
  rank?.addEventListener("click", () => {
    if (busy) return;
    busy = true;
    sound.sfx("type");
    void o.leaderboard!().finally(() => (busy = false));
  });
  const replay = tile("end-replay", octicon("sync"), "Rejouer");
  replay.addEventListener("click", () => {
    if (replay.getAttribute("aria-disabled") === "true") return;
    replay.setAttribute("aria-disabled", "true");
    sound.sfx("type");
    o.replay();
  });
  const side = h("div", { class: "end-side" }, o.challenge, h("div", { class: "end-tiles" }, rank, replay), homeTile({ href: "#/" }));
  // Le focus reste sur la page à l'ouverture : pas d'anneau sur « ‹ », et ↵ ne passe pas l'écran par accident
  const main = h("main", { class: "end-main", tabindex: "-1", autofocus: "" }, card, side);
  const el = h("dialog", { class: "end", "aria-label": `Fin de partie : ${grid.title}` }, bar, main) as HTMLDialogElement;

  const resolve = (i: number) => {
    const ok = dots[i].ok;
    rows[i].className = ok ? "ok" : "ko";
    rows[i].querySelector(".np-round")!.replaceWith(roundEl(ok ? "ok" : "ko"));
  };
  const run = (i: number) => {
    rows[i].className = "run";
    rows[i].querySelector(".np-round")!.replaceWith(roundEl("run"));
  };

  /** La commande est tapée : ↵ lance la grille suivante, sans voler le focus à qui s'est déjà déplacé. */
  const focusNext = () => {
    if (el.isConnected && (document.activeElement === main || document.activeElement === document.body) && !document.querySelector("dialog:modal, .ab-menu")) next?.el.focus({ preventScroll: true });
  };

  /** Le score est arrivé : record, version, annonce, puis la commande. */
  let landed = false;
  const land = (still: boolean) => {
    landed = true;
    score.textContent = fmtNumber(r.score);
    sound.sfx("ok", 0, 3);
    record?.classList.add("on");
    if (o.release) avatarVersion(bar, o.release.to);
    said.textContent = `${checksLabel(passed)}, ${fmtNumber(r.score)} ${unit}${o.newBest ? ", record" : ""}`;
    if (o.reveal) return o.reveal.land(el, still);
    const ms = next?.type(still) ?? 0;
    for (let t = 60; t < ms; t += 95) sound.sfx("type", t);
    window.setTimeout(focusNext, ms);
  };

  /** Montre tout de suite le résultat complet : sans animation, ou quand le joueur part revoir la grille. */
  const settle = () => {
    if (landed) return;
    dots.forEach((_, i) => resolve(i));
    count.textContent = `${passed}/3`;
    land(true);
  };

  const play = () => {
    if (reducedMotion()) return settle();
    const later = (ms: number, f: () => void) => window.setTimeout(() => !landed && el.isConnected && f(), ms);
    run(0);
    dots.forEach((d, i) =>
      later((i + 1) * STEP, () => {
        resolve(i);
        sound.sfx(d.ok ? "pt" : "miss", 0, d.ok ? 76 + i * 4 : 0);
        if (i + 1 < dots.length) run(i + 1);
        else count.textContent = `${passed}/3`;
      }),
    );
    later(dots.length * STEP + PAUSE, () => {
      sound.sfx("rise");
      const t0 = performance.now();
      const tick = (now: number) => {
        if (landed || !el.isConnected) return;
        const k = Math.min(1, (now - t0) / COUNT_MS);
        if (k < 1) {
          score.textContent = fmtNumber(r.score * (1 - (1 - k) ** 3));
          requestAnimationFrame(tick);
        } else land(false);
      };
      requestAnimationFrame(tick);
    });
  };

  return { el, play };
}
