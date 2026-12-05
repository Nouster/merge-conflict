import { SCORE, TOKEN_COST, THEMES, rulesFor } from "./config";
import { clueHtml, escapeHtml, fakeHash, h, normalize } from "./dom";
import type { Dir, Grid, LevelRules, Result } from "./types";

type CellState = "empty" | "filled" | "correct" | "wrong" | "revealed";

interface Cell {
  key: string;
  r: number;
  c: number;
  answer: string;
  value: string;
  state: CellState;
  revealed: boolean;
  words: number[];
  mystery: number[]; // positions dans le mot mystère
  el: HTMLElement;
  letterEl: HTMLElement;
}

interface WordState {
  index: number;
  number: number;
  dir: Dir;
  answer: string;
  clue: string;
  fact: string;
  cells: string[];
  solved: boolean;
  pts: number;
  lastAttempt: string; // dernière proposition refusée : la revalider telle quelle ne compte pas une 2e erreur
  clueEl?: HTMLElement;
}

const k = (r: number, c: number) => `${r},${c}`;
const KEYBOARD = ["AZERTYUIOP", "QSDFGHJKLM", "WXCVBN⌫⏎"];

export class Game {
  private rules: LevelRules;
  private cells = new Map<string, Cell>();
  private words: WordState[] = [];
  private current = { word: 0, cell: "" };

  private score = 0;
  private streak = 0;
  private bestStreak = 0;
  private errors = 0;
  private tokens: number;
  private mysteryFound = false;
  private mysteryEarly = false;
  private finished = false;

  // éléments d'interface
  private root: HTMLElement;
  private stats!: { score: HTMLElement; combo: HTMLElement; tokens: HTMLElement; errors: HTMLElement };
  private clueBar!: HTMLElement;
  private slots: HTMLElement[] = [];
  private mysteryBox!: HTMLElement;
  private logList!: HTMLElement;
  private toast!: HTMLElement;
  private fact!: { box: HTMLElement; title: HTMLElement; text: HTMLElement };
  private logCount!: HTMLElement;
  private live!: HTMLElement;
  private tokenButtons: HTMLButtonElement[] = [];
  private validateBtn!: HTMLButtonElement;
  private onKey = (e: KeyboardEvent) => this.handleKey(e);

  constructor(
    private grid: Grid,
    private onFinish: (r: Result) => void,
  ) {
    this.rules = rulesFor(grid.level);
    this.tokens = this.rules.tokens;
    this.root = h("div", { class: "game" });
    this.build();
  }

  mount(parent: HTMLElement) {
    parent.replaceChildren(this.root);
    document.addEventListener("keydown", this.onKey);
    this.selectWord(0);
  }

  destroy() {
    document.removeEventListener("keydown", this.onKey);
  }

  // ───────────────────────────── construction de l'interface

  private build() {
    const g = this.grid;
    const theme = THEMES.find((t) => t.id === g.theme);

    // Cases
    g.words.forEach((w, i) => {
      const ws: WordState = { index: i, number: w.number, dir: w.dir, answer: w.answer, clue: w.clue, fact: w.fact, cells: [], solved: false, lastAttempt: "", pts: 0 };
      for (let j = 0; j < w.answer.length; j++) {
        const r = w.row + (w.dir === "down" ? j : 0);
        const c = w.col + (w.dir === "across" ? j : 0);
        const key = k(r, c);
        let cell = this.cells.get(key);
        if (!cell) {
          const letterEl = h("span", { class: "letter" });
          const el = h("div", { class: "cell", role: "gridcell", "data-r": r, "data-c": c }, letterEl);
          el.style.gridRow = String(r + 1);
          el.style.gridColumn = String(c + 1);
          cell = { key, r, c, answer: w.answer[j], value: "", state: "empty", revealed: false, words: [], mystery: [], el, letterEl };
          el.addEventListener("click", () => this.clickCell(key));
          this.cells.set(key, cell);
        }
        cell.words.push(i);
        ws.cells.push(key);
      }
      this.words.push(ws);
    });
    g.mystery.cells.forEach(([r, c], i) => this.cells.get(k(r, c))!.mystery.push(i));

    const board = h("div", { class: "grid", role: "grid", "aria-label": `Grille ${g.title}` });
    board.style.setProperty("--cols", String(g.width));
    board.style.setProperty("--rows", String(g.height));
    const numbered = new Set<string>();
    for (const w of this.words) {
      const first = this.cells.get(w.cells[0])!;
      if (!numbered.has(first.key)) {
        first.el.prepend(h("span", { class: "num" }, String(w.number)));
        numbered.add(first.key);
      }
    }
    for (const cell of this.cells.values()) {
      if (cell.mystery.length) {
        cell.el.classList.add("is-mystery");
        cell.el.append(h("span", { class: "mnum" }, cell.mystery.map((m) => m + 1).join(",")));
      }
      board.append(cell.el);
    }

    // Barre du haut
    this.stats = {
      score: h("strong", {}, "0"),
      combo: h("strong", {}, "×1"),
      tokens: h("strong", {}, ""),
      errors: h("strong", {}, "0"),
    };
    const top = h(
      "header",
      { class: "topbar" },
      h("a", { href: "#/", class: "back", "aria-label": "Retour à l'accueil" }, "←"),
      h("div", { class: "branch" }, h("span", { class: "muted" }, "branche "), `${theme?.branch ?? g.theme}/niveau-${g.level}`),
      h(
        "div",
        { class: "stats" },
        h("span", { class: "stat" }, h("span", { class: "muted" }, "score "), this.stats.score),
        h("span", { class: "stat combo" }, h("span", { class: "muted wide-only" }, "combo "), this.stats.combo),
        h("span", { class: "stat", title: "Jetons de debug" }, h("span", { class: "muted wide-only" }, "jetons "), this.stats.tokens),
        h("span", { class: "stat" }, h("span", { class: "muted" }, "erreurs "), this.stats.errors),
      ),
      h(
        "button",
        { class: "logbtn", title: "Voir le git log : toutes les anecdotes des mots trouvés", onclick: () => this.showLog() },
        h("span", { class: "wide-only" }, "git "),
        "log ",
        (this.logCount = h("span", { class: "badge" }, "0")),
      ),
    );

    // Définition courante
    this.clueBar = h("p", { class: "clue-text" });
    const clueNav = h(
      "div",
      { class: "cluebar" },
      h("button", { class: "icon", "aria-label": "Définition précédente", onclick: () => this.nextWord(-1) }, "‹"),
      this.clueBar,
      h("button", { class: "icon", "aria-label": "Définition suivante", onclick: () => this.nextWord(1) }, "›"),
    );

    // Mot mystère
    this.slots = [...g.mystery.answer].map((_, i) => h("span", { class: "slot", "data-n": String(i + 1) }));
    const guessInput = h("input", { type: "text", class: "guess", placeholder: "Ta proposition", autocomplete: "off", autocapitalize: "characters", spellcheck: "false", "aria-label": "Proposition pour le merge final" });
    const guessForm = h(
      "form",
      { class: "guess-form" },
      guessInput,
      h("button", { type: "submit", class: "btn primary" }, "Valider"),
    );
    guessForm.addEventListener("submit", (e) => {
      e.preventDefault();
      this.guessMystery(guessInput.value);
      guessInput.value = "";
    });
    this.mysteryBox = h(
      "section",
      { class: "mystery" },
      h("div", { class: "mystery-head" }, h("span", { class: "tag" }, "merge final"), h("span", { class: "mystery-clue", html: clueHtml(g.mystery.clue) })),
      h("div", { class: "slots" }, ...this.slots),
      guessForm,
      h("p", { class: "hint muted" }, "Les cases dorées forment le mot, dans l'ordre de leurs petits numéros. Personne ne te le donnera : propose-le toi-même. Plus la grille est vide quand tu le trouves, plus le bonus est gros, et la grille n'est terminée qu'une fois le merge final trouvé."),
    );

    // Outils
    const tool = (label: string, cost: number, fn: () => void, hint: string) => {
      const b = h("button", { class: "btn tool", title: hint, onclick: fn }, label, h("span", { class: "cost" }, `◆${cost}`));
      this.tokenButtons.push(b);
      b.dataset.cost = String(cost);
      return b;
    };
    const tools = h(
      "div",
      { class: "tools" },
      tool("Révéler la lettre", TOKEN_COST.letter, () => this.revealLetter(), "Affiche la bonne lettre dans la case sélectionnée"),
      tool("Vérifier le mot", TOKEN_COST.check, () => this.checkCurrent(), "Montre les lettres justes et fausses du mot sélectionné, sans compter d'erreur"),
      tool("Révéler le mot", TOKEN_COST.word, () => this.revealWord(), "Remplit le mot sélectionné (il ne rapporte aucun point)"),
      (this.validateBtn =
        this.rules.check === "merge"
          ? h("button", { class: "btn primary merge", onclick: () => this.validate(), title: "Vérifie tous les mots complets (Entrée)" }, "git merge")
          : h("button", { class: "btn primary validate", onclick: () => this.validate(), title: "Valide le mot sélectionné (Entrée)" }, "Valider le mot ⏎")),
    );

    // Clavier à l'écran (écrans tactiles)
    const keyboard = h(
      "div",
      { class: "keyboard", "aria-hidden": "true" },
      ...KEYBOARD.map((row) =>
        h(
          "div",
          { class: "krow" },
          ...[...row].map((ch) =>
            ch === "⏎"
              ? h("button", { class: "key enter", tabindex: "-1", onclick: () => this.validate() }, this.rules.check === "merge" ? "merge" : "Valider")
              : h("button", { class: ch === "⌫" ? "key wide" : "key", tabindex: "-1", onclick: () => (ch === "⌫" ? this.backspace() : this.type(ch)) }, ch),
          ),
        ),
      ),
    );

    // Définitions
    const list = (dir: Dir, label: string) =>
      h(
        "div",
        { class: "clue-list" },
        h("h3", {}, label),
        h(
          "ol",
          {},
          ...this.words
            .filter((w) => w.dir === dir)
            .map((w) => {
              const li = h("li", { onclick: () => (w.solved ? this.showFact(w) : this.selectWord(w.index)) }, h("span", { class: "n" }, String(w.number)), h("span", { html: clueHtml(w.clue) }));
              w.clueEl = li;
              return li;
            }),
        ),
      );

    this.logList = h("ol", { class: "log" }, h("li", { class: "muted empty" }, "Aucun commit pour l'instant."));
    this.toast = h("div", { class: "toast", role: "status", hidden: true, onclick: () => (this.toast.hidden = true) });
    const factTitle = h("p", { class: "fact-title" });
    const factText = h("p", { class: "fact-text" });
    const factBox = h(
      "section",
      { class: "factcard empty", "aria-live": "polite" },
      h("button", { class: "icon close", "aria-label": "Fermer l'anecdote", onclick: () => this.closeFact() }, "×"),
      factTitle,
      factText,
    );
    this.fact = { box: factBox, title: factTitle, text: factText };
    this.closeFact();
    this.live = h("div", { class: "sr-only", "aria-live": "polite" });

    this.root.append(
      top,
      h(
        "div",
        { class: "layout" },
        h("section", { class: "board" }, clueNav, h("div", { class: "grid-wrap" }, board), factBox, h("div", { class: "dock" }, tools, this.toast), keyboard, this.mysteryBox),
        h(
          "aside",
          { class: "side" },
          h("p", { class: "rules muted" }, h("strong", {}, `${this.rules.name} · ${g.title}. `), this.rules.summary),
          list("across", "Horizontal →"),
          list("down", "Vertical ↓"),
          h("div", { class: "log-wrap", id: "git-log" }, h("h3", {}, "git log"), this.logList),
        ),
      ),
      this.live,
    );
    this.refreshStats();
  }

  // ───────────────────────────── sélection et saisie

  private clickCell(key: string) {
    const cell = this.cells.get(key)!;
    const cur = this.words[this.current.word];
    if (this.current.cell === key && cell.words.length > 1) {
      // Deuxième clic sur la même case : on change de sens
      const other = cell.words.find((i) => i !== cur.index)!;
      this.current.word = other;
    } else if (!cell.words.includes(cur.index)) {
      this.current.word = cell.words.find((i) => !this.words[i].solved) ?? cell.words[0];
    }
    this.current.cell = key;
    this.paintSelection();
    // Toucher un mot déjà validé rouvre son anecdote
    const chosen = this.words[this.current.word];
    if (chosen.solved) this.showFact(chosen);
  }

  private selectWord(i: number, cellKey?: string) {
    const w = this.words[i];
    this.current.word = i;
    this.current.cell = cellKey ?? w.cells.find((c) => !this.isLocked(c) && !this.cells.get(c)!.value) ?? w.cells.find((c) => !this.isLocked(c)) ?? w.cells[0];
    this.paintSelection();
  }

  private nextWord(step: number) {
    const n = this.words.length;
    for (let s = 1; s <= n; s++) {
      const i = (this.current.word + step * s + n * n) % n;
      if (!this.words[i].solved) return this.selectWord(i);
    }
  }

  private paintSelection() {
    const w = this.words[this.current.word];
    for (const cell of this.cells.values()) {
      cell.el.classList.toggle("in-word", w.cells.includes(cell.key));
      cell.el.classList.toggle("selected", cell.key === this.current.cell);
    }
    for (const word of this.words) word.clueEl?.classList.toggle("active", word.index === w.index);
    this.clueBar.innerHTML = `<span class="n">${w.number}${w.dir === "across" ? "→" : "↓"}</span> ${clueHtml(w.clue)}`;
    this.refreshValidate();
    // On fait défiler la liste des définitions seulement quand elle a sa propre barre de défilement (écran large),
    // jamais la page entière : sur mobile la grille doit rester visible.
    const side = w.clueEl?.closest<HTMLElement>(".side");
    if (side && w.clueEl && side.scrollHeight > side.clientHeight + 1) {
      const top = w.clueEl.getBoundingClientRect().top - side.getBoundingClientRect().top + side.scrollTop;
      if (top < side.scrollTop || top + w.clueEl.offsetHeight > side.scrollTop + side.clientHeight)
        side.scrollTop = top - side.clientHeight / 3;
    }
  }

  private isLocked(key: string) {
    const cell = this.cells.get(key)!;
    return cell.revealed || cell.words.some((i) => this.words[i].solved);
  }

  private step(delta: number) {
    const w = this.words[this.current.word];
    const pos = w.cells.indexOf(this.current.cell);
    const p = pos + delta;
    if (p >= 0 && p < w.cells.length) this.current.cell = w.cells[p];
    this.paintSelection();
  }

  private handleKey(e: KeyboardEvent) {
    if (this.finished) return;
    const t = e.target as HTMLElement;
    if (t && (t.tagName === "INPUT" || t.tagName === "TEXTAREA")) return;
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    const key = e.key;
    if (key === "Backspace" || key === "Delete") {
      e.preventDefault();
      this.backspace();
    } else if (key === "Tab") {
      e.preventDefault();
      this.nextWord(e.shiftKey ? -1 : 1);
    } else if (key === " ") {
      e.preventDefault();
      this.clickCell(this.current.cell);
    } else if (key.startsWith("Arrow")) {
      e.preventDefault();
      this.arrow(key);
    } else if (key === "Enter") {
      e.preventDefault();
      this.validate();
    } else if (key.length === 1) {
      const ch = normalize(key);
      if (ch.length === 1) {
        e.preventDefault();
        this.type(ch);
      }
    }
  }

  private arrow(key: string) {
    const cur = this.cells.get(this.current.cell)!;
    const [dr, dc] = key === "ArrowUp" ? [-1, 0] : key === "ArrowDown" ? [1, 0] : key === "ArrowLeft" ? [0, -1] : [0, 1];
    const dir: Dir = dr ? "down" : "across";
    let r = cur.r + dr, c = cur.c + dc;
    while (r >= 0 && c >= 0 && r < this.grid.height && c < this.grid.width) {
      const next = this.cells.get(k(r, c));
      if (next) {
        const wi = next.words.find((i) => this.words[i].dir === dir) ?? next.words[0];
        this.current = { word: wi, cell: next.key };
        return this.paintSelection();
      }
      r += dr; c += dc;
    }
  }

  private type(ch: string) {
    if (this.finished) return;
    if (this.words[this.current.word].solved) {
      // Mot déjà validé : on accepte qu'on retape ses lettres, sinon on passe au mot suivant
      if (this.cells.get(this.current.cell)!.value === ch) return this.step(1);
      this.nextWord(1);
    }
    let key = this.current.cell;
    if (this.isLocked(key)) {
      // Case déjà validée : si on retape sa lettre, on avance ; sinon on écrit dans la prochaine case libre du mot
      if (this.cells.get(key)!.value === ch) return this.step(1);
      const w = this.words[this.current.word];
      const free = w.cells.slice(w.cells.indexOf(key) + 1).find((c) => !this.isLocked(c));
      if (!free) return;
      key = this.current.cell = free;
    }
    const cell = this.cells.get(key)!;
    // Aucune vérification à la frappe : une faute se corrige librement, seule la validation compte
    cell.value = ch;
    cell.state = "filled";
    this.paintCell(cell);
    const before = this.current.word;
    this.afterChange(cell);
    if (!this.finished && this.current.word === before) this.step(1);
  }

  private backspace() {
    const key = this.current.cell;
    const cell = this.cells.get(key)!;
    if (!this.isLocked(key) && cell.value) this.clearCell(cell);
    else {
      this.step(-1);
      const prev = this.cells.get(this.current.cell)!;
      if (!this.isLocked(prev.key)) this.clearCell(prev);
    }
    this.paintMystery();
    this.refreshValidate();
  }

  private clearCell(cell: Cell) {
    cell.value = "";
    cell.state = "empty";
    this.paintCell(cell);
  }

  private paintCell(cell: Cell) {
    cell.letterEl.textContent = cell.value;
    cell.el.classList.remove("filled", "correct", "wrong", "revealed");
    if (cell.state !== "empty") cell.el.classList.add(cell.state);
    cell.el.classList.toggle("locked", this.isLocked(cell.key));
    cell.el.setAttribute("aria-label", cell.value ? `Lettre ${cell.value}` : "Case vide");
  }

  private afterChange(_cell: Cell) {
    this.paintMystery();
    this.refreshValidate();
    if (this.rules.check === "merge" && [...this.cells.values()].every((c) => c.value)) {
      this.say("Grille remplie : lance « git merge » pour vérifier.");
    }
  }

  private isFull(w: WordState) {
    return w.cells.every((c) => this.cells.get(c)!.value);
  }

  /** Le bouton de validation s'allume quand le mot sélectionné est complet. */
  private refreshValidate() {
    if (!this.validateBtn) return;
    const ready =
      this.rules.check === "merge"
        ? this.words.some((w) => !w.solved && this.isFull(w))
        : !this.words[this.current.word].solved && this.isFull(this.words[this.current.word]);
    this.validateBtn.classList.toggle("ready", ready);
    this.root.querySelector(".key.enter")?.classList.toggle("ready", ready);
  }

  /** Validation explicite (bouton ou Entrée) : c'est le seul moment où une erreur peut être comptée. */
  private validate() {
    if (this.finished) return;
    if (this.rules.check === "merge") return this.merge();
    const w = this.words[this.current.word];
    if (w.solved) return this.showToast("Ce mot est déjà validé.");
    const cells = w.cells.map((c) => this.cells.get(c)!);
    const missing = cells.filter((c) => !c.value).length;
    if (missing) return this.showToast(`Complète le mot avant de valider (${missing} lettre${missing > 1 ? "s" : ""} manquante${missing > 1 ? "s" : ""}).`);
    const attempt = cells.map((c) => c.value).join("");
    if (attempt === w.answer) return this.solve(w);
    if (attempt === w.lastAttempt) return this.showToast("Tu as déjà proposé ce mot : modifie-le avant de revalider.");
    w.lastAttempt = attempt;
    const label = `${w.number}${w.dir === "across" ? "→" : "↓"}`;
    if (this.rules.check === "letter") {
      // Niveau 1 : on montre les lettres fausses
      let wrong = 0;
      for (const c of cells) {
        if (this.isLocked(c.key)) continue;
        c.state = c.value === c.answer ? "correct" : "wrong";
        if (c.state === "wrong") wrong++;
        this.paintCell(c);
      }
      this.addError();
      this.flash(w, `Conflit sur ${label} : ${wrong} lettre${wrong > 1 ? "s" : ""} en rouge à corriger.`);
    } else {
      // Niveau 2 : on dit seulement que le mot est faux
      this.addError(SCORE.wordError);
      this.flash(w, `Conflit sur ${label} : ce mot n'est pas le bon. −${SCORE.wordError}.`);
    }
  }

  // ───────────────────────────── score, erreurs et résolution

  private addError(penalty = 0) {
    this.errors++;
    this.streak = 0;
    this.score -= penalty;
    this.refreshStats();
  }

  private solve(w: WordState, mode: "normal" | "revealed" = "normal") {
    w.solved = true;
    const anyRevealed = w.cells.some((c) => this.cells.get(c)!.revealed);
    let pts = 0;
    if (mode === "revealed") {
      this.streak = 0;
    } else {
      const base = SCORE.wordBase + SCORE.perLetter * w.answer.length;
      if (anyRevealed) {
        this.streak = 0;
        pts = Math.round(base / 2);
      } else {
        this.streak++;
        this.bestStreak = Math.max(this.bestStreak, this.streak);
        pts = Math.round(base * this.multiplier());
      }
    }
    this.score += pts;
    for (const key of w.cells) {
      const c = this.cells.get(key)!;
      c.value = c.answer;
      if (c.state !== "revealed") c.state = "correct";
      this.paintCell(c);
    }
    w.clueEl?.classList.add("done");
    this.commit(w, pts);
    this.refreshStats();
    this.paintMystery();

    if (this.words.every((x) => x.solved)) {
      if (this.mysteryFound) this.finish();
      else this.askMystery();
    } else if (!this.finished && this.words[this.current.word].solved) {
      this.nextWord(1);
    }
  }

  private multiplier() {
    return SCORE.combo[Math.min(this.streak, SCORE.combo.length - 1)];
  }

  private commit(w: WordState, pts: number) {
    this.logList.querySelector(".empty")?.remove();
    const theme = THEMES.find((t) => t.id === this.grid.theme)?.short.toLowerCase() ?? this.grid.theme;
    const li = h(
      "li",
      {},
      h(
        "div",
        { class: "commit" },
        h("span", { class: "hash" }, fakeHash()),
        h("span", {}, `feat(${theme}): ${w.answer}`),
        h("span", { class: pts ? "pts" : "pts zero" }, pts ? `+${pts}` : "+0"),
      ),
      h("p", { class: "fact" }, w.fact),
    );
    li.addEventListener("click", () => this.showFact(w));
    this.logList.prepend(li);
    this.logCount.textContent = String(this.words.filter((x) => x.solved).length);
    w.pts = pts;
    const combo = this.streak >= 2 ? ` · combo ×${this.multiplier()}` : "";
    this.showFact(w, combo);
    this.say(`${w.answer} trouvé.`);
  }

  private flash(w: WordState, msg: string) {
    for (const key of w.cells) {
      const el = this.cells.get(key)!.el;
      el.classList.remove("shake");
      void el.offsetWidth;
      el.classList.add("shake");
    }
    this.showToast(`<span class="danger">${msg}</span>`);
    this.say(msg);
  }

  // ───────────────────────────── jetons de debug

  private spend(cost: number): boolean {
    if (this.finished) return false;
    if (this.tokens < cost) {
      this.showToast(`<span class="danger">Plus assez de jetons de debug.</span>`);
      return false;
    }
    this.tokens -= cost;
    this.refreshStats();
    return true;
  }

  private revealLetter() {
    const cell = this.cells.get(this.current.cell)!;
    if (this.isLocked(cell.key)) return this.showToast("Cette case est déjà validée : sélectionne-en une autre.");
    if (!this.spend(TOKEN_COST.letter)) return;
    cell.value = cell.answer;
    cell.revealed = true;
    cell.state = "revealed";
    this.paintCell(cell);
    const before = this.current.word;
    this.afterChange(cell);
    if (!this.finished && this.current.word === before) this.step(1);
  }

  private checkCurrent() {
    const w = this.words[this.current.word];
    if (w.solved) return this.showToast("Ce mot est déjà validé.");
    const filled = w.cells.map((c) => this.cells.get(c)!).filter((c) => c.value && !c.revealed);
    if (!filled.length) return this.showToast("Remplis au moins une lettre avant de vérifier.");
    if (!this.spend(TOKEN_COST.check)) return;
    let wrong = 0;
    for (const c of filled) {
      c.state = c.value === c.answer ? "correct" : "wrong";
      if (c.state === "wrong") wrong++;
      this.paintCell(c);
    }
    this.showToast(wrong ? `<span class="danger">${wrong} lettre${wrong > 1 ? "s" : ""} en conflit.</span>` : "Aucune erreur dans ce que tu as tapé.");
  }

  private revealWord() {
    const w = this.words[this.current.word];
    if (w.solved) return this.showToast("Ce mot est déjà validé.");
    if (!this.spend(TOKEN_COST.word)) return;
    for (const key of w.cells) {
      const c = this.cells.get(key)!;
      if (c.value !== c.answer) {
        c.value = c.answer;
        c.revealed = true;
        c.state = "revealed";
      }
    }
    this.solve(w, "revealed");
  }

  // ───────────────────────────── niveau 3 : git merge

  private merge() {
    if (this.finished) return;
    const candidates = this.words.filter((w) => !w.solved && w.cells.every((c) => this.cells.get(c)!.value));
    if (!candidates.length) return this.showToast("Rien à merger : complète au moins un mot.");
    const ok = candidates.filter((w) => w.cells.map((c) => this.cells.get(c)!.value).join("") === w.answer);
    const bad = candidates.filter((w) => !ok.includes(w));
    // Les conflits d'abord : ils cassent le combo avant que les bons mots ne comptent
    for (const w of bad) {
      this.addError(SCORE.mergeConflict);
      for (const key of w.cells) {
        const c = this.cells.get(key)!;
        if (!this.isLocked(key)) c.state = "wrong";
        this.paintCell(c);
      }
    }
    for (const w of ok) if (!w.solved) this.solve(w);
    if (bad.length && !this.finished) {
      const list = bad.map((w) => `${w.number}${w.dir === "across" ? "→" : "↓"}`).join(", ");
      this.flash(bad[0], `CONFLICT (content) : ${bad.length} mot${bad.length > 1 ? "s" : ""} en conflit (${list}). −${SCORE.mergeConflict} chacun.`);
      for (const w of bad.slice(1)) for (const key of w.cells) this.cells.get(key)!.el.classList.add("shake");
    }
  }

  // ───────────────────────────── merge final (mot mystère)

  /** Les emplacements restent vides tant que le joueur n'a pas trouvé le mot : c'est à lui de le reconstituer. */
  private paintMystery() {
    const answer = this.grid.mystery.answer;
    this.slots.forEach((slot, i) => {
      slot.textContent = this.mysteryFound ? answer[i] : "";
      slot.classList.toggle("on", this.mysteryFound);
    });
    this.mysteryBox.classList.toggle("found", this.mysteryFound);
  }

  /** Grille finie sans merge final : on le demande au joueur, sans jamais donner la réponse. */
  private askMystery() {
    this.mysteryBox.classList.add("pending");
    this.showToast("Grille terminée ! Il reste le <strong>merge final</strong> : relis les cases dorées dans l'ordre des numéros.");
    this.say("Grille terminée. Propose le merge final.");
    this.mysteryBox.scrollIntoView({ behavior: "smooth", block: "center" });
    // Sur ordinateur on place directement le curseur dans le champ ; sur mobile on évite d'ouvrir le clavier sans prévenir
    if (!matchMedia("(pointer: coarse)").matches) this.mysteryBox.querySelector<HTMLInputElement>(".guess")?.focus({ preventScroll: true });
  }

  private guessMystery(raw: string) {
    if (this.finished) return;
    if (this.mysteryFound) return this.showToast("Merge final déjà trouvé : termine la grille !");
    const guess = normalize(raw);
    if (!guess) return;
    if (guess === this.grid.mystery.answer) {
      const total = this.cells.size;
      const open = [...this.cells.values()].filter((c) => !this.isLocked(c.key)).length;
      const bonus = SCORE.mysteryBase + Math.round(SCORE.mysteryEarlyMax * (open / total));
      const gridDone = this.words.every((w) => w.solved);
      this.score += bonus;
      this.mysteryFound = true;
      this.mysteryEarly = !gridDone;
      this.mysteryBox.classList.remove("pending");
      this.paintMystery();
      this.refreshStats();
      this.setFact(`Merge final : ${this.grid.mystery.answer} · +${bonus}`, this.grid.mystery.fact);
      this.say(`Merge final trouvé, bonus ${bonus}.`);
      this.mysteryBox.querySelector("form")?.setAttribute("hidden", "");
      if (gridDone) this.finish();
    } else {
      this.score -= SCORE.mysteryWrong;
      this.refreshStats();
      this.showToast(`<span class="danger">${guess} : merge refusé. −${SCORE.mysteryWrong}.</span>`);
      this.mysteryBox.classList.remove("shake");
      void this.mysteryBox.offsetWidth;
      this.mysteryBox.classList.add("shake");
    }
  }

  // ───────────────────────────── fin de partie

  private finish() {
    if (this.finished) return;
    this.finished = true;
    this.score += this.tokens * SCORE.tokenLeft;
    this.score = Math.max(0, this.score);
    this.refreshStats();
    const stars = 1 + (this.errors <= 2 ? 1 : 0) + (this.mysteryEarly ? 1 : 0);
    setTimeout(
      () => this.onFinish({ score: this.score, stars, errors: this.errors, tokensLeft: this.tokens, mysteryEarly: this.mysteryEarly }),
      900,
    );
  }

  // ───────────────────────────── affichage

  private refreshStats() {
    this.stats.score.textContent = String(this.score);
    this.stats.combo.textContent = `×${this.multiplier()}`;
    this.stats.combo.parentElement!.classList.toggle("hot", this.streak >= 2);
    this.stats.tokens.textContent = "◆".repeat(this.tokens) + "◇".repeat(this.rules.tokens - this.tokens) || "—";
    this.stats.errors.textContent = String(this.errors);
    for (const b of this.tokenButtons) b.disabled = this.finished || Number(b.dataset.cost) > this.tokens;
  }

  // ───────────────────────────── « Le savais-tu ? »
  // La carte reste affichée jusqu'à ce que le joueur la ferme ou qu'un autre mot soit trouvé.

  private showFact(w: WordState, extra = "") {
    this.setFact(`${w.answer} · ${w.pts ? `+${w.pts}` : "+0"}${extra}`, w.fact);
  }

  private setFact(title: string, text: string) {
    this.fact.title.innerHTML = `<span class="tag">Le savais-tu ?</span> ${escapeHtml(title)}`;
    this.fact.text.textContent = text;
    this.fact.box.classList.remove("empty");
  }

  private closeFact() {
    this.fact.box.classList.add("empty");
    this.fact.title.innerHTML = `<span class="tag">Le savais-tu ?</span>`;
    this.fact.text.textContent = this.words.some((w) => w.solved)
      ? "Touche un mot validé (dans la grille ou la liste) pour relire son anecdote."
      : "Trouve un mot pour débloquer son anecdote.";
  }

  private showLog() {
    const wrap = this.root.querySelector<HTMLElement>("#git-log");
    if (!wrap) return;
    wrap.scrollIntoView({ behavior: "smooth", block: "start" });
    wrap.classList.remove("flash");
    void wrap.offsetWidth;
    wrap.classList.add("flash");
  }

  private toastTimer = 0;
  private showToast(html: string) {
    this.toast.innerHTML = html;
    this.toast.hidden = false;
    clearTimeout(this.toastTimer);
    this.toastTimer = window.setTimeout(() => (this.toast.hidden = true), 6000);
  }

  private say(msg: string) {
    this.live.textContent = msg;
  }
}
