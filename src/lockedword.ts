// Mot verrouillé (docs/mot-verrouille.md) : un mot en conflit, à écrire seulement quand les mots qui le croisent sont trouvés.
// Le déroulé et les refus ; le dessin est dans lockfx.ts, le choix du mot dans lockcore.ts.
import { sound } from "./audio";
import { button } from "./button";
import { h } from "./dom";
import { STEP, reducedMotion, vibrate, type FxLayer } from "./fx";
import { ADVANCE_MS, FADE_MS, FILL_MS, LockFx } from "./lockfx";
import { LOCK_WORLDS, type LockWorld } from "./lockworlds";
import { active } from "./setupkit";
import type { Dir, GridLock } from "./types";

interface LockWord {
  index: number;
  dir: Dir;
  cells: string[];
  solved: boolean;
  clueEl?: HTMLElement;
}
interface LockCell {
  key: string;
  mystery: number[];
  el: HTMLElement;
  letterEl: HTMLElement;
}
/** Cadre rouge et repères du conflit. */
export interface ConflictMarks {
  frame: HTMLElement;
  ours: HTMLElement;
  theirs: HTMLElement;
}
export interface LockHost {
  root: HTMLElement;
  fx: FxLayer;
  cells: Map<string, LockCell>;
  words: LockWord[];
  clueBar: HTMLElement;
  /** Grille 5 : le souffle traverse toute la grille. */
  wide: boolean;
  current(): { word: number; cell: string };
  isLocked(cell: string): boolean;
  /** « 3→ » */
  label(w: LockWord): string;
  select(index: number): void;
  say(msg: string): void;
  /** Place le cadre et les repères autour du mot. */
  placeMarks(w: LockWord, marks: ConflictMarks): void;
  /** Le clavier fixé en bas de l'écran (téléphone), sinon null. */
  typing(): HTMLElement | null;
  scroller(): HTMLElement | Window;
}

/** Une couleur par mot clé, la même sur ses cases et sur son bouton. */
const KEY_CLASSES = ["lw-a", "lw-b", "lw-c"];
/** La barre avance un peu après le début de l'étape de la pipeline sur le croisement (ms). */
const CROSS_LAG = 120;
const SCROLL_MS = 280;
/** Air gardé autour du mot pour ses repères (px), et déplacement trop petit pour valoir un défilement. */
const MARK_ROOM = 26, MIN_SCROLL = 20;
/** Fin du souffle dans la plus grande grille. */
const RIPPLE_MS = 1600;
const JOIN_MS = 380, DONE_MS = 560, DONE_STILL_MS = 900;
const PLAYER_EVENTS = ["pointerdown", "touchstart", "wheel", "keydown"];

const list = (items: string[]) => (items.length > 1 ? `${items.slice(0, -1).join(", ")} et ${items[items.length - 1]}` : items.join(""));

export class LockedWord {
  readonly word: LockWord;
  private keys: LockWord[];
  private fx: LockFx;
  private marks: ConflictMarks;
  /** L'univers de la puce Cascade branchée. */
  private world: LockWorld;
  private clue: HTMLElement;
  private clueHtml: string;
  /** Mots clés dont la barre a déjà tenu compte. */
  private shown = 0;
  /** La barre et le cadre ont quitté l'écran, ou sont en train. */
  private over = false;
  /** Fin de l'avancée en cours : la suivante l'attend. */
  private busyUntil = 0;
  private timers = new Set<number>();
  private releaseView?: () => void;

  constructor(private g: LockHost, lock: GridLock) {
    this.word = g.words[lock.word];
    this.keys = lock.keys.map((i) => g.words[i]);
    const uni = active("cascade");
    this.world = LOCK_WORLDS[uni];
    this.fx = new LockFx(g.root, this.keys.length, g.wide, this.world);
    this.fx.plate.dataset.world = uni;
    this.marks = {
      frame: h("div", { class: "cf-frame" }),
      ours: h("span", { class: "cf-mark ours" }, "<<<<<<< HEAD"),
      theirs: h("span", { class: "cf-mark theirs" }, ">>>>>>> main"),
    };
    g.fx.el.prepend(this.fx.plate, ...this.markEls());
    this.clue = this.word.clueEl!.querySelector<HTMLElement>("span:not(.n)")!;
    this.clueHtml = this.clue.innerHTML;
    this.clue.textContent = "verrouillé";
    this.clue.classList.add("lw-clue");
    if (!reducedMotion()) this.fx.appear(this.markEls());
  }

  private markEls() {
    return [this.marks.frame, this.marks.ours, this.marks.theirs];
  }

  private cellEls() {
    return this.word.cells.map((k) => this.g.cells.get(k)!.el);
  }

  private crossing(key: LockWord) {
    return key.cells.findIndex((c) => this.word.cells.includes(c));
  }

  /** Ce mot est encore verrouillé. */
  closed(w: LockWord) {
    return w === this.word && !w.solved && !this.keys.every((key) => key.solved);
  }

  // ───────────────────────────── affichage

  /** La grille a changé de taille. */
  layout() {
    if (this.over) return;
    const b = this.g.fx.union(this.cellEls()), pad = 4;
    this.fx.layout({ left: b.left - pad, top: b.top - pad, right: b.right + pad, bottom: b.bottom + pad }, this.cellEls().map((el) => this.g.fx.rel(el)));
    this.g.placeMarks(this.word, this.marks);
    // Un objet plus haut que le mot (barre de titre) : le cadre et HEAD montent avec lui
    const lift = (this.world.head ?? 0) * this.unit(), { frame, ours } = this.marks;
    if (!lift) return;
    frame.style.top = `${parseFloat(frame.style.top) - lift}px`;
    frame.style.height = `${parseFloat(frame.style.height) + lift}px`;
    ours.style.top = `${Math.max(0, parseFloat(ours.style.top) - lift)}px`;
  }

  private unit() {
    const r = this.g.fx.rel(this.cellEls()[0]);
    return r.right - r.left;
  }

  private note(text?: string) {
    if (text) this.fx.note(text, this.g.fx.el);
  }

  /** Les lettres et la case active, recopiées sur la barre. */
  paint() {
    if (this.over) return;
    const { word, cell } = this.g.current();
    this.fx.paint(
      this.word.cells.map((k) => {
        const c = this.g.cells.get(k)!;
        return {
          letter: c.letterEl.textContent ?? "",
          num: c.el.querySelector(".num")?.textContent ?? "",
          ok: this.g.isLocked(k),
          on: k === cell && word !== this.word.index,
          gold: c.mystery.length > 0,
        };
      }),
    );
  }

  /** Mot sélectionné : ses mots clés se colorent et la barre d'indice y mène. Vrai si elle a remplacé l'indice. */
  select(w: LockWord): boolean {
    this.paint();
    const closed = this.closed(w);
    for (const c of this.g.cells.values()) {
      const at = closed ? this.keys.findIndex((key) => !key.solved && key.cells.includes(c.key)) : -1;
      KEY_CLASSES.forEach((cls, i) => c.el.classList.toggle(cls, i === at));
    }
    if (!closed) return false;
    const three = this.keys.length > 2;
    this.g.clueBar.replaceChildren(
      h("span", { class: "n" }, this.g.label(w)),
      h("span", { class: `lw-say${three ? " three" : ""}` }, h("span", { class: "long" }, "Conflit : trouve"), three ? h("span", { class: "short" }, "Trouve") : null),
      h("span", { class: "lw-keys" }, ...this.keys.map((key, i) => this.keyButton(key, i))),
    );
    return true;
  }

  private keyButton(key: LockWord, i: number) {
    const name = this.g.label(key);
    const { el } = button({
      model: "secondary",
      text: key.solved ? `${name} ✓` : name,
      label: `Aller au mot clé ${name}${key.solved ? " ✓ trouvé" : ""}`,
      onPress: () => this.g.select(key.index),
    });
    el.classList.add("lw-key", key.solved ? "ok" : KEY_CLASSES[i]);
    return el;
  }

  /** Partie reprise : l'avancement se déduit des mots clés trouvés, sans animation. */
  resume() {
    if (!this.closed(this.word)) return this.cut();
    this.shown = this.keys.filter((key) => key.solved).length;
    this.fx.set(this.shown);
    this.paint();
  }

  // ───────────────────────────── déroulé

  /** On touche au mot verrouillé : il résiste et montre ses mots clés, sans rien coûter. */
  refuse() {
    sound.sfx("err");
    vibrate(30);
    if (!reducedMotion()) {
      this.fx.shiver(this.markEls());
      this.g.clueBar.querySelectorAll(".lw-key:not(.ok)").forEach((el) => el.animate([{ transform: "none" }, { transform: "scale(1.14)" }, { transform: "none" }], 320));
    }
    this.note(this.world.notes?.refuse);
    this.g.say(`Mot en conflit. Trouve d'abord ${list(this.keys.filter((key) => !key.solved).map((key) => this.g.label(key)))}.`);
  }

  /** Message pour le lecteur d'écran après le mot clé `w`. */
  private news() {
    const left = this.keys.filter((key) => !key.solved).length, name = this.g.label(this.word);
    return left ? `Le conflit ${name} avance : encore ${left} mot${left > 1 ? "s" : ""} à trouver.` : `Conflit résolu : le mot ${name} est libre.`;
  }

  /**
   * Un mot vient d'être trouvé. Si c'est un mot clé, le jeu avance tout de suite ; la barre suit quand la pipeline du mot
   * (`piped`) passe sur le croisement. Renvoie l'annonce à lire, ou rien.
   */
  found(w: LockWord, piped: boolean): string | undefined {
    if (this.over || !this.keys.includes(w)) return undefined;
    const last = !this.closed(this.word);
    if (last) this.showClue();
    const still = reducedMotion(), lead = this.reveal(still);
    if (still) {
      const release = this.releaseView;
      this.step(true);
      this.later(ADVANCE_MS, () => release?.());
      return this.news();
    }
    const now = performance.now();
    const start = Math.max(now + (piped ? this.crossing(w) * STEP : 0) + CROSS_LAG, now + lead, this.busyUntil);
    this.busyUntil = start + ADVANCE_MS + 20;
    const release = this.releaseView;
    this.later(start - now, () => this.step(false));
    this.later(start - now + (last ? FILL_MS + this.world.freeMs : ADVANCE_MS) + 40, () => release?.());
    return this.news();
  }

  private step(still: boolean) {
    const rank = this.shown++, total = this.keys.length, last = this.shown === total;
    sound.sfx("lktear", 0, total > 2 ? rank : rank * 2); // à deux mots clés : le 1er et le 3e motif
    vibrate([35, 25, 15]);
    if (!last) this.note(this.world.notes?.steps[rank]);
    if (still) {
      this.fx.set(this.shown);
      if (last) this.free(true);
    } else if (last) {
      this.fx.fill();
      this.later(FILL_MS, () => this.free(false));
    } else this.fx.advance(this.markEls());
  }

  private free(still: boolean) {
    sound.sfx("lkblow");
    vibrate([60, 30, 90]);
    if (still) this.fx.fade(this.markEls());
    else {
      const cells = this.cellEls();
      this.fx.burst(this.marks, cells, [...this.g.cells.values()].map((c) => c.el).filter((el) => !cells.includes(el)));
    }
    this.later(still ? FADE_MS : this.world.freeMs, () => {
      this.over = true;
      this.markEls().forEach((el) => el.remove());
    });
    this.later(RIPPLE_MS, () => this.cut()); // les cases les plus loin ont fini de sauter
  }

  private showClue() {
    this.clue.innerHTML = this.clueHtml;
    this.clue.classList.remove("lw-clue");
  }

  /** La barre et le cadre s'en vont tout de suite, animations comprises. */
  cut() {
    this.over = true;
    this.showClue();
    this.clear();
    this.fx.stop();
    this.markEls().forEach((el) => el.remove());
  }

  /** Le mot libéré est trouvé (sa pipeline dure `end` ms) : HEAD et main se rejoignent au milieu, puis « ✓ resolved ». */
  join(end: number) {
    this.cut();
    const b = this.g.fx.union(this.cellEls()), across = this.word.dir === "across";
    const put = (el: HTMLElement) => {
      this.g.fx.el.append(el);
      const wrap = this.g.fx.el;
      el.style.left = `${Math.max(0, Math.min(wrap.clientWidth - el.offsetWidth, (b.left + b.right - el.offsetWidth) / 2))}px`;
      el.style.top = `${(b.top + b.bottom - el.offsetHeight) / 2}px`;
      return el;
    };
    const still = reducedMotion();
    const done = () => {
      const tag = put(h("span", { class: "lw-done" }, "✓ resolved"));
      if (!still)
        tag.animate([{ opacity: 0, transform: "scale(.5)" }, { opacity: 1, transform: "scale(1.18)", offset: 0.2 }, { opacity: 1, transform: "none", offset: 0.36 }, { opacity: 1, transform: "none", offset: 0.8 }, { opacity: 0, transform: "none" }], { duration: DONE_MS, fill: "both" });
      this.later(still ? DONE_STILL_MS : DONE_MS, () => tag.remove());
    };
    if (still) return done();
    this.later(Math.max(0, end - JOIN_MS), () => {
      const ends = [put(h("span", { class: "cf-mark ours lw-join" }, "<<<<<<< HEAD")), put(h("span", { class: "cf-mark theirs lw-join" }, ">>>>>>> main"))];
      ends.forEach((el, i) => {
        const room = across ? Math.max((b.right - b.left - el.offsetWidth) / 2, el.offsetWidth * 0.6) : Math.max((b.bottom - b.top - el.offsetHeight) / 2, 20);
        const from = `translate${across ? "X" : "Y"}(${i ? room : -room}px)`;
        el.animate([{ opacity: 0, transform: from }, { opacity: 1, transform: from, offset: 0.3, easing: "cubic-bezier(.6,0,.9,.5)" }, { opacity: 1, transform: "none" }], { duration: JOIN_MS, fill: "both" });
      });
      this.later(JOIN_MS, () => {
        ends.forEach((el) => el.remove());
        sound.sfx("lkjoin");
        vibrate(20);
        done();
      });
    });
  }

  // ───────────────────────────── vue

  /** Vrai pendant l'animation d'une barre ramenée à l'écran : la vue ne revient pas d'elle-même sur la case active. */
  get holdsView() {
    return this.releaseView !== undefined;
  }

  /**
   * Barre coupée ou cachée : un seul défilement doux, du minimum nécessaire. Renvoie sa durée (ms).
   * Au moindre geste, le joueur reprend la main ; aucun retour n'est programmé.
   */
  private reveal(still: boolean): number {
    this.releaseView?.();
    const cells = this.cellEls().map((el) => el.getBoundingClientRect()), typing = this.g.typing();
    const cluebar = this.g.root.querySelector<HTMLElement>(".cluebar")!;
    const stuck = !typing && getComputedStyle(cluebar).position === "sticky" ? cluebar.getBoundingClientRect().bottom : 0;
    const top = Math.max(0, this.g.root.querySelector(".topbar")?.getBoundingClientRect().bottom ?? 0, stuck) + MARK_ROOM;
    const bottom = (typing?.getBoundingClientRect().top ?? innerHeight) - MARK_ROOM;
    const first = Math.min(...cells.map((r) => r.top)), end = Math.max(...cells.map((r) => r.bottom));
    const move = end - first > bottom - top ? (first + end - top - bottom) / 2 : first < top ? first - top : end > bottom ? end - bottom : 0;
    if (Math.abs(move) < MIN_SCROLL) return 0; // seuls les repères touchent le bord

    let stopped = false;
    const release = () => {
      stopped = true;
      PLAYER_EVENTS.forEach((e) => removeEventListener(e, release, true));
      if (this.releaseView === release) this.releaseView = undefined;
    };
    PLAYER_EVENTS.forEach((e) => addEventListener(e, release, { capture: true, passive: true }));
    this.releaseView = release;
    const box = this.g.scroller();
    if (still) {
      box.scrollBy({ top: move, behavior: "instant" });
      return 0;
    }
    const start = performance.now();
    let seen = 0;
    const tick = () => {
      if (stopped) return;
      const k = Math.min(1, (performance.now() - start) / SCROLL_MS);
      const at = Math.round(move * (k < 0.5 ? 2 * k * k : 1 - 2 * (1 - k) ** 2));
      box.scrollBy({ top: at - seen, behavior: "instant" });
      seen = at;
      if (k < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
    return SCROLL_MS + 40;
  }

  // ───────────────────────────── fin

  private later(ms: number, fn: () => void) {
    const id = window.setTimeout(() => {
      this.timers.delete(id);
      fn();
    }, ms);
    this.timers.add(id);
  }

  private clear() {
    this.timers.forEach((id) => window.clearTimeout(id));
    this.timers.clear();
    this.releaseView?.();
  }

  destroy() {
    this.clear();
    this.fx.stop();
  }
}
