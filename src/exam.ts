// #550 Un examen de promotion en cours : la grille fabriquée, sa règle, le chrono, la pause, la réussite ou le refus.
// Les règles et la fabrication des grilles sont dans examcore.ts ; le bouton ★, l'attente et la consigne dans examcard.ts.
import CODE from "../content/examens.json";
import { sound } from "./audio";
import { button } from "./button";
import { ALL_GRIDS, THEMES } from "./config";
import { clueHtml, h } from "./dom";
import { stepToPlay } from "./graph";
import { homeTile } from "./hometile";
import { EXAMS, EXAM_SAVE_VERSION, buildExam, codeSpans, nextAttempt, parseExamSave, refuse, retryNeed, startTime, type ExamGrid, type ExamNotion, type ExamRule, type ExamSave } from "./examcore";
import { badge, checkLine, examBranch, examDialog, examPause, examWait, waitBar } from "./examcard";
import { fillLayer, layerOf, urgency } from "./examtrackcore";
import { openFiche } from "./fiche";
import { vibrate } from "./fx";
import { Game } from "./game";
import { GRADES, gradeState, passExam, showPromotion } from "./grades";
import { fmtMmss, hash32, rng, shuffle } from "./gridgen";
import { isNotionFound } from "./notions";
import { octicon } from "./octicons";
import { CROSSFADE } from "./musiccore";
import { progressKey, type GameSave } from "./savecore";
import { clearGridSave, currentRefusals, examSaveId, getHead, loadGridSave, loadProgress, saveGridState, saveRefusals } from "./storage";
import { testGrade } from "./testmode";
import type { Grid } from "./types";
import { showWonWorld } from "./wonscreen";
import { wonAt } from "./setupkit";
import { afterExam, keepAfter } from "./examafter";
import { switchButton } from "./examnext";

/** Temps de voir la dernière erreur avant la carte de refus, et le dernier mot avant la carte de réussite (ms). */
const LOSE_WAIT = 1100;
const WIN_WAIT = 900;
const COUNT_STEP = 650;
/** Dernières secondes : le chrono passe au rouge et bat. */
const HOT = 10;

const themeColor = (id: string) => THEMES.find((t) => t.id === id)?.color ?? "#8b949e";
const plural = (n: number, word: string) => `${n} ${word}${n > 1 ? "s" : ""}`;

/** Les notions découvertes, toutes branches mêlées, avec leurs définitions et leurs extraits de code. */
function knownNotions(): ExamNotion[] {
  const all = testGrade() !== null; // mode test : un grade imposé n'a pas les notions qui vont avec
  const out = new Map<string, ExamNotion>();
  const spans = new Map<string, string[]>();
  for (const g of ALL_GRIDS)
    for (const w of [...g.words, { ...g.mystery, alt: undefined }]) {
      if (!all && !isNotionFound(g.theme, w.answer)) continue;
      const key = `${g.theme}/${w.answer}`;
      const n = out.get(key) ?? { answer: w.answer, theme: g.theme, clues: [], others: [], code: [] };
      n.clues.push(w.clue);
      n.others.push(...(w.alt ?? []));
      spans.set(key, [...(spans.get(key) ?? []), ...[w.clue, ...(w.alt ?? [])].flatMap(codeSpans)]);
      out.set(key, n);
    }
  // Un extrait qui irait à deux mots (« terraform ___ ») ne départage rien
  const owners = new Map<string, Set<string>>();
  for (const [key, list] of spans) for (const s of list) owners.set(s, (owners.get(s) ?? new Set()).add(key));
  for (const [key, n] of out) {
    const own = CODE.filter((c) => c.branche === n.theme && c.mot === n.answer).map((c) => c.code);
    const found = spans.get(key)!.filter((s) => owners.get(s)!.size === 1).sort((a, b) => b.length - a.length);
    n.code = [...own, ...found];
  }
  return [...out.values()];
}

/** Une grille neuve pour cette tentative. */
function makeGrid(rule: ExamRule): ExamGrid | null {
  return buildExam(rule, knownNotions(), hash32(`${Date.now()}#${Math.random()}`), [...new Set(ALL_GRIDS.flatMap((g) => g.words.map((w) => w.answer)))]);
}

export class ExamRun {
  readonly game: Game;
  private readonly rule: ExamRule;
  private readonly attempt: number;
  private readonly grid: ExamGrid;
  private readonly total: number;
  private found = 0;
  private errors = 0;
  /** Secondes restantes quand le chrono ne tourne pas ; `end` : l'instant où il finit, 0 à l'arrêt. */
  private left: number;
  private end = 0;
  private running = false;
  private timer = 0;
  private countTimer = 0;
  /** La fin est décidée (réussi ou refusé) : plus rien ne s'enregistre ; `closed` : l'écran est quitté. */
  private settled = false;
  private closed = false;
  private lastSec = -1;
  private baseline = "";
  private clock: HTMLElement;
  private ring: HTMLElement;
  private live = h("div", { class: "sr-only", "aria-live": "assertive" });

  constructor(private app: HTMLElement, private i: number, private save: ExamSave | null, grid: ExamGrid, private onSettled: () => void) {
    this.rule = EXAMS[i]!;
    this.attempt = nextAttempt(currentRefusals(), i);
    this.grid = grid;
    this.total = grid.words.length;
    const timed = this.rule.perWord > 0;
    this.left = startTime(this.rule, this.total);
    this.clock = timed ? h("span", { class: "hf-clock", role: "timer", "aria-label": "Chrono" }) : h("span", { class: "nav-s" }, "→ main");
    this.ring = h(
      "div",
      { class: "hf-ring", role: "img" },
      h("span", { html: '<svg viewBox="0 0 46 46" aria-hidden="true"><circle cx="23" cy="23" r="20" class="bg"/><circle cx="23" cy="23" r="20" class="fg" pathLength="100" stroke-dasharray="100" transform="rotate(-90 23 23)"/></svg>' }),
      h("span", { class: "hf-count" }),
    );
    const words = grid.words;
    const kind = this.rule.kind;
    const shown: Grid = {
      id: `exam-${i}`,
      theme: words[0].theme,
      level: 1,
      title: this.rule.name,
      width: grid.width,
      height: grid.height,
      mystery: { answer: "", clue: "", fact: "", cells: [] },
      words: words.map((w) => ({ ...w, fact: "", clue: w.blank ? "Pas de définition : sers-toi des croisements." : w.clue })),
    };
    this.game = new Game(shown, () => {}, {
      branch: examBranch(i),
      clock: this.clock,
      ring: this.ring,
      errorLimit: this.rule.errors,
      abort: () => this.lose("abandonné"),
      check: kind === "all" ? "all" : kind === "blind" || kind === "bug" ? "word" : "letter",
      // toujours le même ordre pour une grille : une reprise ne rebat pas les définitions
      order: kind === "arch" ? shuffle(words.map((_, k) => k), rng(hash32(words.map((w) => w.answer).join()))) : undefined,
      prefill: kind === "bug" ? words.map((w) => w.bad ?? "") : undefined,
      onWord: (ok) => this.onWord(ok),
      onSolved: () => this.solved(),
      onBack: () => (location.hash = "#/"),
    });
  }

  mount() {
    this.game.mount(this.app);
    const root = this.game.root;
    if (this.rule.kind === "arch") root.classList.add("exam-arch");
    if (this.rule.code) root.classList.add("exam-code");
    root.style.setProperty("--ex", GRADES[this.i].color);
    root.querySelector(".hud")!.prepend(h("span", { class: "stat hc exam-chip" }, h("span", { "aria-hidden": "true", html: octicon(this.rule.icon) }), this.rule.name));
    root.querySelector(".hc-err")!.append(h("span", { class: "exam-max" }, `/${this.rule.errors}`));
    this.app.append(this.live);
    const { save } = this;
    if (save && this.game.resumeFrom(save.game)) {
      this.found = this.game.solvedWords().length;
      this.errors = save.errors;
      if (this.rule.perWord) this.left = Math.min(this.left, save.left);
      this.baseline = this.key(this.game.snapshot());
    }
    this.paint();
    this.persist(); // la grille de cette tentative est fixée dès l'ouverture
    window.addEventListener("pagehide", this.persist);
    document.addEventListener("visibilitychange", this.onVisibility);
    sound.preloadExam();
    this.countdown();
  }

  /** Quitter l'écran avant la fin met l'examen en pause. */
  destroy() {
    this.persist();
    this.closed = true;
    window.removeEventListener("pagehide", this.persist);
    document.removeEventListener("visibilitychange", this.onVisibility);
    window.clearInterval(this.timer);
    window.clearInterval(this.countTimer);
    sound.stopExam(CROSSFADE);
    this.game.destroy();
    this.live.remove();
    document.querySelector(".exam-cd")?.remove();
  }

  // ── pause

  private key = (s: GameSave) => `${progressKey(s)}#${this.errors}`;

  private persist = () => {
    if (this.settled || this.closed) return;
    const s = this.game.snapshot();
    const key = this.key(s);
    const id = examSaveId(this.i);
    if (key === this.baseline) {
      // Rien joué depuis : jamais par-dessus une partie venue d'un autre appareil
      const stored = parseExamSave(loadGridSave(id));
      if (!stored || `${progressKey(stored.game as unknown as GameSave)}#${stored.errors}` !== key) return;
    }
    const save: ExamSave = {
      v: EXAM_SAVE_VERSION,
      attempt: this.attempt,
      grid: this.grid,
      game: s as unknown as Record<string, unknown>,
      found: this.found,
      errors: this.errors,
      left: this.rem(),
      elapsedMs: s.elapsedMs ?? 0,
    };
    saveGridState(id, save, key !== this.baseline);
    this.baseline = key;
  };

  /** Application mise en arrière-plan : le chrono s'arrête, comme avec ‹. */
  private onVisibility = () => {
    if (!document.hidden) return this.resumeClock();
    this.stopClock();
    this.persist();
  };

  // ── chrono

  private rem = () => (this.end ? Math.max(0, (this.end - Date.now()) / 1000) : this.left);

  private stopClock() {
    this.left = this.rem();
    this.end = 0;
  }

  private resumeClock() {
    if (this.running && !this.settled && !document.hidden && this.rule.perWord) this.end = Date.now() + this.left * 1000;
  }

  /** 3, 2, 1, puis la branche : le décompte avant le chrono. */
  private countdown() {
    this.game.freeze(true);
    const n = h("span", { class: "hf-cdn" });
    const el = h("div", { class: "hf-cd exam-cd", role: "status" }, n);
    this.app.append(el);
    const steps = ["3", "2", "1", examBranch(this.i)];
    const show = (k: number) => {
      n.textContent = steps[k];
      n.className = `hf-cdn k${k % 2}${k === 3 ? " go" : ""}`;
      sound.sfx(k === 3 ? "go" : "tick");
    };
    let k = 0;
    show(0);
    this.countTimer = window.setInterval(() => {
      if (++k < steps.length) return show(k);
      window.clearInterval(this.countTimer);
      el.remove();
      this.game.freeze(false);
      this.running = true;
      sound.startExam(this.music);
      if (!this.rule.perWord) return;
      this.resumeClock();
      this.timer = window.setInterval(() => this.tick(), 200);
      this.tick();
    }, COUNT_STEP);
  }

  private tick() {
    if (this.settled || !this.end) return;
    this.paint();
    const rem = this.rem();
    const sec = Math.ceil(rem);
    const hot = this.hotAt();
    if (sec !== this.lastSec && sec > 0 && sec <= hot && !sound.examPlaying) sound.sfx("beat");
    if (this.rule.kind !== "flow" && this.lastSec > hot && sec <= hot) this.live.textContent = `Plus que ${hot} secondes.`;
    this.lastSec = sec;
    if (rem <= 0) this.lose("temps écoulé");
  }

  private hotAt = () => (this.rule.kind === "flow" ? Math.floor(this.rule.perWord / 3) : HOT);

  /** #800 Ce que la musique suit : l'avancée (jamais le combo) et le chrono. */
  private music = () => ({
    layer: this.rule.kind === "all" ? fillLayer(...this.game.filling()) : layerOf(this.found, this.total),
    // « Flux tendu » serait toujours urgent : le pouls n'arrive qu'avec le chrono rouge
    h: !this.rule.perWord ? 0 : this.rule.kind === "flow" ? urgency(this.rem(), this.hotAt(), 0) : urgency(this.rem()),
  });

  private paint() {
    const full = startTime(this.rule, this.total);
    const rem = this.rem();
    this.ring.querySelector(".hf-count")!.textContent = `${this.found}/${this.total}`;
    this.ring.setAttribute("aria-label", `${this.found} mots sur ${this.total}`);
    this.ring.querySelector("circle.fg")!.setAttribute("stroke-dashoffset", (100 - (full ? rem / full : this.found / this.total) * 100).toFixed(1));
    if (!full) return;
    this.clock.textContent = fmtMmss(Math.ceil(rem));
    this.game.root.classList.toggle("hot", rem <= this.hotAt());
  }

  // ── déroulé

  private onWord(ok: boolean) {
    if (this.settled) return;
    if (ok) {
      this.found++;
      if (this.rule.kind === "flow") {
        this.left = this.rule.perWord;
        if (this.end) this.end = Date.now() + this.left * 1000;
      }
    } else {
      this.errors++;
      sound.examDip();
      vibrate(60);
      if (this.errors >= this.rule.errors) {
        // le refus est enregistré tout de suite ; la carte attend que l'erreur ait été vue
        this.settle(false);
        this.game.freeze(true);
        window.setTimeout(() => this.loseCard(plural(this.errors, "erreur")), LOSE_WAIT);
      }
    }
    this.paint();
    if (this.found < this.total) this.persist();
  }

  /** La fin est acquise avant toute animation : fermer l'application n'y change rien. */
  private settle(passed: boolean) {
    this.stopClock();
    this.settled = true;
    window.clearInterval(this.timer);
    if (passed) passExam(this.i);
    else {
      sound.stopExam(0); // refus : arrêt net, puis le son de l'échec
      saveRefusals(refuse(currentRefusals(), this.i, this.attempt));
      clearGridSave(examSaveId(this.i));
    }
    this.onSettled();
  }

  private solved() {
    if (this.settled) return;
    this.settle(true);
    window.setTimeout(() => this.winCard(), Math.max(WIN_WAIT, this.game.cascadeWait()));
  }

  private lose(why: string) {
    if (this.settled) return;
    this.settle(false);
    this.loseCard(why);
  }

  private stopGame() {
    this.game.stop();
    document.querySelector(".abort-msg")?.remove();
  }

  private winCard() {
    if (this.closed) return;
    sound.stopExam(0.85); // réussi : la musique s'efface avant la carte
    this.stopGame();
    const i = this.i, to = GRADES[i];
    sound.sfx("win");
    const go = button({
      model: "primary",
      text: `git tag v${i + 1}.0.0`,
      sub: to.name,
      label: `Devenir ${to.name}`,
      guard: true,
      onPress: () => {
        el.remove();
        // #690 Une grille attend : sans univers à montrer, la promotion y ramène (sinon c'est l'écran de l'univers)
        const next = wonAt(i) ? null : afterExam();
        if (!next) return showPromotion(GRADES[i - 1], to, "", { modal: true, onClose: () => showWonWorld(i, () => (location.hash = "#/")) });
        showPromotion(GRADES[i - 1], to, "", {
          modal: true,
          actions: (close) => {
            const go = switchButton(next, true);
            go.addEventListener("click", close);
            return [go, homeTile({ onPress: () => { close(); location.hash = "#/"; } })];
          },
        });
      },
    });
    const el = examDialog("merged", `Examen ${to.name} réussi`, go.el, [
      h("div", { class: "hf-prh" }, badge("merged", "git-merge", "Merged"), h("strong", { class: "hf-prt" }, `Examen ${to.name}`)),
      h("p", { class: "hf-prb" }, h("span", { style: `color: ${to.color}` }, examBranch(i)), " → main"),
      h(
        "div",
        { class: "hf-checks" },
        checkLine("c0", "check", `${this.total}/${this.total} mots`),
        checkLine("c1", "check", this.errors ? plural(this.errors, "erreur") : "aucune erreur"),
        checkLine("c2", "check", this.rule.name),
      ),
      go.el,
    ]);
  }

  private loseCard(why: string) {
    if (this.closed) return;
    const missed = this.game.missedWords();
    this.stopGame();
    const g = GRADES[this.i];
    sound.sfx("lose");
    // #690 La grille qui attendait, réussi ou raté ; #718 sinon celle que l'accueil mettrait en avant
    const next = afterExam() ?? stepToPlay(getHead(), loadProgress());
    if (next) keepAfter(next);
    const go = next ? switchButton(next, true) : null;
    const home = homeTile({ onPress: () => (location.hash = "#/") });
    const row = (w: { answer: string; theme: string }) =>
      h(
        "button",
        { class: "hf-pmr exam-w", type: "button", "aria-label": `git show ${w.answer} : voir la fiche`, onclick: () => openFiche(w.theme, w.answer, { force: true, exam: true }) },
        h("span", { class: "hf-dot", style: `--c: ${themeColor(w.theme)}`, "aria-hidden": "true" }),
        h("span", { class: "hf-pmc" }, h("span", { class: "exam-wt" }, h("b", {}, w.answer), h("span", { class: "gitshow" }, "git show")), h("span", { class: "muted", html: clueHtml(this.grid.words.find((x) => x.answer === w.answer)!.clue) })),
      );
    examDialog("reverted", `Examen ${g.name} refusé`, go ?? home, [
      h("div", { class: "hf-prh" }, badge("reverted", "x", "Changes requested"), h("strong", { class: "hf-prt" }, `Examen ${g.name}`)),
      h("p", { class: "hf-prb hf-ko" }, h("span", { "aria-hidden": "true", html: octicon("x") }), `${why} · ${this.found}/${this.total} mots`),
      missed.length ? h("div", { class: "hf-pm" }, h("h3", {}, "## À revoir"), ...missed.map(row)) : null,
      h("div", { class: "exam-again", style: `--c: ${g.color}` }, h("p", { class: "exam-left" }, `Nouvel essai dans ${retryNeed(this.i)} grilles`), waitBar(this.i)),
      go,
      home,
    ]);
  }
}

/** Lance ou reprend l'examen ouvert ; null s'il n'y en a pas (ou s'il faut encore finir des grilles). */
export function openExam(app: HTMLElement, onSettled: () => void): ExamRun | null {
  const { exam: i } = gradeState();
  if (!i || examWait(i)) return null;
  const save = examPause(i);
  const grid = save?.grid ?? makeGrid(EXAMS[i]!);
  if (!grid) return null;
  const run = new ExamRun(app, i, save, grid, onSettled);
  run.mount();
  return run;
}
