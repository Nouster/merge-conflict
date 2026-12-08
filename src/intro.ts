// Page d'introduction : un conflit git se résout en grille de mots croisés (MERGE / GIT / CONFLICT),
// puis une pull request est validée. Environ 5 s, puis « Jouer → » ; une fois par visite, toujours passable.
import { h } from "./dom";
import { reducedMotion } from "./fx";
import { branchName } from "./profile";

const SEEN_KEY = "merge-conflict:intro-seen";

// Grille du logo : MERGE (ligne 0, colonnes 4-8), GIT (colonne 7), CONFLICT (ligne 2, colonnes 0-7)
const LOGO: { r: number; c: number; ch: string; from?: ["merge" | "conflict", number]; git?: boolean }[] = [
  ...[..."MERGE"].map((ch, i) => ({ r: 0, c: 4 + i, ch, from: ["merge", i] as ["merge", number], git: 4 + i === 7 })),
  { r: 1, c: 7, ch: "I", git: true },
  ...[..."CONFLICT"].map((ch, i) => ({ r: 2, c: i, ch, from: ["conflict", i] as ["conflict", number], git: i === 7 })),
];

/** L'intro se joue en arrivant sur l'accueil, une fois par visite, sauf « réduire les animations ». `?intro` la force. */
export function shouldPlayIntro(): boolean {
  const forced = new URLSearchParams(location.search).has("intro");
  if (forced) return true;
  if (reducedMotion()) return false;
  if (location.hash && location.hash !== "#/" && location.hash !== "#") return false;
  try {
    return !sessionStorage.getItem(SEEN_KEY);
  } catch {
    return true;
  }
}

export function playIntro() {
  try {
    sessionStorage.setItem(SEEN_KEY, "1");
  } catch {
    /* navigation privée */
  }
  const timers: number[] = [];
  const at = (ms: number, fn: () => void) => timers.push(window.setTimeout(fn, ms));

  // ── Mise en page selon la taille de l'écran
  const W = Math.min(620, window.innerWidth - 32);
  const gap = 3;
  const cs = Math.min(62, Math.floor((W - 8 * gap) / 9));
  const fs = Math.round(Math.max(16, Math.min(26, cs * 0.5)));
  const lh = Math.round(fs * 1.55);
  const areaH = Math.max(5 * lh, 3 * cs + 2 * gap);

  const word = (text: string, kind: "merge" | "conflict") =>
    h("span", { class: "iw", "data-word": kind }, ...[...text].map((ch) => h("span", { class: "ich" }, ch)));
  const lines = [
    h("div", { class: "il ours" }, "<<<<<<< HEAD"),
    h("div", { class: "il" }, word("Merge", "merge")),
    h("div", { class: "il sep" }, "======="),
    h("div", { class: "il" }, word("Conflict", "conflict")),
    h("div", { class: "il theirs" }, `>>>>>>> feature/${branchName()}`),
  ];
  lines.forEach((l, i) => (l.style.animationDelay = `${i * 110}ms`));
  const cursor = h("div", { class: "icursor" });
  const block = h("div", { class: "iblock" }, ...lines, cursor);

  const grid = h("div", { class: "igrid", "aria-label": "Merge, Git, Conflict" });
  grid.style.setProperty("--cs", `${cs}px`);
  const cells = LOGO.map((p, n) => {
    const letter = h("span", { class: "iletter" }, p.ch);
    const cell = h("div", { class: p.git ? "icell git" : "icell" }, letter);
    cell.style.gridRow = String(p.r + 1);
    cell.style.gridColumn = String(p.c + 1);
    cell.style.animationDelay = `${n * 25}ms`;
    grid.append(cell);
    return { ...p, cell, letter };
  });

  const area = h("div", { class: "iarea" }, block, grid);
  area.style.height = `${areaH}px`;
  area.style.setProperty("--fs", `${fs}px`);
  area.style.setProperty("--lh", `${lh}px`);

  const tagline = h("p", { class: "itag" }, "Des mots croisés pour développeurs");

  const check = (name: string) => {
    const row = h("div", { class: "icheck" }, h("span", { class: "istate" }, h("span", { class: "ispin" }), h("span", { class: "itick" }, "✓")), name);
    return row;
  };
  const checks = ["lint", "tests", "build"].map(check);
  const pill = h("span", { class: "ipill open" }, "Open");
  const approved = h("div", { class: "iapproved" }, "✓ Review approved · All checks have passed");
  const play = h("button", { class: "iplay", type: "button" }, "Jouer →");
  const card = h(
    "div",
    { class: "ipr" },
    h("div", { class: "iprhead" }, h("strong", {}, "feat: nouvelle partie ", h("span", { class: "muted" }, "#42")), pill),
    ...checks,
    approved,
    play,
  );

  const skip = h("button", { class: "iskip", type: "button" }, "Passer ›");
  const stage = h("div", { class: "istage" }, area, tagline, card);
  stage.style.width = `${W}px`;
  const overlay = h("div", { class: "intro", role: "dialog", "aria-label": "Introduction de Merge Conflict" }, stage, skip);
  document.body.append(overlay);
  document.documentElement.classList.add("intro-on");

  // ── Fin de l'intro (normale, passée, ou navigation vers une grille)
  let ended = false;
  const end = (fast = false) => {
    if (ended) return;
    ended = true;
    timers.forEach(clearTimeout);
    window.removeEventListener("keydown", onKey, true);
    window.removeEventListener("hashchange", onHash);
    overlay.classList.add(fast ? "leave-fast" : "leave");
    document.documentElement.classList.remove("intro-on");
    window.setTimeout(() => overlay.remove(), fast ? 250 : 450);
  };
  const onKey = (e: KeyboardEvent) => {
    e.preventDefault();
    e.stopPropagation();
    end(true);
  };
  const onHash = () => end(true);
  window.addEventListener("keydown", onKey, true);
  window.addEventListener("hashchange", onHash);
  overlay.addEventListener("click", () => end(true));
  skip.focus({ preventScroll: true });

  // ── 1. Le conflit se résout : le curseur supprime les marqueurs
  const rel = (el: Element) => {
    const a = block.getBoundingClientRect();
    const b = el.getBoundingClientRect();
    return { x: b.left - a.left, y: b.top - a.top, h: b.height };
  };
  [0, 2, 4].forEach((li, k) => {
    at(800 + k * 400, () => {
      const p = rel(lines[li]);
      cursor.style.transform = `translate(${p.x - 8}px, ${p.y + (p.h - fs - 6) / 2}px)`;
      cursor.classList.add("on");
    });
    at(900 + k * 400, () => lines[li].classList.add("del"));
  });
  at(1700, () => {
    cursor.classList.remove("on");
    grid.classList.add("show");
  });

  // ── 2. Les lettres volent du code vers la grille de mots croisés
  at(1850, () => {
    const glyphs = {
      merge: [...block.querySelectorAll('[data-word="merge"] .ich')],
      conflict: [...block.querySelectorAll('[data-word="conflict"] .ich')],
    };
    let k = 0;
    for (const p of cells) {
      if (!p.from) continue;
      const src = glyphs[p.from[0]][p.from[1]].getBoundingClientRect();
      const dst = p.letter.getBoundingClientRect();
      const s = src.height / dst.height;
      p.letter.style.transformOrigin = "0 0";
      p.letter.animate(
        [
          { transform: `translate(${src.left - dst.left}px, ${src.top - dst.top}px) scale(${s})`, color: "#e6edf3", opacity: 1 },
          { transform: "none", color: "#0d1117", opacity: 1 },
        ],
        { duration: 600, delay: k * 45, easing: "cubic-bezier(.5,0,.2,1.15)", fill: "backwards" },
      );
      p.letter.classList.add("in");
      k++;
    }
    block.classList.add("gone");
  });
  at(2550, () => cells.find((p) => p.r === 1)!.letter.classList.add("drop"));
  at(2650, () => cells.filter((p) => p.git && p.r !== 1).forEach((p) => p.cell.classList.add("cross")));
  at(2700, () => tagline.classList.add("show"));

  // ── 3. La pull request est validée
  at(2900, () => card.classList.add("show"));
  checks.forEach((c, i) => {
    at(3150 + i * 250, () => c.classList.add("run"));
    at(3500 + i * 250, () => c.classList.add("ok"));
  });
  at(4200, () => approved.classList.add("show"));
  at(4550, () => {
    pill.className = "ipill merged";
    pill.textContent = "Merged";
  });
  // L'intro attend « Jouer → » : ce geste autorise le son, la piste de l'accueil part aussitôt (#221).
  // Sans geste, les navigateurs (Safari iOS surtout) bloquent toute musique.
  at(4850, () => {
    play.classList.add("show");
    play.focus({ preventScroll: true });
  });
}
