import { closeOnBack } from "./backclose";
import { fmtMult } from "./scorecore";
import { colorAt } from "./branchcolor";
import { langBadge } from "./lang";
import { showLangHint } from "./langhint";
import { chevron } from "./chevron";
import { testFlag } from "./testmode";
import type { GridMetrics } from "./metrics";
import { abortButton } from "./abortbutton";
import { pipeline } from "./pipeline";
import { Cascade } from "./cascade";
import { button } from "./button";
import { almostDone, arrivalPitch, cherryPick, giftsFor, type DepBoard, type Pick } from "./depcore";
import { DROP_MS, drop, frameWord } from "./dropfx";
import { pickHoles } from "./holecore";
import { END_MS, LAND_MS, depShot, type DepShot } from "./depfx";
import { goldHit } from "./goldfx";
import { active } from "./setupkit";
import type { DuelHud } from "./duel";
import { COMBO_MAX_STREAK, COMBO_TIERS, SCORE, TOKEN_COST, THEMES, rulesFor } from "./config";
import { clueHtml, escapeHtml, h, normalize } from "./dom";
import { addCommit, factHtml } from "./gitlog";
import { trackFor } from "./musiccore";
import { reservedTokens, takeBonusTokens } from "./defis";
import { sound } from "./audio";
import { muteButton } from "./mute";
import { circuit, emblem } from "./circuit";
import { TECHNOS } from "./dailycore";
import { badge, crash, decrypt } from "./univers";
import { avatarButton, capsule, closeProfileMenu, helpItem, type MenuItem } from "./appbar";
import { closeCompare, isCompareOpen, openCompare } from "./confusion";
import { closeBubble, isBubbleOpen, showBubble } from "./tips";
import { unlockNotion } from "./notions";
import { loadWordHistory, recordWord } from "./wordhistory";
import { wordKey } from "./wordhistorycore";
import { checkPromotion } from "./grades";
import { closeFiche, ficheData, ficheExists, isFicheOpen, openFiche } from "./fiche";
import { FxLayer, RUN, STEP, goldStep, reducedMotion, vibrate } from "./fx";
import { cascadePoints, wordBase, guessGain } from "./scorecore";
import { comboIcon } from "./combofx";
import { keyFx } from "./wonfx";
import { HIT_AT, flyPoints, mergeFinale } from "./pointsfx";
import { eraseAt, gapWord, nextGap } from "./gapcore";
import { openPrCard } from "./prcard";
import { fmtNumber } from "./runcore";
import type { Dir, Grid, LevelRules, Result } from "./types";
import { playerName } from "./profile";
import { DebugGauge, burst, floatText, gemIcon, gemRow, paintGems, playDisc, replay } from "./debuggauge";
import { GOAL, TOKEN_CAP, TOKEN_POINTS, openingTokens, roadToToken, seriesStep, tokenRoom } from "./tokencore";
import { DebugMenu } from "./debugmenu";
import { comboTip, errorsTip, ruleTip, scoreTip, tokensTip, type ErrorRule, type HudTip } from "./hudtipcore";
import { maxErrors } from "./endcore";
import { SAVE_VERSION, parseSave, progressKey, restarted, worthSaving, type GameSave } from "./savecore";
import { clearGridSave, debugHintSeen, loadGridSave, markDebugHint, saveGridState } from "./storage";
import { checksOf } from "./checkcore";
import { octicon } from "./octicons";

/** Après l'accroche du fantôme (3 s) et un court blanc. */
const DUEL_NOTE_MS = 3250;
/** Relance : balayage de la grille, puis durée de l'effacement d'une case (ms). */
const RESTART_SWEEP_MS = 520, RESTART_CELL_MS = 260;
const KEPT_MS = 2200;
const DAILY_SHAPES = { web: "curves", server: "tables", system: "chips" } as const;
const themeColor = (id: string) => THEMES.find((t) => t.id === id)?.color ?? "#8b949e";
const themeShort = (id: string) => THEMES.find((t) => t.id === id)?.short ?? id;

type CellState = "empty" | "filled" | "correct" | "wrong" | "revealed";

/** Icône de pull request (ouverte ou mergée), comme sur GitHub. */
interface Cell {
  key: string;
  r: number;
  c: number;
  answer: string;
  value: string;
  state: CellState;
  revealed: boolean;
  /** #449 Case jaune remplie par le merge final : verrouillée, sans pénalité sur les mots. */
  golden?: boolean;
  /** #585 Lettre offerte par un cherry-pick : verrouillée, cerclée d'or, sans pénalité. */
  gift?: boolean;
  /** #652 Lettre posée au départ (mot à trous) : verrouillée, sans pénalité ni effet sur le merge final. */
  given?: boolean;
  words: number[];
  mystery: number[]; // positions dans le mot mystère
  el: HTMLElement;
  letterEl: HTMLElement;
}

/** Cadre rouge et repères du conflit. */
interface ConflictMarks {
  frame: HTMLElement;
  ours: HTMLElement;
  theirs: HTMLElement;
}

interface WordState {
  index: number;
  /** Branche du mot : celle de la grille, ou la sienne dans un examen, où les mots viennent de plusieurs branches. */
  theme: string;
  number: number;
  dir: Dir;
  answer: string;
  clue: string;
  fact: string;
  cells: string[];
  solved: boolean;
  pts: number;
  lastAttempt: string; // dernière proposition refusée : la revalider telle quelle ne compte pas une 2e erreur
  /** #176 Un debug a servi sur ce mot (lettre révélée, linter) et ses erreurs, pour l'historique par mot. */
  tokenUsed?: boolean;
  wordErrors?: number;
  /** #206 Paire « Ne pas confondre » du mot, et sa bulle déjà montrée dans cette partie. */
  confusion?: { with: string; hint: string };
  confusionShown?: boolean;
  clueEl?: HTMLElement;
  /** Mot refusé : marqueurs de conflit git affichés autour de lui jusqu'à sa résolution (#95). */
  conflict?: ConflictMarks & { pill: HTMLElement };
}

const k = (r: number, c: number) => `${r},${c}`;

/** #174 Ce qui se passe en partie, pour le tutoriel git init et les bulles « hint: » des vraies parties. */
export type GameEvent =
  | { type: "lint" }
  | { type: "start"; level: number }
  | { type: "solved"; index: number; revealed: boolean }
  | { type: "conflict" }
  | { type: "tier"; mult: number }
  | { type: "reveal" }
  | { type: "debug" }
  | { type: "merge" }
  | { type: "allSolved" }
  | { type: "mystery" };

/** Éléments de l'interface qu'une bulle peut désigner. */
export type Anchor = "commit" | "gauge" | "tokens" | "tool" | "mystery" | "board" | "cluebar" | "word" | "keyboard" | "topbar" | "cascade";

export interface GameOptions {
  onEvent?: (e: GameEvent) => void;
  /** Tutoriel : nom de branche affiché, debugs de départ. */
  branch?: string;
  tokens?: number;
  /** Boutons ajoutés à la barre du haut (git help, Passer). */
  topExtra?: (HTMLElement | null)[];
  /** #273 Grille normale du joueur : elle est gardée quand on la quitte avant la fin, et reprise à la réouverture. */
  resume?: boolean;
  /** #652 #655 Lettres posées à l'ouverture et lettres offertes à chaque mot (ni tutoriel, ni examen). */
  aids?: boolean;
  /** #512 Tutoriel : partie guidée, la sélection passe seule au mot suivant après un commit. */
  autoNext?: boolean;
  /** #818 git init : un mot dont la 1re lettre est déjà en place se tape en entier ou sans elle. */
  fromStart?: boolean;
  /** #349 Duel par lien : les pistes « toi » et fantôme au-dessus de la grille. */
  duel?: DuelHud;
  /** #805 Première partie d'une grille de branche : ce qui se compte (anonyme). */
  metrics?: GridMetrics;
  /** « git merge --abort » relance la grille sur place : rouvre la même grille à neuf. Absent : il ramène à l'accueil. */
  restart?: () => void;
  /** #748 Grille du jour (nom et couleur de sa techno) : mêmes règles et même barre qu'une grille normale, mais retour à la page Daily. */
  daily?: { name: string; color: string };
}

/** #550 Examen de promotion : la même grille, avec un chrono tenu par exam.ts, sans points ni debugs, et sa propre règle. */
export interface ExamHooks {
  /** Chrono affiché dans la barre du haut et anneau autour du compteur de mots, dans la barre de définition. */
  clock: HTMLElement;
  ring: HTMLElement;
  /** exam/… */
  branch: string;
  /** Mot validé (`ok`) ou erreur au commit. */
  onWord: (ok: boolean, index: number) => void;
  onSolved: () => void;
  /** Retour à l'accueil demandé (flèche). */
  onBack: () => void;
  /** #813 La règle, en première pastille de la barre du haut : icône, nom et consigne au toucher. */
  rule: { icon: Parameters<typeof octicon>[0]; name: string; say: string };
  /** L'examen est refusé à cette erreur. */
  errorLimit: number;
  /** « git merge --abort » maintenu : l'examen est refusé. */
  abort: () => void;
  /** Ce que dit le commit : les lettres fausses, juste ou faux, ou toute la grille d'un coup. */
  check: "letter" | "word" | "all";
  /** « Plan perdu » : ordre des définitions (indices des mots), nommées A, B, C… et plus reliées aux cases. */
  order?: number[];
  /** « Copie à corriger » : ce qui est écrit à la place de chaque mot (vide : le mot est juste). */
  prefill?: string[];
}
/** Dernière lettre posée : le temps de la voir avant que les mots restants se valident seuls (ms). */
const CLOSE_OUT_MS = 600;
/** #655 Cherry-pick d'un mot : départ après la validation (ms) et vitesse ; la lettre se pose vers 1,5 s. */
const CHERRY_AT = 500, CHERRY_SPEED = 1.6;
/** #671 Bulles de la jauge des debugs, puis écart entre deux ◆ qui éclatent en fin de grille (ms). */
const NEAR_BUBBLE_MS = 2000, EARN_BUBBLE_MS = 2400, CASH_AT_MS = 750, CASH_STEP_MS = 460;
/** #443 Scanner du linter : écart entre deux lettres, et durée des couleurs vives (ms, comme lint-ok et lint-ko dans style.css). */
const LINT_STEP = 130;
const LINT_HOLD = 2600;
const LINT_CLASSES = ["fx-lint", "lint-ok", "lint-ko"];
const KEYBOARD = ["AZERTYUIOP", "QSDFGHJKLM", "⌫WXCVBN⏎"]; // effacer à gauche, valider à droite : impossible de les confondre

export class Game {
  private rules: LevelRules;
  private cells = new Map<string, Cell>();
  private words: WordState[] = [];
  private current = { word: 0, cell: "" };
  /** #653 Paire de mots gardée dans le sélecteur de sens après un toucher ; tout autre changement de sélection l'oublie. */
  private sensePair: { words: number[]; word: number } | null = null;

  private score = 0;
  private streak = 0;
  private bestStreak = 0;
  private errors = 0;
  private tokens: number;
  /** #128 Mots validés d'affilée au palier maximal, depuis la dernière récompense de série. */
  private topRun = 0;
  /** #671 Le ◆ de la grille est la récompense de ce lot de mots. */
  private seriesPaid = false;
  private gems = new DebugGauge();
  /** ◆ gardés déjà changés en points par l'animation de fin de grille. */
  private cashed = 0;
  private mysteryFound = false;
  /** Bonus du merge final, rappelé sur le bandeau « Deployed to production » (#142). */
  private mysteryBonus = 0;
  private mysteryEarly = false;
  /** #347 Chronomètre de la partie (reprise comprise), heure du merge final et de chaque mot trouvé. */
  private startedAt = performance.now();
  private elapsedBase = 0;
  private mysteryMs?: number;
  private wordTimesMs: number[] = [];
  private finished = false;
  /** #173 Saisie bloquée (compte à rebours, carte ouverte). */
  private frozen = false;

  // éléments d'interface
  readonly root: HTMLElement;
  private stats!: { score: HTMLElement; combo: HTMLElement; tokens: HTMLElement; errors: HTMLElement };
  private clueBar!: HTMLElement;
  /** Jauge du combo (#127) : une chaîne de commits sous la définition. */
  private gauge!: { root: HTMLElement; dots: HTMLElement[]; tier: HTMLElement; msg: HTMLElement };
  // Saisie du merge final avec le clavier du jeu (#457), puis sa carte jouée par-dessus la grille
  private merging = false;
  private releaseBack?: () => void;
  /** #732 Lettres tapées par case du mot final, case active et dernier mot refusé. */
  private typed: string[] = [];
  private activeGap = 0;
  private refusedGuess = "";
  private seenGain: number = SCORE.mysteryGuess;
  /** #723 La pull request attend l'appui du joueur (gardé avec la partie). */
  private prPending = false;
  private prClose?: () => void;
  private pausedAt?: number;
  private mergeBar!: HTMLElement;
  private mergeSlots: HTMLElement[] = [];
  private mergeSlotsBox!: HTMLElement;
  private mergeErr!: HTMLElement;
  private pushBar!: HTMLButtonElement;
  private mergeChip: HTMLButtonElement | null = null;
  private keyboard!: HTMLElement;
  /** #619 ▾ / ▴ à côté de « merge final » : ranger ou sortir le clavier (écran tactile). */
  private foldBtn: HTMLButtonElement | null = null;
  /** #619 Barre du haut sur une ligne (téléphone, grille ordinaire) et sa ligne pipeline. */
  private pipe: ReturnType<typeof pipeline> | null = null;
  /** Bon merge final : la saisie attend la fin de la fête et la fermeture de la carte. */
  private cardPending = false;
  private showEnd: (() => void) | null = null;
  private reviewBar?: HTMLElement;
  private onResult?: () => void;
  private logList!: HTMLElement;
  /** #605 Téléphone : le git log s'ouvre depuis le bloc du bas, dans un panneau. */
  private readonly touch = matchMedia("(pointer: coarse)").matches;
  private logSheet?: HTMLDialogElement;
  private logOpen?: HTMLButtonElement;
  private glowTimer = 0;
  private toast!: HTMLElement;
  private fact!: { box: HTMLElement; title: HTMLElement; text: HTMLElement; more: HTMLButtonElement; mot: string; theme: string };
  private logCount!: HTMLElement;
  private subCount!: HTMLElement;
  private circuit?: ReturnType<typeof circuit>; // #463 absent en examen
  private cascade?: Cascade; // #481 absente sans grille
  private topObserver?: ResizeObserver;
  private hudPrev = { score: 0, errors: 0 };
  private live!: HTMLElement;
  /** #443 Bouton « Debug ◆ » et son panneau d'aides (lettre, linter, mot). */
  private debug!: DebugMenu;
  private typing!: HTMLElement;
  private typingObserver?: ResizeObserver;
  private conflictObserver?: ResizeObserver;
  private validateBtn!: HTMLButtonElement;
  private fx!: FxLayer;
  private shownScore = 0;
  private scoreAnim = 0;
  /** #449 Points déjà comptés dans le score, mais encore en vol vers la pastille. */
  private inFlight = 0;
  /** #449 Merge final en cours d'animation : rien ne fait défiler la page avant la fin. */
  private celebrating = false;
  private pendingReveal?: HTMLElement;
  private finaleLayer?: HTMLElement;
  private prevStreak = 0;
  /** La PR du merge final dans sa carte : ouverte quand la grille est validée, ou au push si le merge final est trouvé tôt. */
  private onKey = (e: KeyboardEvent) => this.handleKey(e);

  constructor(
    private grid: Grid,
    private onFinish: (r: Result) => void,
    private exam?: ExamHooks,
    private opts: GameOptions = {},
  ) {
    const rules = rulesFor(grid.level);
    // Examen : ni points ni debugs, et sa propre vérification
    this.rules = opts.tokens !== undefined ? { ...rules, tokens: opts.tokens } : rules;
    if (exam) this.rules = { ...this.rules, tokens: 0, check: exam.check === "letter" ? "letter" : "word", penalty: 0 };
    this.tokens = this.rules.tokens;
    this.root = h("div", { class: exam ? "game exam" : opts.daily ? "game daily" : "game" });
    this.build();
    this.placeHoles();
  }

  /** #652 Pose les lettres de départ ; après une reprise, les remet (elles ne sont pas dans la sauvegarde). */
  private placeHoles() {
    if (!this.opts.aids) return;
    for (const key of pickHoles(this.grid).cells) {
      const c = this.cells.get(key)!;
      c.given = true;
      if (this.isAcquired(key)) continue;
      c.value = c.answer;
      c.state = "correct";
      this.paintCell(c);
    }
  }

  mount(parent: HTMLElement) {
    parent.replaceChildren(this.root);
    document.addEventListener("keydown", this.onKey);
    document.addEventListener("pointerup", this.onOutside);
    this.selectWord(0);
    // #273 Fermer l'onglet ou recharger garde aussi la grille en cours
    if (this.opts.resume && !this.exam) {
      window.addEventListener("pagehide", this.persist);
      // Appli mise en arrière-plan : la partie est gardée avant l'envoi au compte
      document.addEventListener("visibilitychange", this.persist);
      window.addEventListener("blur", this.persist); // deux fenêtres côte à côte
    }
    const saved = this.opts.resume && !this.exam ? parseSave(loadGridSave(this.grid.id), [...this.cells.keys()], this.words.length, this.cells) : null;
    // #214 Les ◆ gagnées avec les notions testées s'ajoutent aux debugs de la grille (ni examen, ni git init).
    // #497 Plafond de 5 en main : seules celles qui tiennent sont prises, les autres restent en réserve pour la grille suivante.
    if (!this.exam && this.opts.tokens === undefined) this.bonusTokens = this.pendingBonus = Math.min(reservedTokens(), tokenRoom(saved ? saved.tokens : this.tokens));
    if (saved) this.applySave(saved);
    else if (this.bonusTokens) {
      this.tokens += this.bonusTokens;
      this.refreshStats();
    }
    if (testFlag("infinite-tokens")) {
      this.tokens = TOKEN_CAP;
      this.refreshStats();
    }
    this.baseline = progressKey(this.snapshot());
    // Le navigateur n'autorise le son qu'après un geste du joueur : la musique part alors (mute.ts)
    sound.setLevel(0);
    if (!this.exam) sound.startMusic(trackFor(this.grid.theme)); // #221 la piste de la branche ; #204 la musique des examens part après le décompte (exam.ts)
    this.emit({ type: "start", level: this.grid.level });
    this.opts.duel?.start(this.elapsedMs);
    if (!this.exam && this.opts.tokens === undefined) this.announceTokens(this.bonusTokens, reservedTokens() - this.pendingBonus);
  }

  /** #671 #818 Niveau 3, réserve à 0 : où gagner des debugs, une fois par branche. Attend que rien d'autre ne parle. */
  private levelThreeHint() {
    const { theme, level } = this.grid;
    if (level !== 3 || this.exam || this.opts.duel || this.opts.tokens !== undefined || debugHintSeen(theme)) return;
    const go = () => {
      if (!this.root.isConnected || this.finished || this.tokens || debugHintSeen(theme)) return;
      if (this.tokNote?.isConnected || this.hudTip || isBubbleOpen() || document.querySelector('[aria-modal="true"]')) return void window.setTimeout(go, 300);
      markDebugHint(theme);
      this.debugBubble(["À court de debugs ", gemIcon(), " ? Lance le pipeline ", playDisc(), " dans Notions"], 4000);
    };
    // l'aide payée agit d'abord (le linter a sa propre bulle)
    window.setTimeout(go, 2500);
  }

  /** #671 Une bulle accrochée à la jauge ; l'infobulle ouverte par le joueur garde la place. */
  private debugBubble(content: (Node | string)[], ms: number, slot = this.tokens) {
    if (this.hudTip) return;
    this.dropTokenNote();
    this.tokNote = this.gems.bubble(slot, content, ms);
  }

  /** #505 Au lancement, sous les ◆ : celles prises dans les Notions et celles gardées en réserve, 3,5 s. */
  private announceTokens(taken: number, reserve: number) {
    if (!taken && !reserve) return;
    const lead = taken ? `+${taken} ◆ des notions` : "main pleine";
    const kept = reserve ? (taken ? `${reserve} en réserve` : `${reserve} ◆ en réserve`) : "";
    // En duel, les ◆ parlent après le fantôme, dans sa bande
    if (this.opts.duel) {
      window.setTimeout(() => {
        if (this.root.isConnected) this.opts.duel!.note(kept ? `${lead} · ${kept}` : lead);
      }, DUEL_NOTE_MS);
      return;
    }
    const note = h("p", { class: "tok-note", role: "status" });
    this.tokNote = note;
    // le HUD n'est pas encore à l'écran : on place la bulle à l'image suivante, sous la pastille ◆
    requestAnimationFrame(() => {
      const chip = this.stats.tokens.parentElement!;
      const hud = chip.parentElement!;
      if (this.tokNote !== note) return;
      hud.append(note);
      // le texte arrive après la zone « status », pour être lu par les lecteurs d'écran
      note.append(kept ? `${lead} · ` : lead, h("b", {}, kept));
      const hr = hud.getBoundingClientRect();
      const cr = chip.getBoundingClientRect();
      const center = cr.left + cr.width / 2 - hr.left;
      // Ordinateur : à côté des pastilles, jamais sur la définition (faute de place, au-dessus de la ligne)
      if (!window.matchMedia("(max-width: 640px)").matches) {
        const after = hud.querySelector<HTMLElement>(".hc-err")!.getBoundingClientRect();
        const limit = hud.querySelector<HTMLElement>(".abort")?.getBoundingClientRect().left ?? hr.right;
        const x = after.right + 12;
        if (x + note.offsetWidth <= limit - 8) {
          note.classList.add("beside");
          note.style.left = `${Math.round(x - hr.left)}px`;
        } else {
          note.classList.add("above");
          note.style.left = `${Math.round(Math.max(8, cr.left - hr.left))}px`;
          note.style.setProperty("--ax", `${Math.round(cr.width / 2)}px`);
        }
        window.setTimeout(() => this.dropTokenNote(), 3500);
        return;
      }
      const left = Math.max(8, Math.min(center - note.offsetWidth / 2, hr.width - note.offsetWidth - 8));
      note.style.left = `${Math.round(left)}px`;
      note.style.setProperty("--ax", `${Math.round(center - left)}px`);
      window.setTimeout(() => this.dropTokenNote(), 3500);
    });
  }

  private tokNote?: HTMLElement;

  private dropTokenNote() {
    this.tokNote?.remove();
    this.tokNote = undefined;
  }

  /** #273 « Abandonner la grille » : on ne garde rien. */
  private discarded = false;
  private abortHold?: ReturnType<typeof abortButton>;

  /** #347 Temps de jeu depuis l'ouverture de la grille, reprises comprises (ms). */
  private elapsedMs = () => Math.round(this.elapsedBase + (this.pausedAt ?? performance.now()) - this.startedAt);

  /** #273 L'état de la grille en cours. */
  snapshot(): GameSave {
    const cells: GameSave["cells"] = {};
    // #652 Une lettre de départ n'est pas un progrès : sa case est gardée vide
    for (const [k, c] of this.cells) cells[k] = c.given && !this.isAcquired(k) ? ["", "empty", 0] : [c.value, c.state, c.revealed ? 1 : 0];
    return {
      v: SAVE_VERSION,
      score: this.score,
      streak: this.streak,
      bestStreak: this.bestStreak,
      errors: this.errors,
      // une aide encore en vol n'a pas eu lieu ; des ◆ pas encore débités restent à la réserve
      tokens: Math.max(0, this.tokens + (this.pendingHelp?.cost ?? 0) - this.pendingBonus),
      topRun: this.topRun,
      ...(this.seriesPaid ? { seriesPaid: true } : {}),
      tokenEarned: false, // lu par les versions d'avant #671
      comboToken: this.comboTokenGiven,
      mysteryFound: this.mysteryFound,
      mysteryBonus: this.mysteryBonus,
      mysteryEarly: this.mysteryEarly,
      ...(this.prPending ? { prPending: true } : {}),
      elapsedMs: this.elapsedMs(),
      ...(this.mysteryMs !== undefined ? { mysteryMs: this.mysteryMs } : {}),
      wordTimesMs: [...this.wordTimesMs],
      current: { ...this.current },
      cells,
      gifts: [...this.cells.values()].filter((c) => c.gift).map((c) => c.key),
      almost: [...this.almost.keys()],
      words: this.words.map((w) => ({ solved: w.solved, pts: w.pts ?? 0, lastAttempt: w.lastAttempt ?? "", wordErrors: w.wordErrors ?? 0, tokenUsed: Boolean(w.tokenUsed) })),
    };
  }

  /** #273 Garde la grille quand on la quitte avant la fin (jamais un examen, ni le tutoriel, ni une grille finie ou abandonnée). */
  private persist = () => {
    if (!this.opts.resume || this.exam || this.finished || this.discarded) return;
    try {
      const s = this.snapshot();
      const key = progressKey(s);
      if (key === this.baseline) {
        // Rien joué ici : seul le temps change, et jamais par-dessus une partie venue d'un autre appareil
        if (this.storedKey() === key) saveGridState(this.grid.id, s, false);
      } else if (worthSaving(s)) {
        saveGridState(this.grid.id, s);
        this.baseline = key;
      }
    } catch {
      /* rien à garder */
    }
  };

  /** La grille telle qu'elle était à l'ouverture ou au dernier enregistrement. */
  private baseline = "";

  private storedKey() {
    const stored = parseSave(loadGridSave(this.grid.id), [...this.cells.keys()], this.words.length, this.cells);
    if (!stored) return null;
    // #652 Une partie gardée avant les mots à trous peut avoir une lettre tapée dans une case de départ
    for (const [k, c] of this.cells) if (c.given && !this.isAcquired(k)) stored.cells[k] = ["", "empty", 0];
    return progressKey(stored);
  }

  /** La synchro a apporté une autre partie de cette grille (ou l'a finie) et rien n'a été joué ici depuis : à rouvrir. */
  stale(): boolean {
    if (!this.opts.resume || this.exam || this.finished) return false;
    const now = this.snapshot();
    if (progressKey(now) !== this.baseline) return false;
    const stored = this.storedKey();
    return stored === null ? worthSaving(now) : stored !== this.baseline;
  }

  /** #550 Reprend un examen en pause ; faux si l'état ne correspond pas à cette grille. */
  resumeFrom(raw: unknown): boolean {
    const s = parseSave(raw, [...this.cells.keys()], this.words.length);
    if (s) this.applySave(s);
    return s !== null;
  }

  /** #273 Remet la grille comme le joueur l'avait laissée, sans animation ni points. */
  private applySave(s: GameSave) {
    this.score = Math.max(0, s.score); // une partie sauvegardée avant le plancher à 0
    this.streak = s.streak;
    this.bestStreak = s.bestStreak;
    this.errors = s.errors;
    // les ◆ gagnées depuis s'ajoutent, sous le plafond (#497 le reste attend en réserve)
    this.tokens = openingTokens(s.tokens, this.bonusTokens).tokens;
    this.comboTokenGiven = s.comboToken === true;
    this.topRun = s.topRun;
    this.seriesPaid = s.seriesPaid === true;
    this.mysteryBonus = s.mysteryBonus;
    this.mysteryEarly = s.mysteryEarly;
    this.prPending = s.mysteryFound && s.prPending === true;
    this.elapsedBase = s.elapsedMs ?? 0;
    this.mysteryMs = s.mysteryMs;
    this.wordTimesMs = s.wordTimesMs ?? [];
    s.words.forEach((sw, i) => {
      const w = this.words[i];
      w.solved = sw.solved;
      w.pts = sw.pts;
      w.lastAttempt = sw.lastAttempt;
      w.wordErrors = sw.wordErrors;
      w.tokenUsed = sw.tokenUsed;
    });
    for (const [k, [value, state, revealed]] of Object.entries(s.cells)) {
      const c = this.cells.get(k)!;
      c.value = value;
      c.state = state as CellState;
      c.revealed = revealed === 1;
      c.gift = s.gifts?.includes(k) ?? false;
    }
    if (s.mysteryFound) for (const c of this.cells.values()) c.golden = c.mystery.length > 0 && c.value === c.answer;
    this.placeHoles();
    for (const c of this.cells.values()) this.paintCell(c);
    // #655 Les mots déjà signalés gardent leur cadre
    for (const i of s.almost ?? []) {
      const w = this.words[i];
      if (w.solved) continue;
      const hole = w.cells.findIndex((k) => !this.cells.get(k)!.value);
      this.almost.set(i, frameWord(w.cells.map((k) => this.cells.get(k)!.el), Math.max(0, hole), w.dir === "down", true));
    }
    const streak = this.streak;
    this.streak = 0; // le texte « combo » d'un commit ne dépend pas de la série reprise
    for (const w of this.words)
      if (w.solved) {
        w.clueEl?.classList.add("done");
        for (const key of w.cells) this.mergeIcon(this.cells.get(key)!, null);
        this.commit(w, w.pts, false);
      }
    this.pipe?.set(this.words.filter((w) => w.solved).length, false);
    this.streak = streak;
    this.circuit?.update(this.words.filter((w) => w.solved).length, this.words.length, false);
    this.shownScore = this.score;
    this.prevStreak = this.streak;
    this.hudPrev = { score: this.score, errors: this.errors };
    this.refreshStats();
    this.paintGauge();
    if (s.mysteryFound) {
      this.mysteryFound = true;
      this.setFact(`Merge final : ${this.grid.mystery.answer}`, this.grid.mystery.fact, this.grid.mystery.answer);
      if (this.prPending) { // le bonus est déjà dans le score : il arrivera à la fusion
        this.inFlight = this.mysteryBonus;
        this.shownScore = this.score - this.inFlight;
        this.stats.score.textContent = fmtNumber(this.shownScore);
      }
    }
    this.refreshValidate();
    const cur = this.words[s.current.word];
    if (this.words.every((w) => w.solved)) {
      if (this.exam) this.exam.onSolved();
      else if (this.mysteryFound) { if (!this.prPending) this.finish(0); }
      else this.askMystery(0);
    } else if (cur) this.selectWord(cur.solved ? (this.words.find((w) => !w.solved)?.index ?? 0) : cur.index, cur.cells.includes(s.current.cell) ? s.current.cell : undefined);
    if (this.prPending) return this.showPr();
    this.closeOut();
    if (this.exam) return this.say("Examen repris là où tu l'avais laissé.");
    this.flashGauge("Grille reprise", "up");
    this.say("Grille reprise là où tu l'avais laissée.");
  }

  /** #214 Debugs ◆ gagnés avec les notions testées, ajoutés à cette grille. */
  private bonusTokens = 0;
  /** #755 ◆ de la réserve montrés en main mais pas encore débités : ils le sont à la première lettre ou à la première aide. */
  private pendingBonus = 0;

  private claimBonus() {
    if (!this.pendingBonus) return;
    const missing = this.pendingBonus - takeBonusTokens(this.pendingBonus); // réserve dépensée ailleurs entre-temps
    this.pendingBonus = 0;
    if (missing) {
      this.tokens = Math.max(0, this.tokens - missing);
      this.refreshStats();
    }
  }
  /** #277 Le ◆ de la grille est déjà tombé (les séries suivantes rapportent des points). */
  private comboTokenGiven = false;

  private emit(e: GameEvent) {
    try {
      this.opts.onEvent?.(e);
    } catch {
      /* une bulle ne doit jamais casser la partie */
    }
  }

  /** #174 L'élément de l'interface qu'une bulle désigne (ou à ne pas cacher). */
  anchor(a: Anchor): HTMLElement | HTMLElement[] | null {
    switch (a) {
      case "commit": {
        // Sur téléphone, le bouton du panneau est masqué : on vise la touche commit du clavier
        const key = this.typing.querySelector<HTMLElement>(".key.enter");
        return this.validateBtn.getBoundingClientRect().width || !key ? this.validateBtn : key;
      }
      case "gauge": return this.touch ? this.stats.combo.parentElement! : this.gauge.root;
      case "tokens": return this.stats.tokens.parentElement;
      case "tool": return this.debug.button;
      // Au doigt, la saisie du merge final est dans le panneau du bas, qui recouvre la carte : c'est elle qu'on désigne
      case "mystery": return this.merging ? this.mergeBar : this.mergeChip ?? this.typing;
      case "cascade": return this.fx.el.querySelector<HTMLElement>(".cx-tag");
      case "board": return this.fx.el.parentElement;
      case "cluebar": return this.root.querySelector<HTMLElement>(".cluebar");
      case "topbar": return this.root.querySelector<HTMLElement>(".topbar");
      case "word": return this.words[this.current.word]?.cells.map((c) => this.cells.get(c)!.el) ?? null;
      case "keyboard": {
        const st = getComputedStyle(this.typing);
        return st.position === "fixed" && st.display !== "none" ? this.typing : null;
      }
    }
  }

  /** #487 Temps avant la fin de la cascade en cours (ms). */
  cascadeWait() {
    return Math.max(this.cascade?.wait() ?? 0, this.depUntil - performance.now());
  }

  /** #818 Mots trouvés sur cette grille, reprise comprise. */
  solvedCount() {
    return this.words.filter((w) => w.solved).length;
  }

  /** #487 Mots déjà trouvés que le mot en cours relie. */
  cascadeLinks() {
    const w = this.words[this.current.word];
    return this.cascade?.links(w).length ?? 0;
  }

  /** Case de la grille (tutoriel : la lettre partagée par deux mots). */
  cellEl(r: number, c: number) {
    return this.cells.get(k(r, c))?.el ?? null;
  }

  /** #611 La grille terminée, à relire : git log et « Savais-tu ? » ; `result` ramène à l'écran de fin. */
  review(parent: HTMLElement, result: () => void) {
    if (!this.reviewBar) {
      const back = button({ model: "primary", text: "voir le résultat", onPress: () => this.onResult?.() });
      // Téléphone : le bouton « git log » est parti avec le clavier
      const log = this.logSheet ? button({ model: "secondary", text: "git log", onPress: () => this.showLog() }) : null;
      this.reviewBar = h("div", { class: "review-bar" }, back.el, log?.el ?? null);
      this.root.querySelector(".dock")!.append(this.reviewBar);
      this.root.classList.add("reviewing");
      this.root.querySelector(".back")!.setAttribute("aria-label", "Retour au résultat");
    }
    this.onResult = result;
    parent.replaceChildren(this.root);
    window.scrollTo(0, 0);
    this.root.scrollTop = 0;
  }

  destroy() {
    this.finaleLayer?.remove();
    this.cascade?.destroy();
    this.stopDeps();
    window.clearTimeout(this.closeOutTimer);
    window.clearTimeout(this.restartTimer);
    this.abortHold?.destroy();
    this.persist();
    this.opts.metrics?.leave();
    window.removeEventListener("pagehide", this.persist);
    document.removeEventListener("visibilitychange", this.persist);
    window.removeEventListener("blur", this.persist);
    document.removeEventListener("keydown", this.onKey);
    document.removeEventListener("pointerup", this.onOutside);
    this.hudTipCleanup?.();
    this.debug.destroy();
    this.opts.duel?.stop();
    closeFiche();
    this.typingObserver?.disconnect();
    this.conflictObserver?.disconnect();
    this.prClose?.();
    document.documentElement.classList.remove("typing-off", "merge-cine", "pr-open");
    document.documentElement.style.removeProperty("--typing-h");
    sound.leaveMusic();
    this.hideConfusion();
    closeCompare();
    this.topObserver?.disconnect();
    closeProfileMenu();
    document.querySelector(".ab-bub")?.remove();
  }

  /** #239 Menu du profil en partie : profil, notions, git log, git help. */
  private menuItems(): MenuItem[] {
    const n = this.words.filter((w) => w.solved).length;
    return [
      { icon: "person", label: "Mon profil", run: () => (location.hash = "#/profil") },
      { icon: "cards", label: "Notions", run: () => (location.hash = "#/notions") },
      { icon: "history", label: "git log", right: `${n} anecdote${n > 1 ? "s" : ""}`, run: () => this.showLog() },
      helpItem(), // #300 git help quitte la barre du haut
    ];
  }

  private get hasAbortButton() {
    return Boolean(this.exam) || !this.opts.branch || Boolean(this.opts.daily);
  }

  /** Au moins un mot trouvé ou une lettre tapée : de quoi dire « grille gardée ». */
  private hasProgress() {
    return !this.finished && !this.discarded && (this.words.some((w) => w.solved) || [...this.cells.values()].some((c) => c.value && !c.given));
  }

  /** La grille se vide en diagonale sous les yeux du joueur, puis repart sans quitter l'écran. */
  private restart() {
    if (this.finished || this.discarded) return;
    this.forget();
    this.frozen = true;
    const full = [...this.cells.values()].filter((c) => c.value && !c.given);
    const pos = (c: Cell) => Number(c.el.dataset.r) + Number(c.el.dataset.c);
    const far = Math.max(...full.map(pos)), near = Math.min(...full.map(pos));
    const sweep = reducedMotion() || !full.length ? 0 : RESTART_SWEEP_MS;
    sound.sfx("erase");
    if (sweep) {
      for (const c of full) {
        window.setTimeout(() => {
          c.el.classList.remove("locked", "correct", "wrong", "revealed", "filled");
          c.el.classList.add("rewind");
        }, (sweep * (far - pos(c))) / Math.max(1, far - near));
      }
      for (const bar of this.root.querySelectorAll<HTMLElement>(".pipe .ln i")) {
        bar.style.transition = `width ${sweep}ms linear`;
        bar.style.width = "0";
      }
      const from = this.score, t0 = performance.now();
      const roll = () => {
        const p = Math.min(1, (performance.now() - t0) / sweep);
        this.stats.score.textContent = String(Math.round(from * (1 - p)));
        if (p < 1 && this.root.isConnected) requestAnimationFrame(roll);
      };
      requestAnimationFrame(roll);
    }
    this.restartTimer = window.setTimeout(() => this.opts.restart!(), sweep ? sweep + RESTART_CELL_MS : 0);
  }

  private restartTimer = 0;

  /** Jette la partie en cours. #757 Grille du jour : les erreurs restent comptées, sinon recommencer verdirait la case. */
  private forget() {
    this.discarded = true;
    if (this.opts.daily && this.errors) saveGridState(this.grid.id, restarted(this.snapshot(), this.rules.tokens));
    // Un duel ne touche pas à la partie normale en pause sur la même grille
    else if (!this.opts.duel) clearGridSave(this.grid.id);
  }

  /** #273 Abandonner est la remise à zéro voulue : rien n'est gardé. */
  private abandon() {
    this.forget();
    location.hash = this.opts.daily ? "#/daily" : "#/";
  }

  // ───────────────────────────── pilotage de la partie

  /** Bloque ou rend la saisie (compte à rebours, carte de confirmation). */
  freeze(on: boolean) {
    this.frozen = on;
  }

  /** Fin de partie imposée de l'extérieur (chrono écoulé, git revert) : plus rien ne se tape. */
  stop() {
    if (this.finished) return;
    this.closeMerge();
    this.finished = true;
    document.documentElement.classList.add("typing-off");
    this.refreshStats();
  }

  /** Mots trouvés (indices dans la grille), pour reprendre un examen. */
  solvedWords() {
    return this.words.filter((w) => w.solved).map((w) => w.index);
  }

  // ───────────────────────────── #550 examens

  /** « Copie à corriger » : la grille arrive remplie, avec des mots faux. */
  private prefill(wrong: string[]) {
    const put = (key: string, letter: string) => {
      const c = this.cells.get(key)!;
      c.value = letter;
      c.state = "filled";
      this.paintCell(c);
    };
    for (const c of this.cells.values()) put(c.key, c.answer);
    for (const w of this.words) if (wrong[w.index]) w.cells.forEach((key, i) => put(key, wrong[w.index][i]));
  }

  /** « Plan perdu » : la définition affichée, à part du mot sélectionné dans la grille. */
  private clueAt = 0;
  /** A à Z, puis AA, AB… */
  private clueLetter = (at: number): string => (at < 26 ? "" : this.clueLetter(Math.floor(at / 26) - 1)) + String.fromCharCode(65 + (at % 26));

  /** ‹ › de la barre : le mot suivant, ou la définition suivante quand elles ne sont plus reliées aux cases. */
  private turn(step: number) {
    const order = this.exam?.order;
    if (!order) return this.nextWord(step);
    for (let s = 1; s <= order.length; s++) {
      const at = (this.clueAt + step * s + order.length * order.length) % order.length;
      if (this.words[order[at]].solved) continue;
      this.clueAt = at;
      break;
    }
    this.paintSelection();
  }

  /** « Un seul commit » : toute la grille est vérifiée d'un coup. */
  private commitAll() {
    const cells = [...this.cells.values()];
    const missing = cells.filter((c) => !c.value).length;
    if (missing) return this.showToast(`Remplis toute la grille avant de commit (${missing} case${missing > 1 ? "s" : ""} vide${missing > 1 ? "s" : ""}).`);
    const attempt = cells.map((c) => c.value).join("");
    if (attempt === this.lastGrid) return this.showToast("Tu as déjà proposé cette grille : modifie-la avant un nouveau commit.");
    this.lastGrid = attempt;
    sound.sfx("keyenter");
    const wrong = this.words.filter((w) => w.cells.some((key) => this.cells.get(key)!.value !== this.cells.get(key)!.answer)).length;
    if (!wrong) {
      this.frozen = true; // la grille est juste : les mots se valident un à un
      const left = this.words.filter((w) => !w.solved); // une reprise peut en avoir déjà validé
      left.forEach((w, i) => window.setTimeout(() => this.root.isConnected && this.solve(w), i * 160));
      return;
    }
    this.addError();
    sound.sfx("err");
    vibrate([40, 30, 40]);
    const msg = `Build failing : ${wrong} mot${wrong > 1 ? "s" : ""} faux dans la grille.`;
    this.showToast(`<span class="danger">${msg}</span>`);
    this.say(msg);
    this.exam?.onWord(false, this.current.word);
  }
  private lastGrid = "";

  /** #800 Part de la grille remplie, juste ou non (musique d'« Un seul commit »). */
  filling(): [filled: number, cells: number] {
    const cells = [...this.cells.values()];
    return [cells.filter((c) => c.value).length, cells.length];
  }

  /** Mots pas trouvés, pour le post-mortem. */
  missedWords() {
    return this.words.filter((w) => !w.solved).map((w) => ({ answer: w.answer, clue: w.clue, theme: w.theme }));
  }

  // ───────────────────────────── son

  private musicLevel() {
    return Math.max(0, Math.min(this.streak, 5) - 1);
  }

  // ───────────────────────────── construction de l'interface

  /** #463 Zone de la grille : teintée à la couleur de la branche, sauf en examen. */
  private gridPanel(boardWrap: HTMLElement, theme: (typeof THEMES)[number] | undefined) {
    if (this.opts.daily) return this.dailyPanel(boardWrap);
    if (this.exam || !theme) return h("div", { class: "grid-wrap" }, boardWrap);
    this.circuit = circuit(theme.id);
    this.circuit.update(0, this.words.length, false);
    // #720 Deux couleurs : bord en dégradé, fond à mi-chemin (les zones du circuit ont chacune la leur)
    const style = theme.color2 ? `--c1: ${theme.color}; --c2: ${theme.color2}; --br: ${colorAt(theme, 0.5)}` : `--br: ${theme.color}`;
    return h("div", { class: `grid-wrap tinted${theme.color2 ? " two" : ""}`, style }, this.circuit.el, boardWrap);
  }

  /** Le panneau des grilles normales à la couleur de la techno, avec son écusson sur le bord haut. */
  private dailyPanel(boardWrap: HTMLElement) {
    const id = this.grid.theme.replace("daily-", "");
    const { color, family } = TECHNOS[id];
    const paths = circuit(this.grid.theme, DAILY_SHAPES[family]);
    const badge = emblem(id);
    this.circuit = {
      el: paths.el,
      update: (solved, total, flash) => {
        paths.update(solved, total, flash);
        badge.update(solved, total, flash);
      },
    };
    this.circuit.update(0, this.words.length, false);
    return h("div", { class: "grid-wrap tinted emblemed", style: `--br: ${color}` }, paths.el, badge.el, boardWrap);
  }

  private build() {
    const g = this.grid;
    const theme = THEMES.find((t) => t.id === g.theme);

    // Cases
    g.words.forEach((w, i) => {
      const ws: WordState = { index: i, theme: w.theme ?? g.theme, number: w.number, dir: w.dir, answer: w.answer, clue: w.clue, fact: w.fact, cells: [], solved: false, lastAttempt: "", pts: 0, confusion: w.confusion };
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
    const boardWrap = h("div", { class: "board-wrap" }, board);
    boardWrap.style.setProperty("--cols", String(g.width));
    boardWrap.style.setProperty("--rows", String(g.height));
    this.fx = new FxLayer(boardWrap);
    // Les marqueurs de conflit suivent la grille quand sa taille change (rotation, redimensionnement)
    this.conflictObserver = new ResizeObserver(() => {
      this.words.forEach((w) => this.layoutConflict(w));
      this.cascade?.layout();
    });
    this.conflictObserver.observe(boardWrap);
    boardWrap.append(this.fx.el);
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
      combo: h("strong", { class: "combo-val" }, "×1"),
      tokens: h("strong", {}, this.gems.el),
      errors: h("strong", {}, "0"),
    };
    {
      this.cascade = new Cascade({
        root: this.root,
        quiet: Boolean(this.exam),
        tiers: this.opts.aids, // #742 ni examen, ni tutoriel
        fx: this.fx,
        cells: this.cells,
        words: this.words,
        score: this.stats.score,
        mult: () => SCORE.combo[Math.min(this.streak + 1, SCORE.combo.length - 1)],
        typing: () => (getComputedStyle(this.typing).position === "fixed" ? this.typing : null),
        land: (share) => {
          this.land(share);
          this.bumpScore();
        },
      });
    }
    // #239 Barre de navigation façon app (‹, titre, ?, son, avatar), puis la ligne HUD de pastilles
    const total = this.words.length;
    this.subCount = h("span", { class: "nav-count" }, `0/${total} mots`);
    const titleEl = this.exam
      ? h("span", { class: "nav-t hf-ref" }, this.exam.branch)
      : this.opts.daily
        ? h("span", { class: "nav-t" }, h("i", { style: `color: ${this.opts.daily.color}` }, this.opts.daily.name), " · Daily")
      : this.opts.branch
        ? h("span", { class: "nav-t" }, g.title)
        : h(
            "span",
            { class: "nav-t" },
            h("i", { style: `color: ${theme?.color ?? "var(--info)"}` }, themeShort(g.theme)),
            " · ",
            h("span", { class: "wide-only" }, "niveau "),
            h("span", { class: "narrow-only" }, "niv. "),
            String(g.level),
          );
    const subEl = this.exam
      ? this.exam.clock
      : h("span", { class: "nav-s" }, this.opts.branch ?? theme?.branch ?? g.theme, this.opts.branch && !this.opts.daily ? null : " · ", this.opts.branch && !this.opts.daily ? null : this.subCount);
    // #619 Téléphone : la barre tient sur une ligne, sans titre ni menu du profil (l'examen et le tutoriel gardent la leur)
    const compact = !this.exam && !this.opts.topExtra && matchMedia("(pointer: coarse) and (max-width: 600px)").matches;
    // Ordinateur : la flèche dit où elle mène (ni examen, ni tutoriel)
    const named = !this.exam && !this.opts.topExtra && !(this.opts.branch && !this.opts.daily);
    const nav = h(
      "div",
      { class: "nav-row" },
      h("a", {
        href: this.opts.daily ? "#/daily" : "#/",
        class: `back nav-b${named ? " back-to" : ""}`,
        // Partie gardée en sortant : le nom du lien le dit (jamais en duel, rien n'y est enregistré)
        "aria-label": this.opts.restart ? `${this.opts.daily ? "Daily" : "Branches"}, la grille est gardée` : this.opts.daily ? "Retour au Daily" : "Retour aux branches",
        onclick: (e: Event) => {
          // #611 En relecture, « ‹ » revient à l'écran de fin, d'où l'on vient
          const back = this.onResult ?? this.exam?.onBack;
          if (!back) {
            if (this.opts.restart && this.hasProgress()) keptNote();
            return;
          }
          e.preventDefault();
          back();
        },
      }, "‹", named ? h("span", { class: "back-n", "aria-hidden": "true" }, this.opts.daily ? "Daily" : "Branches") : null),
      compact ? null : h("div", { class: `nav-ttl${this.exam ? " hf-branch" : ""}` }, titleEl, subEl),
      ...(this.opts.topExtra ?? []),
      compact ? null : capsule(muteButton(), avatarButton(() => this.menuItems())), // #304
    );
    const hud = h(
      "div",
      { class: "hud stats", role: "status", "aria-label": this.exam ? "Règle et erreurs" : "Score, combo, debugs et erreurs" },
      this.exam
        ? // hors-modele: compteur de la barre du haut, ouvre une infobulle
          h("button", { type: "button", class: "stat hc exam-chip", "data-tip": "rule" }, h("span", { "aria-hidden": "true", html: octicon(this.exam.rule.icon) }), this.exam.rule.name)
        : null,
      h("button", { type: "button", class: "stat hc hc-score", "data-tip": "score" }, h("span", { class: "muted" }, "score "), this.stats.score),
      h(
        "button",
        { type: "button", class: "stat hc combo", "data-tip": "combo" },
        h("span", {
          class: "flame",
          "aria-hidden": "true",
          // #138 Flamme qui grandit avec le palier, étincelles au max, fumée quand la série est perdue
          html: comboIcon() + '<i class="smoke"></i><i class="smoke"></i><i class="smoke"></i><i class="smoke"></i>',
        }),
        h("span", { class: "sr-only" }, "combo "),
        this.stats.combo,
      ),
      h("button", { type: "button", class: "stat hc hc-tok", "data-tip": "tokens" }, h("span", { class: "sr-only" }, "debugs "), this.stats.tokens),
      h("button", { type: "button", class: "stat hc hc-err", "data-tip": "errors" }, h("span", { "aria-hidden": "true" }, "✗ "), h("span", { class: "sr-only" }, "erreurs "), this.stats.errors),
    );
    this.setupHudTips(hud);
    if (compact) {
      hud.append(muteButton());
      nav.append(hud);
      this.pipe = pipeline(total);
    }
    // Le tutoriel garde sa propre sortie (‹, « Passer »)
    if (this.hasAbortButton) {
      const ready = () => !this.finished && !this.frozen && !this.cardPending;
      const exam = this.exam;
      this.abortHold = exam ? abortButton(ready, exam.abort, "l'examen", "merge annulé · examen refusé") : this.opts.restart && !this.opts.duel
        ? abortButton(ready, () => this.restart(), "la grille", "merge annulé · grille remise à zéro", "recommencer")
        : abortButton(ready, () => this.abandon());
      hud.append(this.abortHold.el);
    }
    this.logCount = h("span", { class: "gl-n" });
    // #605 Téléphone : le message du combo passe brièvement sous la barre du haut
    const hudMsg = this.touch ? h("div", { class: "hud-msg" }) : null;
    const top = h("header", { class: `topbar appbar${compact ? " compact" : ""}` }, nav, compact ? this.pipe!.el : hud, hudMsg);
    // La barre de définition colle sous la barre du haut, quelle que soit sa hauteur
    this.topObserver = new ResizeObserver(() => this.root?.style.setProperty("--top-h", `${top.offsetHeight}px`));
    this.topObserver.observe(top);

    // #443 Les aides, dans la barre de définition : toujours à l'écran, même au-dessus du clavier du téléphone
    this.debug = new DebugMenu({
      linter: this.rules.linter,
      onLetter: () => this.revealLetter(),
      onLint: () => this.lintCurrent(),
      onWord: () => this.revealWord(),
      onOpen: () => {
        this.toast.hidden = true;
        this.emit({ type: "debug" });
      },
    });

    // Définition courante
    this.clueBar = h("p", { class: "clue-text" });
    const clueNav = h(
      "div",
      { class: "cluebar" },
      h("button", { class: "icon", "aria-label": "Définition précédente", onclick: () => this.turn(-1) }, "‹"),
      this.exam?.ring ?? null,
      h("div", { class: "clue-main" }, this.clueBar, h("div", { class: "clue-foot" }, this.buildGauge(hudMsg), this.debug.button)),
      h("button", { class: "icon clue-next", "aria-label": "Définition suivante", onclick: () => this.turn(1) }, "›"),
      this.debug.panel,
    );

    this.validateBtn = h("button", { class: "btn primary validate", onclick: () => this.validate(), title: "Commit le mot sélectionné : il est vérifié (Entrée)" }, "commit ⏎");

    // Clavier à l'écran (écrans tactiles)
    const keyboard = this.keyboard = h(
      "div",
      { class: "keyboard", "aria-hidden": "true" },
      ...KEYBOARD.map((row) =>
        h(
          "div",
          { class: "krow" },
          ...[...row].map((ch) =>
            ch === "⏎"
              ? h("button", { class: "key enter", tabindex: "-1", onclick: () => this.validate() }, "commit")
              : ch === "⌫"
                ? h("button", { class: "key erase", tabindex: "-1", title: "Effacer la case précédente", onclick: () => this.backspace() }, "⌫")
                : h("button", { class: "key", tabindex: "-1", onclick: (e: Event) => { keyFx(e.currentTarget as HTMLElement, ch); this.type(ch); } }, ch),
          ),
        ),
      ),
    );

    // Sur écran tactile, la définition et le clavier forment un bloc fixé en bas de l'écran (voir style.css)
    this.buildMergeMode(clueNav);
    if (this.touch) {
      // hors-modele: bouton compact dans la barre de définition, maquette #619
      this.foldBtn = h("button", { type: "button", class: "kb-fold", onclick: () => this.stowKeyboard(!this.typing.classList.contains("stowed")) }) as HTMLButtonElement;
      clueNav.querySelector(".clue-foot")!.append(this.foldBtn);
    }
    this.typing = h("div", { class: "typing" }, this.mergeBar, clueNav, keyboard, this.pushBar);
    this.stowKeyboard(false);
    // pas dans git init (ses bulles le cacheraient) : il attend la première vraie grille
    if (!this.exam && this.opts.tokens === undefined) showLangHint(clueNav);
    // #786 Un clavier qui grandit (définition sur une ligne de plus) ne doit pas recouvrir la case active
    let typingH = 0;
    this.typingObserver = new ResizeObserver(() => {
      const height = this.typing.offsetHeight;
      document.documentElement.style.setProperty("--typing-h", `${height}px`);
      if (height > typingH) this.keepCellVisible();
      typingH = height;
    });
    this.typingObserver.observe(this.typing);

    // Définitions
    const order = this.exam?.order;
    const list = (words: WordState[], label: string) =>
      h(
        "div",
        // #603 Au doigt, les listes sont masquées (voir style.css) ; l'examen les garde
        { class: this.exam ? "clue-list" : "clue-list fine-only" },
        h("h3", {}, label),
        h(
          "ol",
          {},
          ...words
            .map((w, at) => {
              const show = () => {
                if (!order) return w.solved ? this.showFact(w) : this.selectWord(w.index);
                this.clueAt = at;
                this.paintSelection();
              };
              const li = h(
                "li",
                { onclick: show },
                h("span", { class: "n" }, order ? this.clueLetter(at) : String(w.number)),
                // #550 Examen : chaque définition porte la couleur et l'identifiant de sa branche
                this.exam ? h("span", { class: "hf-dot", style: `--c: ${themeColor(w.theme)}`, title: themeShort(w.theme), "aria-hidden": "true" }) : null,
                h("span", { html: langBadge(w.answer) + clueHtml(w.clue) }),
              );
              w.clueEl = li;
              return li;
            }),
        ),
      );

    this.logList = h("ol", { class: "log" }, h("li", { class: "muted empty" }, "Aucun commit pour l'instant."));
    const logWrap = h("div", { class: "log-wrap", id: "git-log" }, this.touch ? null : h("h3", {}, "git log"), this.logList);
    if (this.touch) {
      const close = () => this.logSheet?.close();
      this.logSheet = h(
        "dialog",
        { class: "log-sheet", tabindex: "-1", "aria-label": "git log", onclick: (e: Event) => { if (e.target === this.logSheet) close(); } },
        // hors-modele: ✕ de fermeture du panneau
        h("div", { class: "ls-head" }, h("span", { "aria-hidden": "true" }, "git log"), h("button", { type: "button", class: "icon", "aria-label": "Fermer le git log", onclick: close }, "✕")),
        logWrap,
      );
    }
    this.toast = h("div", { class: "toast", role: "status", hidden: true, onclick: () => (this.toast.hidden = true) });
    const factTitle = h("p", { class: "fact-title" });
    const factText = h("p", { class: "fact-text" });
    const factMore = h("button", { class: "fact-more", type: "button", hidden: true, onclick: () => openFiche(this.fact.theme, this.fact.mot, { exam: Boolean(this.exam) }) }, "Voir la fiche →");
    const factBox = h(
      "section",
      { class: "factcard empty", "aria-live": "polite" },
      h("button", { class: "icon close", "aria-label": "Fermer l'anecdote", onclick: () => this.closeFact() }, "×"),
      factTitle,
      factText,
      factMore,
    );
    this.fact = { box: factBox, title: factTitle, text: factText, more: factMore, mot: "", theme: g.theme };
    this.closeFact();
    this.live = h("div", { class: "sr-only", "aria-live": "polite" });

    this.root.append(
      top,
      ...(this.opts.duel ? [this.opts.duel.el] : []),
      h(
        "div",
        { class: "layout" },
        h("section", { class: "board" }, this.typing, this.gridPanel(boardWrap, theme), factBox, h("div", { class: "dock" }, this.toast, h("div", { class: "tools" }, this.validateBtn))),
        h(
          "aside",
          { class: "side" },
          ...(order
            ? [list(order.map((i) => this.words[i]), "Définitions")]
            : [list(this.words.filter((w) => w.dir === "across"), "Horizontal →"), list(this.words.filter((w) => w.dir === "down"), "Vertical ↓")]),
          this.touch ? null : logWrap,
        ),
      ),
      this.live,
      ...(this.logSheet ? [this.logSheet] : []),
    );
    if (this.exam?.prefill) this.prefill(this.exam.prefill);
    this.refreshStats();
  }

  // ───────────────────────────── sélection et saisie

  private clickCell(key: string) {
    this.stowKeyboard(false); // #619 toucher une case ramène le clavier
    if (this.merging) {
      // Toucher la grille abandonne la saisie du merge final, sans changer de sens sur la case déjà active
      this.closeMerge();
      if (this.current.cell === key) return;
    }
    this.sensePair = null;
    const cell = this.cells.get(key)!;
    const cur = this.words[this.current.word];
    if (this.current.cell === key && cell.words.length > 1) {
      // Deuxième clic sur la même case : on change de sens
      const other = cell.words.find((i) => i !== cur.index)!;
      this.current.word = other;
    } else if (!cell.words.includes(cur.index) || cur.solved) {
      // #512 un toucher sur un croisement quitte le mot validé pour celui qui reste à trouver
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
    this.sensePair = null;
    this.current.word = i;
    const fromStart = this.opts.fromStart && !w.solved && this.isLocked(w.cells[0]) && w.cells.every((c) => this.isLocked(c) || !this.cells.get(c)!.value);
    this.current.cell = cellKey ?? (fromStart ? w.cells[0] : undefined) ?? w.cells.find((c) => !this.isLocked(c) && !this.cells.get(c)!.value) ?? w.cells.find((c) => !this.isLocked(c)) ?? w.cells[0];
    this.paintSelection();
  }

  private nextWord(step: number) {
    const n = this.words.length;
    for (let s = 1; s <= n; s++) {
      const i = (this.current.word + step * s + n * n) % n;
      if (!this.words[i].solved) return this.selectWord(i);
    }
  }

  /** #512 Après un commit, la sélection reste sur le mot validé : la cascade suivante est au choix du joueur. */
  private stayOrNext() {
    if (this.opts.autoNext && this.words[this.current.word].solved) this.nextWord(1);
    else this.paintSelection();
  }

  private paintSelection() {
    const w = this.words[this.current.word];
    for (const cell of this.cells.values()) {
      cell.el.classList.toggle("in-word", w.cells.includes(cell.key));
      cell.el.classList.toggle("selected", cell.key === this.current.cell);
    }
    // #550 « Plan perdu » : la définition affichée ne dit rien du mot sélectionné
    const order = this.exam?.order;
    const shown = order ? this.words[order[this.clueAt]] : w;
    for (const word of this.words) word.clueEl?.classList.toggle("active", word.index === shown.index);
    const clue = langBadge(shown.answer) + (order && shown.solved ? `<s class="muted">${clueHtml(shown.clue)}</s>` : clueHtml(shown.clue));
    const focused = this.clueBar.contains(document.activeElement);
    this.clueBar.innerHTML = this.exam
      ? `<span class="n">${order ? this.clueLetter(this.clueAt) : this.wordLabel(w)}</span> <span class="hf-clue"><span class="hf-th" style="--c: ${themeColor(shown.theme)}">${escapeHtml(themeShort(shown.theme))}</span>${clue}</span>`
      : `<span class="n">${w.number}${w.dir === "across" ? "→" : "↓"}</span> ${clue}`;
    if (!this.exam) this.paintSense(w);
    if (focused) this.clueBar.querySelector<HTMLElement>('[aria-pressed="true"]')?.focus({ preventScroll: true });
    this.fillHoles();
    this.fitClue();
    this.refreshValidate();
    this.keepCellVisible();
    // On fait défiler la liste des définitions seulement quand elle a sa propre barre de défilement (écran large),
    // jamais la page entière : sur mobile la grille doit rester visible.
    const clueEl = shown.clueEl;
    const side = clueEl?.closest<HTMLElement>(".side");
    if (side && clueEl && side.scrollHeight > side.clientHeight + 1) {
      const top = clueEl.getBoundingClientRect().top - side.getBoundingClientRect().top + side.scrollTop;
      if (top < side.scrollTop || top + clueEl.offsetHeight > side.scrollTop + side.clientHeight)
        side.scrollTop = top - side.clientHeight / 3;
    }
    this.refreshCascade();
  }

  /** Le trou de la définition montre les lettres posées dans la grille, un tiret par lettre. Jamais sur « Plan perdu » : la définition n'y est pas reliée aux cases. */
  private fillHoles() {
    const w = this.words?.[this.current?.word];
    if (!w || !this.clueBar || this.exam?.order) return;
    for (const t of this.clueBar.querySelectorAll<HTMLElement>(".trou")) {
      t.classList.toggle("ok", w.solved);
      t.setAttribute("aria-label", w.solved ? w.answer : "mot à trouver");
      t.replaceChildren(...w.cells.map((k) => h("i", {}, this.cells.get(k)!.value || "\u00a0")));
    }
  }

  /** Une définition plus haute que sa zone (petit téléphone) : texte réduit, puis zone agrandie, jamais de défilement caché. */
  private fitClue() {
    const el = this.clueBar;
    el.style.fontSize = el.style.maxHeight = "";
    const over = () => el.scrollHeight > el.clientHeight + 1;
    if (!over()) return;
    for (let size = 0.9; size >= 0.75 && over(); size -= 0.05) el.style.fontSize = `${size}rem`;
    if (over()) el.style.maxHeight = "none";
  }

  /** #653 Sur un croisement, le numéro de la définition devient un sélecteur « 1→ | 2↓ ». */
  private paintSense(w: WordState) {
    if (this.sensePair?.word !== w.index) this.sensePair = null;
    const pair = this.sensePair?.words ?? this.cells.get(this.current.cell)!.words;
    if (pair.length < 2) return;
    const tabs = [...pair]
      .sort((a, b) => Number(this.words[a].dir === "down") - Number(this.words[b].dir === "down"))
      .map((i) => {
        const word = this.words[i];
        const down = word.dir === "down";
        // hors-modele: onglet de sens, traité comme les onglets (docs/boutons.md)
        return h("button", {
          type: "button",
          class: "sense-tab",
          "aria-pressed": String(i === w.index),
          "aria-label": `Mot ${word.number} ${down ? "vertical" : "horizontal"}`,
          onmousedown: (e: Event) => e.preventDefault(), // le clavier physique reste à la grille (Entrée, Espace)
          onclick: () => this.pickSense(pair, i),
        }, `${word.number}${down ? "↓" : "→"}`);
      });
    this.clueBar.querySelector(".n")!.remove();
    this.clueBar.replaceChildren(
      h("span", { class: "sense", role: "group", "aria-label": "Sens de lecture" }, ...tabs),
      h("span", { class: "sense-clue" }, ...this.clueBar.childNodes),
    );
  }

  /** Curseur sur la première case vide ou fausse du mot choisi ; sinon il reste s'il est dans ce mot. N'ouvre pas la fiche. */
  private pickSense(pair: number[], i: number) {
    const word = this.words[i];
    const free = word.cells.find((key) => {
      const cell = this.cells.get(key)!;
      return !cell.value || cell.state === "wrong";
    });
    this.sensePair = { words: pair, word: i };
    this.current.word = i;
    this.current.cell = free ?? (word.cells.includes(this.current.cell) ? this.current.cell : word.cells[0]);
    this.paintSelection();
  }

  /** « 3→ » ; sans numéro quand les définitions ne sont plus reliées aux cases (#550). */
  private wordLabel(w: WordState) {
    return this.exam?.order ? "ce mot" : `${w.number}${w.dir === "across" ? "→" : "↓"}`;
  }

  /** #481 Pastille du bonus à côté du mot sélectionné ; cachée pendant la saisie du merge final et sa fête. */
  private refreshCascade() {
    const w = this.words[this.current.word];
    this.cascade?.select(w.solved || this.merging || this.cardPending || this.finished ? null : w);
  }

  /** Ce qui défile pendant la partie : l'écran de jeu sur écran tactile, la page ailleurs. */
  private scroller(): HTMLElement | Window {
    return getComputedStyle(this.root).overflowY === "auto" ? this.root : window;
  }

  /** Bas de la zone de jeu : le haut du clavier fixé en bas. Couché (#38), le panneau est à côté et ne cache rien. */
  private floor(): number {
    const st = getComputedStyle(this.typing);
    if (st.position !== "fixed" || st.display === "none") return window.innerHeight;
    return matchMedia("(pointer: coarse) and (orientation: landscape)").matches ? window.innerHeight : this.typing.getBoundingClientRect().top;
  }

  /** La grille au milieu de la zone visible (sous la barre du haut, au-dessus du clavier tactile), ou son haut si elle n'y tient pas. */
  private centerGrid() {
    const r = this.fx.el.parentElement!.getBoundingClientRect();
    const top = this.root.querySelector<HTMLElement>(".topbar")?.offsetHeight ?? 0;
    const bottom = this.floor();
    const margin = Math.max(8, (bottom - top - r.height) / 2);
    this.scroller().scrollBy({ top: r.top - top - margin, behavior: "instant" });
  }

  /** Écran tactile : la case active reste visible entre la barre du haut et le clavier fixé en bas. */
  private keepCellVisible() {
    if (getComputedStyle(this.typing).position !== "fixed") return;
    const el = this.cells.get(this.current.cell)?.el;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const top = (this.root.querySelector(".topbar")?.getBoundingClientRect().bottom ?? 0) + 8;
    const bottom = this.floor() - 8;
    if (r.top < top) this.scroller().scrollBy({ top: r.top - top, behavior: "instant" });
    else if (r.bottom > bottom) this.scroller().scrollBy({ top: r.bottom - bottom, behavior: "instant" });
  }

  private isLocked(key: string) {
    const cell = this.cells.get(key)!;
    return !!cell.gift || !!cell.given || this.isAcquired(key);
  }

  /** Case gagnée par le joueur : une lettre offerte (#585) ne compte pas contre le bonus du merge final. */
  private isAcquired(key: string) {
    const cell = this.cells.get(key)!;
    return cell.revealed || !!cell.golden || cell.words.some((i) => this.words[i].solved);
  }

  private step(delta: number) {
    const w = this.words[this.current.word];
    const pos = w.cells.indexOf(this.current.cell);
    const p = pos + delta;
    if (p >= 0 && p < w.cells.length) this.current.cell = w.cells[p];
    this.paintSelection();
  }

  private handleKey(e: KeyboardEvent) {
    if (this.logSheet?.open) return;
    if (isFicheOpen() || isCompareOpen() || document.querySelector(".gh-overlay, .ab-menu")) return; // la fiche, git help ou le menu du profil gardent le clavier
    if (this.finished || this.frozen || this.cardPending) return;
    const t = e.target as HTMLElement;
    if (t && (t.tagName === "INPUT" || t.tagName === "TEXTAREA")) return;
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    const key = e.key;
    if ((key === "Enter" || key === " ") && t?.closest?.(".sense, .log")) return; // le bouton de sens ou du git log fait son travail
    if (this.merging) return this.mergeKey(e);
    if (this.debug.isOpen) {
      // Panneau ouvert : Entrée, Espace et Tab servent à y choisir ; toute autre touche le ferme et reprend la saisie
      if ((key === "Enter" || key === " " || key === "Tab") && this.debug.panel.contains(t)) return;
      this.debug.close();
      if (key === "Escape") return;
    }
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
        this.sensePair = null;
        this.current = { word: wi, cell: next.key };
        return this.paintSelection();
      }
      r += dr; c += dc;
    }
  }

  // ───────────────────────────── saisie du merge final (#457)

  /** La pastille « ◆ merge final » et le bloc qui remplace la définition pendant la saisie. Pas en examen. */
  private buildMergeMode(clueNav: HTMLElement) {
    const { answer, clue } = this.grid.mystery;
    this.mergeSlots = [...answer].map((_, i) => h("span", { class: "slot", "data-n": String(i + 1), "aria-hidden": "true" }));
    this.mergeSlotsBox = h("div", { class: "slots", role: "img" }, ...this.mergeSlots);
    this.mergeErr = h("p", { class: "merge-err", role: "status" });
    this.mergeBar = h(
      "div",
      { class: "merge-bar", role: "group", "aria-label": "Saisie du merge final", tabindex: "-1" },
      h("div", { class: "merge-head" }, h("span", {}, "⑂ pull request · merge final"), h("button", { type: "button", class: "icon", "aria-label": "Retour à la grille", onclick: () => this.closeMerge() }, "✕")),
      h("p", { class: "merge-clue", html: langBadge(answer) + clueHtml(clue) }),
      this.mergeSlotsBox,
      this.mergeErr,
    );
    this.pushBar = h("button", { type: "button", class: "push-bar", onclick: () => this.tryPush() }, "⇧ git push origin ", h("span", { class: "push-ref" }, this.gridBranch())) as HTMLButtonElement;
    if (this.exam) return;
    this.mergeChip = h("button", { type: "button", class: "merge-chip", onclick: () => this.openMerge() }, h("span", { "aria-hidden": "true", html: octicon("git-merge") }), "merge final") as HTMLButtonElement;
    clueNav.querySelector(".clue-foot")!.append(this.mergeChip);
    this.mergeSlots.forEach((el, i) => el.addEventListener("click", () => {
      if (this.givenLetters()[i]) return;
      this.activeGap = i;
      this.paintMerge();
    }));
  }

  /** #732 Lettres déjà acquises dans la grille, par case du mot final. */
  private givenLetters(): string[] {
    const out: string[] = Array(this.mergeSlots.length).fill("");
    for (const c of this.cells.values()) if (c.mystery.length && this.isLocked(c.key)) for (const i of c.mystery) out[i] = c.answer;
    return out;
  }

  /** #732 Le bouton « merge final » se remplit d'or ; la saisie ouverte suit les lettres qui arrivent. `fresh` : éclat à la dernière case. */
  private refreshGold(fresh = false) {
    const chip = this.mergeChip;
    if (!chip) return;
    chip.hidden = this.mysteryFound;
    const golds = [...this.cells.values()].filter((c) => c.mystery.length);
    const n = golds.filter((c) => this.isLocked(c.key)).length, full = n === golds.length;
    chip.style.setProperty("--merge-p", `${(n / golds.length) * 100}%`);
    if (full && fresh && !reducedMotion()) chip.classList.add("shine");
    chip.classList.toggle("full", full);
    chip.setAttribute("aria-label", `merge final, ${n} case${n > 1 ? "s" : ""} dorée${n > 1 ? "s" : ""} sur ${golds.length}`);
    if (this.merging) this.paintMerge();
  }

  /** #732 Ce que le mot rapporte s'il est trouvé maintenant. */
  private gainNow() {
    return guessGain(this.givenLetters().filter((l) => !l).length, this.mergeSlots.length);
  }

  /** Le gain en haut à droite de la saisie : il descend depuis la dernière valeur vue, puis ne bouge plus. */
  private paintGain() {
    const now = this.gainNow(), from = this.seenGain;
    if (now === from && this.mergeBar.querySelector(".merge-gain")) return;
    this.seenGain = now;
    this.mergeBar.querySelector(".merge-gain")?.remove();
    if (!now) return;
    const txt = (v: number) => `+${fmtNumber(Math.round(v))} pts`;
    const num = h("span", { "aria-hidden": "true" }, txt(now));
    const head = this.mergeBar.querySelector(".merge-head")!;
    head.insertBefore(h("span", { class: "merge-gain", role: "img", "aria-label": `${fmtNumber(now)} points si tu trouves le mot maintenant` }, num), head.lastElementChild);
    if (from === now || reducedMotion()) return;
    const t0 = performance.now();
    num.textContent = txt(from);
    const tick = (t: number) => {
      const k = Math.min(1, Math.max(0, (t - t0 - 200) / 600));
      num.textContent = txt(from + (now - from) * (1 - (1 - k) ** 3));
      if (k < 1 && num.isConnected) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }

  private openMerge() {
    this.settleHelp();
    if (this.merging || this.finished || this.frozen || this.mysteryFound || this.cardPending || this.exam) return;
    this.merging = true;
    this.emit({ type: "merge" });
    this.mergeErr.textContent = "";
    this.activeGap = nextGap(this.givenLetters(), this.typed, 0, !!this.refusedGuess);
    this.debug.close();
    this.hideConfusion();
    this.typing.classList.add("merging");
    this.refreshCascade();
    this.keyboard.removeAttribute("aria-hidden"); // seul moyen de saisir le mot avec un lecteur d'écran tactile
    this.stowKeyboard(false);
    this.paintMerge();
    this.mergeBar.focus({ preventScroll: true });
    this.releaseBack = closeOnBack(this.typing, () => this.closeMerge());
  }

  /** #619 Seulement à la demande du joueur (▾) : les lettres tapées et la case active sont gardées. */
  private stowKeyboard(stowed: boolean) {
    this.typing.classList.toggle("stowed", stowed);
    if (!this.foldBtn) return;
    this.foldBtn.replaceChildren(chevron("bare", stowed));
    this.foldBtn.setAttribute("aria-label", stowed ? "Sortir le clavier" : "Ranger le clavier");
  }

  private closeMerge() {
    if (!this.merging) return;
    const hadFocus = this.typing.contains(document.activeElement);
    this.merging = false;
    this.releaseBack?.();
    this.typing.classList.remove("merging");
    this.keyboard.setAttribute("aria-hidden", "true");
    this.refreshCascade();
    if (hadFocus) {
      (document.activeElement as HTMLElement).blur();
      this.mergeChip?.focus({ preventScroll: true });
    }
  }

  /**
   * Toucher ailleurs ferme la saisie du merge final, comme le menu Debug. « pointerup » : iOS ne produit pas de « click »
   * sur le fond, et un défilement ne le déclenche pas. Les cases sont gérées par clickCell.
   */
  private onOutside = (e: PointerEvent) => {
    if (!this.merging || e.button !== 0) return;
    const t = e.target as Element;
    if (this.typing.contains(t) || t.closest(".cell, .testbar")) return;
    this.closeMerge();
  };

  private mergeKey(e: KeyboardEvent) {
    const key = e.key;
    // Entrée ou Espace sur ✕ ou sur « git push » : le bouton fait son travail
    if ((key === "Enter" || key === " ") && (e.target as HTMLElement).closest?.(".merge-head button, .push-bar")) return;
    if (key === "Escape") this.closeMerge();
    else if (key === "Enter") this.tryPush();
    else if (key === "Backspace" || key === "Delete") this.backspace();
    else if (key.length === 1 && normalize(key).length === 1) this.type(normalize(key));
    else return;
    e.preventDefault();
  }

  private paintMerge() {
    const given = this.givenLetters();
    given.forEach((g, i) => g && (this.typed[i] = ""));
    if (given[this.activeGap] || this.activeGap < 0) this.activeGap = nextGap(given, this.typed, Math.max(0, this.activeGap));
    this.mergeSlots.forEach((el, i) => {
      el.textContent = given[i] || this.typed[i] || "";
      el.classList.toggle("given", !!given[i]);
      el.classList.toggle("now", i === this.activeGap);
    });
    this.typing.classList.toggle("all-given", given.every(Boolean)); // rien à taper : le clavier se range
    const word = gapWord(given, this.typed);
    const full = word.length === given.length && word !== this.refusedGuess;
    this.mergeSlotsBox.setAttribute("aria-label", `Proposition : ${given.map((g, i) => g || this.typed[i] || "case vide").join(" ")}`);
    this.pushBar.classList.toggle("full", full);
    this.pushBar.setAttribute("aria-disabled", String(!full)); // pas « disabled » : un appui trop tôt doit le faire réagir
    this.paintGain();
  }

  private nudge() {
    this.pushBar.classList.remove("nudge");
    void this.pushBar.offsetWidth;
    this.pushBar.classList.add("nudge");
    this.say("Remplis toutes les cases avant de pousser.");
  }

  /** Les points qu'un merge final raté retire vraiment : le score ne descend pas sous 0. */
  private mysteryLoss() {
    return Math.min(this.score, SCORE.mysteryWrong);
  }

  private tryPush() {
    if (!this.merging) return;
    const given = this.givenLetters(), guess = gapWord(given, this.typed);
    if (guess.length < given.length || guess === this.refusedGuess) return this.nudge();
    if (guess === this.grid.mystery.answer) this.closeMerge();
    else {
      this.refusedGuess = guess; // les lettres restent, la correction repart du premier trou
      this.activeGap = given.findIndex((g) => !g);
      this.mergeErr.textContent = `! [rejected] (${guess})${this.mysteryLoss() ? ` · −${this.mysteryLoss()}` : ""}`;
      this.paintMerge();
    }
    this.guessMystery(guess);
  }

  private type(ch: string) {
    this.settleHelp();
    if (this.merging) {
      if (this.activeGap < 0) return;
      this.typed[this.activeGap] = ch;
      this.activeGap = nextGap(this.givenLetters(), this.typed, this.activeGap + 1, !!this.refusedGuess);
      this.mergeErr.textContent = "";
      sound.sfx("type");
      this.paintMerge();
      return this.say(this.mergeSlotsBox.getAttribute("aria-label")!);
    }
    if (this.finished || this.frozen || this.cardPending) return;
    this.hideConfusion();
    if (this.words[this.current.word].solved) {
      // #512 Mot déjà validé : on accepte qu'on retape ses lettres, le reste est ignoré (au joueur de choisir le mot suivant)
      if (this.cells.get(this.current.cell)!.value === ch) return this.step(1);
      if (!this.opts.autoNext) return;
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
    this.claimBonus();
    // Aucune vérification à la frappe : une faute se corrige librement, seule la validation compte
    cell.value = ch;
    cell.state = "filled";
    this.paintCell(cell);
    decrypt(cell.el.querySelector(".letter"), ch);
    sound.sfx("type");
    const before = this.current.word;
    this.afterChange(cell);
    if (!this.finished && this.current.word === before) this.step(1);
  }

  private backspace() {
    this.settleHelp();
    if (this.merging) {
      const at = eraseAt(this.givenLetters(), this.typed, this.activeGap);
      if (at < 0) return;
      this.typed[at] = "";
      this.activeGap = at;
      sound.sfx("erase");
      this.paintMerge();
      return this.say(this.mergeSlotsBox.getAttribute("aria-label")!);
    }
    if (this.cardPending) return;
    this.hideConfusion();
    sound.sfx("erase");
    const key = this.current.cell;
    const cell = this.cells.get(key)!;
    if (!this.isLocked(key) && cell.value) this.clearCell(cell);
    else {
      // Recule jusqu'à la dernière case modifiable du mot (les lettres déjà validées sont sautées) et l'efface
      const w = this.words[this.current.word];
      const prev = w.cells.slice(0, w.cells.indexOf(key)).reverse().find((c) => !this.isLocked(c));
      if (prev) {
        this.current.cell = prev;
        this.clearCell(this.cells.get(prev)!);
        this.paintSelection();
      }
    }
    this.refreshGold();
    this.refreshValidate();
  }

  private clearCell(cell: Cell) {
    cell.value = "";
    cell.state = "empty";
    this.paintCell(cell);
  }

  private paintCell(cell: Cell) {
    cell.letterEl.textContent = cell.value;
    cell.el.classList.remove("filled", "correct", "wrong", "revealed", ...LINT_CLASSES);
    if (cell.state !== "empty") cell.el.classList.add(cell.state);
    cell.el.classList.toggle("locked", this.isLocked(cell.key));
    cell.el.classList.toggle("gift", !!cell.gift);
    cell.el.classList.toggle("given", !!cell.given);
    cell.el.setAttribute("aria-label", cell.value ? `Lettre ${cell.value}` : "Case vide");
    this.fillHoles();
  }

  private afterChange(_cell: Cell) {
    this.refreshGold();
    this.refreshValidate();
    this.closeOut();
  }

  private isFull(w: WordState) {
    return w.cells.every((c) => this.cells.get(c)!.value);
  }

  /** Le bouton de validation s'allume quand le mot sélectionné est complet. */
  private refreshValidate() {
    if (!this.validateBtn) return;
    this.refreshGold();
    const w = this.words[this.current.word];
    const ready = this.exam?.check === "all" ? [...this.cells.values()].every((c) => c.value) : !w.solved && this.isFull(w);
    this.validateBtn.classList.toggle("ready", ready);
    this.root.querySelector(".key.enter")?.classList.toggle("ready", ready);
  }

  /** Validation explicite (bouton ou Entrée) : c'est le seul moment où une erreur peut être comptée. */
  private validate() {
    this.settleHelp();
    if (this.merging) return this.nudge(); // « commit » ne sert pas au merge final
    if (this.finished || this.frozen || this.cardPending) return;
    if (this.exam?.check === "all") return this.commitAll();
    const w = this.words[this.current.word];
    if (w.solved) return this.showToast("Ce mot est déjà validé.");
    const cells = w.cells.map((c) => this.cells.get(c)!);
    const missing = cells.filter((c) => !c.value).length;
    if (missing) return this.showToast(`Complète le mot avant de le commit (${missing} lettre${missing > 1 ? "s" : ""} manquante${missing > 1 ? "s" : ""}).`);
    const attempt = cells.map((c) => c.value).join("");
    sound.sfx("keyenter");
    if (attempt === w.answer) return this.solve(w);
    if (attempt === w.lastAttempt) return this.showToast("Tu as déjà proposé ce mot : modifie-le avant un nouveau commit.");
    w.lastAttempt = attempt;
    window.clearTimeout(this.closeOutTimer); // le résultat du commit passe avant le rappel
    const label = this.wordLabel(w);
    const penalty = this.rules.penalty;
    if (this.rules.check === "letter") {
      // Niveaux 1 et 2 : on montre les lettres fausses
      let wrong = 0;
      for (const c of cells) {
        if (this.isLocked(c.key)) continue;
        c.state = c.value === c.answer ? "correct" : "wrong";
        if (c.state === "wrong") wrong++;
        this.paintCell(c);
      }
      const failAt = cells.findIndex((c) => c.value !== c.answer);
      const end = this.pipeline(w, failAt);
      this.pipeSounds(failAt + 1);
      sound.sfx("fail", end);
      this.addError(penalty, end);
      if (penalty && !reducedMotion()) {
        const box = this.fx.union(cells.map((c) => c.el));
        this.fx.float(`−${penalty}`, "#f85149", { x: box.left + 10, y: box.top - 10 }, this.stats.score, end);
      }
      w.wordErrors = (w.wordErrors ?? 0) + 1;
      this.markConflict(w);
      vibrate([40, 30, 40]);
      this.showToast(`<span class="danger">Build failing sur ${label} : ${wrong} lettre${wrong > 1 ? "s" : ""} en rouge à corriger.${penalty ? ` −${penalty}.` : ""}</span>`);
      this.say(`Mot faux : ${wrong} lettre${wrong > 1 ? "s" : ""} à corriger.`);
    } else {
      // Niveau 3 : on dit seulement que le mot est faux
      this.addError(penalty, 300);
      w.wordErrors = (w.wordErrors ?? 0) + 1;
      sound.sfx("err");
      this.conflict(w, penalty ? `−${penalty}` : "✗");
      this.markConflict(w, true);
      this.flash(w, `Conflit sur ${label} : ce mot n'est pas le bon.${penalty ? ` −${penalty}.` : ""}`);
    }
    this.exam?.onWord(false, w.index);
    this.opts.metrics?.error(w.index);
    // #206 L'autre mot de la paire tapé : la bulle tout de suite ; sinon au 2e commit faux
    if (w.confusion && (attempt === w.confusion.with || (w.wordErrors ?? 0) >= 2)) this.confusionHint(w);
  }

  // ───────────────────────────── score, erreurs et résolution

  private addError(penalty = 0, delay = 0) {
    this.errors++;
    this.streak = 0;
    this.topRun = 0;
    this.seriesPaid = false;
    this.score = Math.max(0, this.score - penalty); // le score ne descend jamais sous 0
    this.refreshStats(delay);
    this.refreshCascade(); // #497 la pastille montre le bonus au nouveau combo
  }

  private solve(w: WordState, mode: "normal" | "revealed" = "normal") {
    this.claimBonus();
    w.solved = true;
    this.almost.get(w.index)?.();
    this.almost.delete(w.index);
    if (mode === "normal") this.wordTimesMs.push(this.elapsedMs());
    this.opts.duel?.me(this.words.filter((x) => x.solved).length);
    const anyRevealed = w.cells.some((c) => this.cells.get(c)!.revealed);
    if (THEMES.some((t) => t.id === w.theme)) {
      unlockNotion(w.theme, w.answer); // la fiche de ce mot devient consultable
      // #176 Historique par mot : trouvé seul, avec un debug, ou révélé
      // #550 « Copie à corriger » : le mot était déjà écrit, il ne prouve rien de plus
      if (!this.exam?.prefill) recordWord(w.theme, w.answer, mode === "revealed" ? "revealed" : w.tokenUsed || anyRevealed ? "token" : "solo", w.wordErrors ?? 0);
    }
    this.opts.metrics?.solved(w.index, mode === "revealed" ? "revealed" : w.tokenUsed || anyRevealed ? "help" : "solo", this.words.length, this.words.filter((x) => !x.solved).map((x) => x.index));
    checkPromotion(); // #170 monter en grade, tout de suite après le mot
    let pts = 0;
    // #671 Une aide ne casse plus le combo : la série continue, seuls les points du mot baissent
    this.streak++;
    this.bestStreak = Math.max(this.bestStreak, this.streak);
    if (mode === "normal") {
      const base = wordBase(w.answer.length, this.grid.level);
      pts = Math.round(anyRevealed ? base / 2 : base * this.multiplier());
    }
    const earned = !this.exam && this.streak >= GOAL && this.seriesReward();
    // #481 Cascade : un bonus selon le nombre de mots déjà trouvés que celui-ci relie (jamais pour un mot révélé), × le combo (#497)
    const links = mode === "revealed" ? [] : (this.cascade?.links(w) ?? []);
    const linkMult = this.multiplier();
    if (this.exam) pts = 0; // #550 ni points ni debugs
    const linkPts = this.exam ? 0 : cascadePoints(links.length, linkMult);
    this.score += pts + linkPts;
    // #449 Les points volent : le score affiché ne monte qu'à l'arrivée des icônes
    if (pts && !reducedMotion()) {
      this.inFlight += pts + linkPts;
      this.hudPrev.score = this.score;
    }
    for (const key of w.cells) {
      const c = this.cells.get(key)!;
      c.value = c.answer;
      if (c.state !== "revealed") c.state = "correct";
      this.paintCell(c);
    }
    w.clueEl?.classList.add("done");
    queueMicrotask(this.persist); // un mot trouvé est gardé tout de suite, pour un autre onglet ouvert sur la même grille
    this.commit(w, pts + linkPts); // le git log montre les points réellement gagnés, cascade comprise
    this.pipe?.set(this.words.filter((x) => x.solved).length, true);
    this.resolveConflict(w);
    const end = this.pipeline(w, -1, pts);
    // #144 L'icône merge remplace le ✓ de la pipeline, case par case, et reste dans le coin
    const still = reducedMotion();
    w.cells.forEach((key, i) => this.mergeIcon(this.cells.get(key)!, still ? null : i * STEP + RUN - 40));
    vibrate(25);
    this.pipeSounds(w.cells.length);
    sound.sfx("ok", end, this.streak);
    this.lightCircuit(end);
    this.refreshStats(end);
    const cascadeMs = this.cascade?.play(w, links, end, linkMult) ?? 0;
    this.refreshGold();
    const giftsMs = mode === "normal" && !this.exam ? this.playDeps(w, anyRevealed, cascadeMs) : 0;
    if (earned) this.earnDebug(w, Math.max(end, giftsMs));
    this.nearDebug(end);
    this.emit({ type: "solved", index: w.index, revealed: mode === "revealed" });

    if (this.exam) {
      // #173 Pas de merge final : chaque mot fait gagner du temps, le dernier ferme l'incident
      if (mode !== "revealed") this.exam.onWord(true, w.index);
      if (this.words.every((x) => x.solved)) {
        this.finished = true;
        document.documentElement.classList.add("typing-off");
        this.refreshStats(end);
        this.exam.onSolved();
      } else this.stayOrNext();
      return;
    }
    if (this.words.every((x) => x.solved)) {
      // #481 La vague verte et la saisie du merge final attendent la fin de la cascade
      this.askMystery(reducedMotion() ? 0 : links.length ? cascadeMs : end + 250);
    } else if (!this.finished) {
      this.stayOrNext();
      this.closeOut();
    }
    // À la suite du dernier message : une annonce à part l'effacerait avant sa lecture
    if (links.length) this.say(`${this.live.textContent} Merge de ${links.length} commit${links.length > 1 ? "s" : ""} : bonus ${linkPts}.`);
  }

  private closeOutTimer?: number;
  /** Nombre de mots restants déjà annoncé : le rappel ne revient pas à chaque lettre corrigée. */
  private reminded = 0;

  /**
   * Plus une case vide, mais il manque des commits.
   * Merge final trouvé et lettres toutes acquises : les mots remplis par leurs seuls croisements (FOR, ADD…) ont l'air déjà
   * validés, ils se valident un à un, chacun après la cascade du précédent. Sinon on rappelle ce qui reste, sans rien vérifier.
   */
  private closeOut() {
    window.clearTimeout(this.closeOutTimer);
    if (!this.uncommitted().length) return;
    const busy = Math.max(this.cascade?.wait() ?? 0, this.depUntil - performance.now(), 0);
    this.closeOutTimer = window.setTimeout(() => {
      if (!this.root.isConnected) return;
      if (this.frozen || this.cardPending || this.gifting.size || (this.cascade?.wait() ?? 0) > 0) return this.closeOut();
      const left = this.uncommitted();
      const next = left[0];
      if (!next) return;
      if (this.mysteryFound && left.every((w) => w.cells.every((c) => this.isLocked(c)))) {
        this.selectWord(next.index);
        this.solve(next);
      } else this.remind(next, left.length);
    }, busy + CLOSE_OUT_MS);
  }

  /** Mots sans commit quand toute la grille est remplie (vide tant qu'il reste une case à remplir). */
  private uncommitted() {
    if (this.exam || this.opts.autoNext || this.finished || [...this.cells.values()].some((c) => !c.value)) return [];
    return this.words.filter((w) => !w.solved);
  }

  /** #701 Va au premier mot sans commit ; un mot en cours de saisie n'est jamais quitté. */
  private remind(next: WordState, left: number) {
    if (this.merging) return;
    if (this.words[this.current.word].solved) this.selectWord(next.index);
    else if (left === 1 || this.reminded === left) return; // le mot qui reste est déjà sélectionné, sa touche commit est allumée
    this.reminded = left;
    this.stowKeyboard(false);
    const msg = `Il reste ${left} mot${left > 1 ? "s" : ""} à commit.`;
    this.showToast(msg);
    this.say(msg);
  }

  // ───────────────────────────── #585 cherry-pick et #638 cases dorées

  private depUntil = 0;
  private depTimers: number[] = [];
  private depStops: (() => void)[] = [];
  private gifting = new Set<string>();
  private depChip?: HTMLElement;

  private stopDeps() {
    this.depTimers.forEach((t) => window.clearTimeout(t));
    this.depStops.forEach((stop) => stop());
    this.depTimers = [];
    this.depStops = [];
    this.depChip?.remove();
    this.depUntil = 0;
  }

  private depLater(ms: number, fn: () => void) {
    this.depTimers.push(window.setTimeout(() => this.root.isConnected && fn(), ms));
  }

  /** #655 Mots signalés « plus qu'une lettre » : de quoi effacer leur cadre (absent tant que le signal attend). */
  private almost = new Map<number, (() => void) | null>();
  /** La cascade en cours est finie à ce moment-là : le signal passe après, jamais dessous. */
  private quietUntil = 0;

  private board: DepBoard = {
    valueAt: (k) => this.cells.get(k)!.value,
    answerAt: (k) => this.cells.get(k)!.answer,
    golden: (k) => this.cells.get(k)!.mystery.length > 0,
    gift: (k) => !!this.cells.get(k)!.gift,
    given: (k) => !!this.cells.get(k)!.given,
    visible: (k) => this.onScreen(this.cells.get(k)!.el),
  };

  /** Entre la barre du haut et le clavier fixe du téléphone. */
  private onScreen(el: HTMLElement) {
    const r = el.getBoundingClientRect(), { top, bottom } = this.playZone();
    return r.top >= top && r.bottom <= bottom;
  }

  private playZone() {
    const top = this.root.querySelector(".topbar")?.getBoundingClientRect().bottom ?? 0;
    return { top, bottom: this.floor() };
  }

  /**
   * Après un mot juste : les cases dorées réagissent, puis une lettre part (trois au passage à ×3) sans attendre la cascade.
   * Renvoie le moment où la dernière lettre est bien partie (ms).
   */
  private playDeps(w: WordState, helped: boolean, cascadeMs: number): number {
    const still = reducedMotion();
    this.goldHits(w, still);
    if (helped || !this.opts.aids) return 0;
    this.quietUntil = performance.now() + (still ? 0 : cascadeMs);
    const count = giftsFor(this.streak), speed = count > 1 ? 1 : CHERRY_SPEED;
    const served: WordState[] = [];
    for (let i = 0; i < count; i++) {
      const pick = cherryPick<WordState>(w, this.words, ficheData(w.theme, w.answer)?.voirAussi ?? [], this.board, (x) => served.includes(x));
      if (!pick) break;
      served.push(pick.word);
      this.cherry(w, pick, still ? 0 : CHERRY_AT + (i * LAND_MS) / speed, still, speed, arrivalPitch(this.streak, i));
    }
    return still || !served.length ? 0 : CHERRY_AT + ((served.length - 1) * LAND_MS) / speed + 400;
  }

  /** #655 Ce mot n'a plus qu'une case vide, grâce à une lettre offerte : le signal attend qu'elle soit à l'écran. */
  private signal(w: WordState) {
    if (this.almost.has(w.index)) return;
    this.almost.set(w.index, null);
    const go = () => {
      const hole = w.cells.findIndex((k) => !this.cells.get(k)!.value);
      if (w.solved || hole < 0) return void this.almost.delete(w.index);
      const wait = this.quietUntil - performance.now();
      if (wait > 0 || this.merging || this.cardPending || !this.onScreen(this.cells.get(w.cells[hole])!.el)) return this.depLater(Math.max(200, wait), go);
      const els = w.cells.map((k) => this.cells.get(k)!.el), still = reducedMotion();
      const wipe = frameWord(els, hole, w.dir === "down", still);
      const stop = still ? () => {} : drop(els, hole, [...this.cells.values()]);
      if (!still) this.quietUntil = performance.now() + DROP_MS; // un seul signal à la fois
      this.depStops.push(stop);
      this.almost.set(w.index, () => { stop(); wipe(); });
    };
    go();
  }

  /** #638 Chaque case dorée que ce mot vient d'allumer ; au dernier mot, la vague dorée suffit. */
  private goldHits(w: WordState, still: boolean) {
    if (this.mysteryFound || this.words.every((x) => x.solved)) return;
    const golds = [...this.cells.values()].filter((c) => c.mystery.length);
    const fresh = w.cells
      .map((k, i) => ({ c: this.cells.get(k)!, i }))
      .filter(({ c }) => c.mystery.length && !c.words.some((j) => j !== w.index && this.words[j]!.solved));
    let rank = golds.filter((c) => this.isAcquired(c.key)).length - fresh.length;
    const target = this.mergeChip?.getBoundingClientRect().width ? this.mergeChip : this.typing;
    fresh.forEach(({ c, i }, n) => {
      rank++;
      const at = still ? 0 : i * STEP + RUN + n * 60;
      this.fx.later(at, () => this.refreshGold(true));
      this.depStops.push(goldHit({ el: c.el, target, world: active("cascade"), delay: still ? 0 : i * STEP + RUN + n * 60, rank, last: rank === golds.length }, still));
    });
  }

  private cherry(source: WordState, { word, cell: key, letter }: Pick<WordState>, at: number, still: boolean, speed: number, pitch: number) {
    const cell = this.cells.get(key)!;
    cell.value = letter;
    cell.state = "correct";
    cell.gift = true;
    this.gifting.add(key);
    const hi = Math.max(0, source.cells.findIndex((k) => this.cells.get(k)!.answer === letter));
    const from = this.cells.get(source.cells[hi])!;
    const ref = `${word.number}${word.dir === "across" ? "→" : "↓"}`;
    const land = () => {
      this.gifting.delete(key);
      this.paintCell(cell);
      this.refreshValidate();
      this.say(`${this.live.textContent} +1 lettre dans le mot ${word.number}.`);
      this.offScreenChip(word, cell, ref);
      for (const w of almostDone(this.words, key, this.board)) this.signal(w);
    };
    this.depLater(at, () => {
      this.shoot({ src: from.el, dst: cell.el, letter, ref, letters: source.cells.map((k) => this.cells.get(k)!.el), hi, speed, pitch }, still);
      this.depLater(still ? 0 : LAND_MS / speed, land);
    });
    if (!still) this.depUntil = Math.max(this.depUntil, performance.now() + at + END_MS / speed);
  }

  private shoot(shot: Omit<DepShot, "world" | "wrap" | "target">, still: boolean) {
    const chip = this.mergeChip?.getBoundingClientRect().width ? this.mergeChip : this.typing;
    this.depStops.push(depShot({ ...shot, world: active("cascade"), wrap: this.fx.el.closest<HTMLElement>(".grid-wrap")!, target: chip }, still));
  }

  /** La case servie est hors de l'écran : une pastille le dit et permet d'y aller, la vue ne bouge pas seule. */
  private offScreenChip(word: WordState, cell: Cell, ref: string) {
    if (this.finished) return; // la pastille couvrirait les boutons de fin
    const r = cell.el.getBoundingClientRect();
    const { top, bottom } = this.playZone();
    const above = r.top < top;
    if (!above && r.bottom <= bottom) return;
    this.depChip?.remove();
    const chip: HTMLElement = button({
      model: "secondary",
      text: `+1 lettre · ${ref} ${above ? "↑" : "↓"}`,
      onPress: () => {
        chip.remove();
        if (!word.solved) this.selectWord(word.index, cell.key);
        cell.el.scrollIntoView({ behavior: reducedMotion() ? "auto" : "smooth", block: "center" });
      },
    }).el;
    chip.classList.add("dep-chip");
    chip.style.cssText = above ? `top:${top + 8}px` : `bottom:${window.innerHeight - bottom + 8}px`;
    this.depChip = chip;
    document.body.append(chip);
    this.depLater(3000, () => chip.remove());
  }

  /** #463 Une zone du circuit s'allume à la fin de la pipeline du mot. */
  private lightCircuit(end: number) {
    const solved = this.words.filter((w) => w.solved).length;
    const light = () => this.circuit?.update(solved, this.words.length, !reducedMotion());
    if (end) this.fx.later(end, light);
    else light();
  }

  /** #277 #671 Un mot de plus à ×3 : un ◆ par grille (sous le plafond de 5) dès le premier, ensuite +100 points tous les 4 mots. Vrai si le ◆ est gagné. */
  private seriesReward(): boolean {
    const s = seriesStep({ run: this.topRun, paid: this.seriesPaid, given: this.comboTokenGiven }, this.tokens);
    this.topRun = s.run;
    this.seriesPaid = s.paid;
    this.comboTokenGiven = s.given;
    if (s.reward === "token") {
      this.tokens++;
      this.gems.hold();
      return true;
    }
    if (s.reward) {
      this.score += TOKEN_POINTS;
      this.pointsMsg = s.reward === "full" ? `5 debugs ◆ en main · +${TOKEN_POINTS}` : `série tenue · +${TOKEN_POINTS}`;
    }
    return false;
  }

  private road() {
    return this.exam ? null : roadToToken(this.streak, this.comboTokenGiven, this.tokens);
  }

  private paintDebugs() {
    this.gems.paint(this.tokens - this.cashed, this.road());
  }

  /** #671 Le ◆ de la grille : il part du mot dans `delay` ms, après les lettres offertes, et rejoint son emplacement. */
  private earnDebug(w: WordState, delay: number) {
    window.setTimeout(() => {
      if (!this.root.isConnected) return;
      const from = this.cells.get(w.cells[w.cells.length - 1])!.el;
      void this.gems.earn(from, () => this.tokens, () => {
        this.paintDebugs();
        sound.sfx("token");
        vibrate([20, 40, 30]);
        // #818 « +1 debug » parle à la place de la bulle ouverte
        if (!this.confusionBubble?.el.isConnected) closeBubble();
        this.debugBubble(["+1 debug ", gemIcon()], EARN_BUBBLE_MS, this.tokens - 1);
      });
    }, reducedMotion() ? 0 : delay);
  }

  /** #671 3e mot d'affilée : ce qu'il reste à enchaîner. Le tutoriel a déjà ses bulles. */
  private nearDebug(delay: number) {
    const near = () => this.road() === GOAL - 2;
    if (this.opts.tokens !== undefined || !near()) return;
    window.setTimeout(() => {
      if (this.root.isConnected && !this.finished && near() && !isBubbleOpen() && !document.querySelector(".lang-hint")) this.debugBubble(["Encore 2 mots pour un ", h("span", { class: "sr-only" }, "debug"), gemIcon()], NEAR_BUBBLE_MS);
    }, delay);
  }

  /** Message de la jauge pour des points de combo, montré avec le reste du combo. */
  private pointsMsg = "";

  private multiplier() {
    return SCORE.combo[Math.min(this.streak, SCORE.combo.length - 1)];
  }

  /** `fresh` : le mot vient d'être trouvé (faux à la reprise d'une partie). */
  private commit(w: WordState, pts: number, fresh = true) {
    this.logList.querySelector(".empty")?.remove();
    addCommit(this.logList, {
      theme: w.theme,
      answer: w.answer,
      fact: w.fact,
      pts,
      fresh,
      onShow: ficheExists(w.theme, w.answer) ? () => openFiche(w.theme, w.answer, { exam: Boolean(this.exam) }) : undefined,
    });
    this.logCount.textContent = String(this.words.filter((x) => x.solved).length);
    this.subCount.textContent = `${this.logCount.textContent}/${this.words.length} mots`;
    w.pts = pts;
    this.showFact(w);
    this.say(`${w.answer} trouvé.`);
    if (this.logOpen) {
      this.logOpen.classList.add("glow");
      clearTimeout(this.glowTimer);
      this.glowTimer = window.setTimeout(() => this.logOpen?.classList.remove("glow"), 1600);
    }
  }

  // ───────────────────────────── conflits git autour des mots faux (#95)

  /** `afterFx` : les étiquettes temporaires HEAD/main sont affichées, les marqueurs arrivent après elles (#108). */
  private markConflict(w: WordState, afterFx = false) {
    const label = this.wordLabel(w);
    if (!w.conflict) {
      const frame = h("div", { class: "cf-frame" });
      const ours = h("span", { class: "cf-mark ours" }, "<<<<<<< HEAD");
      const theirs = h("span", { class: "cf-mark theirs" }, `>>>>>>> ${playerName()}`);
      const pill = h("span", { class: "cf-pill" }, "CONFLICT");
      if (afterFx) for (const el of [frame, ours, theirs]) el.classList.add("cf-late");
      this.fx.el.append(frame, ours, theirs);
      w.clueEl?.append(pill);
      w.clueEl?.classList.add("conflict");
      w.conflict = { frame, ours, theirs, pill };
      this.layoutConflict(w);
      this.emit({ type: "conflict" });
    }
    this.logList.querySelector(".empty")?.remove();
    this.logList.prepend(h("li", { class: "conflict-log" }, `CONFLICT (content): Merge conflict in ${label}`));
  }

  /** Place le cadre et les marqueurs sur le mot, sans sortir du plateau. */
  private layoutConflict(w: WordState) {
    if (w.conflict) this.placeMarks(w, w.conflict);
  }

  private placeMarks(w: WordState, { frame, ours, theirs }: ConflictMarks) {
    const b = this.fx.union(w.cells.map((c) => this.cells.get(c)!.el));
    const pad = 4;
    const box = { left: b.left - pad, top: b.top - pad, right: b.right + pad, bottom: b.bottom + pad };
    Object.assign(frame.style, { left: `${box.left}px`, top: `${box.top}px`, width: `${box.right - box.left}px`, height: `${box.bottom - box.top}px` });
    const W = this.fx.el.parentElement!.clientWidth, H = this.fx.el.parentElement!.clientHeight;
    const clampX = (x: number, el: HTMLElement) => Math.max(0, Math.min(x, W - el.offsetWidth));
    const clampY = (y: number, el: HTMLElement) => Math.max(0, Math.min(y, H - el.offsetHeight));
    ours.style.left = `${clampX(box.left, ours)}px`;
    ours.style.top = `${clampY(box.top - ours.offsetHeight - 2, ours)}px`;
    const tx = w.dir === "across" ? box.right - theirs.offsetWidth : box.left;
    theirs.style.left = `${clampX(tx, theirs)}px`;
    theirs.style.top = `${clampY(box.bottom + 2, theirs)}px`;
  }

  private resolveConflict(w: WordState) {
    const c = w.conflict;
    if (!c) return;
    w.conflict = undefined;
    c.pill.textContent = "✓ resolved";
    c.pill.classList.add("ok");
    w.clueEl?.classList.remove("conflict");
    if (reducedMotion()) {
      c.frame.remove(); c.ours.remove(); c.theirs.remove();
      return;
    }
    const top = c.ours.style.top, left = c.ours.style.left;
    for (const el of [c.frame, c.ours, c.theirs]) el.classList.add("cf-gone");
    const bubble = h("span", { class: "cf-resolved", style: `left: ${left}; top: ${top}` }, "✓ resolved");
    this.fx.el.append(bubble);
    this.fx.later(1500, () => {
      c.frame.remove(); c.ours.remove(); c.theirs.remove(); bubble.remove();
    });
  }

  private flash(_w: WordState, msg: string) {
    this.showToast(`<span class="danger">${msg}</span>`);
    this.say(msg);
  }

  // ───────────────────────────── debugs ◆

  /** #671 Une aide payée dont le ◆ vole encore vers le mot. */
  private pendingHelp?: { cost: number; act: () => void };

  /** Paie une aide : les ◆ volent vers `to`, puis l'aide agit. */
  private spend(cost: number, to: HTMLElement, help: () => void) {
    if (this.finished) return;
    if (this.tokens < cost) return this.showToast(`<span class="danger">Plus assez de debugs ◆.</span>`);
    this.claimBonus();
    const had = this.tokens;
    const paid = testFlag("infinite-tokens") ? 0 : cost;
    this.tokens -= paid;
    sound.sfx("dbg");
    const pending = { cost: paid, act: help };
    this.pendingHelp = pending;
    this.refreshStats();
    this.gems.spend(cost, had, to, () => this.pendingHelp === pending && this.settleHelp());
    if (!this.tokens) this.levelThreeHint();
  }

  /** L'aide en vol agit tout de suite : le joueur continue de jouer sans attendre l'animation, et la grille n'a pas changé entre-temps. */
  private settleHelp() {
    const pending = this.pendingHelp;
    this.pendingHelp = undefined;
    pending?.act();
  }

  // ───────────────────────────── #544 outils du mode test (site develop) : de vraies résolutions, donc de vrais effets

  /** Résout le prochain mot comme s'il avait été tapé juste (combo, cascade). */
  testSolveWord() {
    this.settleHelp();
    if (this.finished || this.frozen) return;
    const from = this.current.word;
    const w = [...this.words.slice(from), ...this.words.slice(0, from)].find((x) => !x.solved);
    if (!w) return;
    for (const key of w.cells) {
      const c = this.cells.get(key)!;
      c.value = c.answer;
    }
    this.solve(w);
  }

  testMerge() {
    if (!this.exam && !this.frozen) this.guessMystery(this.grid.mystery.answer);
  }

  /** Tous les mots puis le merge final : la fin de grille. */
  testFinish() {
    for (let i = this.words.length; i > 0; i--) this.testSolveWord();
    this.testMerge();
  }

  /** Aide « Lettre » ; aussi appelé par le tutoriel git init. */
  revealLetter() {
    this.settleHelp();
    const cell = this.cells.get(this.current.cell)!;
    if (this.isLocked(cell.key)) return this.showToast("Cette case est déjà validée : sélectionne-en une autre.");
    this.spend(TOKEN_COST.letter, cell.el, () => this.putLetter(cell));
  }

  private putLetter(cell: Cell) {
    if (this.isLocked(cell.key)) return this.refund(TOKEN_COST.letter);
    for (const w of this.words) if (!w.solved && w.cells.includes(cell.key)) w.tokenUsed = true;
    cell.value = cell.answer;
    cell.revealed = true;
    cell.state = "revealed";
    this.paintCell(cell);
    this.emit({ type: "reveal" });
    const before = this.current.word;
    this.afterChange(cell);
    if (!this.finished && this.current.word === before && this.current.cell === cell.key) this.step(1);
  }

  /** Une lettre offerte est arrivée dans la case pendant le vol : l'aide ne sert plus à rien, le ◆ revient. */
  private refund(cost: number) {
    if (!testFlag("infinite-tokens")) this.tokens = Math.min(TOKEN_CAP, this.tokens + cost);
    this.refreshStats();
  }

  /** #443 Linter : juste ou faux sur les lettres tapées, sans erreur comptée ni combo cassé. */
  private lintCurrent() {
    this.settleHelp();
    if (this.finished) return;
    const w = this.words[this.current.word];
    if (w.solved) return this.showToast("Ce mot est déjà validé.");
    if (!this.typedCells(w).length) return this.showToast("Remplis au moins une lettre avant de linter.");
    this.spend(TOKEN_COST.lint, this.cells.get(w.cells[0])!.el, () => this.runLint(w));
  }

  private typedCells(w: WordState) {
    return w.cells.map((c) => this.cells.get(c)!).filter((c) => c.value && !this.isLocked(c.key));
  }

  private runLint(w: WordState) {
    const typed = this.typedCells(w);
    if (!typed.length) return this.refund(TOKEN_COST.lint);
    w.tokenUsed = true;
    let wrong = 0;
    for (const c of typed) {
      c.state = c.value === c.answer ? "correct" : "wrong";
      if (c.state === "wrong") wrong++;
      this.paintCell(c);
    }
    this.scan(w, typed, wrong === 0);
    this.emit({ type: "lint" });
    const msg = wrong ? `${wrong} lettre${wrong > 1 ? "s" : ""} en conflit.` : "Aucune erreur dans ce que tu as tapé.";
    this.showToast(wrong ? `<span class="danger">${msg}</span>` : msg);
    this.say(msg);
  }

  private revealWord() {
    this.settleHelp();
    const w = this.words[this.current.word];
    if (w.solved) return this.showToast("Ce mot est déjà validé.");
    this.spend(TOKEN_COST.word, this.cells.get(w.cells[0])!.el, () => this.fillWord(w));
  }

  private fillWord(w: WordState) {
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

  // ───────────────────────────── #206 Ne pas confondre

  private confusionBubble: { close: () => void; el: HTMLElement } | null = null;

  /** Bulle hint: pointée sur le mot, une fois par mot et par partie ; jamais en examen (le chrono tourne). */
  private confusionHint(w: WordState) {
    if (!w.confusion || w.confusionShown || this.exam || this.finished) return;
    w.confusionShown = true;
    const other = w.confusion.with;
    const els = () => w.cells.map((c) => this.cells.get(c)!.el);
    this.confusionBubble = showBubble({
      tip: { id: "confusion", help: "", text: [w.confusion.hint] },
      target: els,
      avoid: () => [this.anchor("keyboard")],
      ok: `comparer avec ${other}`,
      okNarrow: `≠ ${other}`,
      okAria: `Comparer ${w.answer} et ${other}`,
      lifeMs: 6000,
      onOk: () =>
        openCompare({
          expected: w.answer,
          other,
          fiche: ficheExists(w.theme, w.answer) ? () => openFiche(w.theme, w.answer, { force: true, exam: Boolean(this.exam) }) : undefined,
          onDone: () => {
            if (w.solved || this.finished) return;
            this.selectWord(w.index);
            this.cells.get(this.current.cell)?.el.focus({ preventScroll: true });
          },
        }),
    });
    this.confusionBubble.el.classList.add("cf-hint");
  }

  /** La bulle disparaît à la touche suivante. */
  private hideConfusion() {
    this.confusionBubble?.close();
    this.confusionBubble = null;
  }

  // ───────────────────────────── merge final (mot mystère)

  /**
   * Grille validée sans le merge final : vague verte « All checks have passed », cases dorées dans l'ordre,
   * puis la pull request s'ouvre d'elle-même : la fusion ne rapporte rien, seule la grille terminée est payée.
   */
  private askMystery(delay = 0) {
    this.emit({ type: "allSolved" });
    const early = this.mysteryFound; // merge final déjà trouvé : on joue quand même l'effet, puis on termine
    if (!early) this.mergeChip?.classList.add("wait");
    else document.documentElement.classList.add("typing-off"); // sinon le clavier sert au merge final
    this.say(early ? "Grille validée, tous les tests passent." : "Grille validée, tous les tests passent. Il reste le merge final.");
    const n = this.words.length;
    const boardWrap = this.fx.el.parentElement!;
    const golds = [...this.cells.values()].filter((c) => c.mystery.length).sort((a, b) => a.mystery[0] - b.mystery[0]);
    const banner = h("div", { class: "checks-banner" }, "✓ All checks have passed ", h("small", {}, `· ${n}/${n} mots`));
    const openPr = () => {
      if (this.finished) return;
      if (early) return this.finish(300);
      for (const c of golds) c.el.classList.add("gold-ready");
      this.guessMystery(this.grid.mystery.answer); // toutes les lettres sont là : la pull request s'ouvre seule
    };
    const chordAt = delay + 400, goldAt = chordAt + 500, step = goldStep(golds.length);
    sound.sfx("checks", chordAt, golds.length);
    if (reducedMotion()) {
      boardWrap.append(banner);
      return openPr();
    }
    // 1. vague verte en diagonale
    let last = 0;
    for (const c of this.cells.values()) {
      const el = c.el, at = delay + (c.r + c.c) * 45;
      last = Math.max(last, at);
      this.fx.later(at, () => {
        el.classList.add("fx-wave");
        // chaque effet retire sa propre classe : sur une grande grille, la vague et les cases dorées se chevauchent
        this.fx.later(700, () => el.classList.remove("fx-wave"));
      });
    }
    // 2. bandeau
    this.fx.later(chordAt, () => !this.finished && boardWrap.append(banner));
    // 3. cases dorées une à une, dans l'ordre des numéros
    golds.forEach((c, i) =>
      this.fx.later(goldAt + i * step, () => {
        c.el.classList.add("fx-goldon", "gold-ready");
        this.fx.later(650, () => c.el.classList.remove("fx-goldon"));
      }),
    );
    // 4. la PR attend le merge final
    this.fx.later(Math.max(last + 700, goldAt + golds.length * step + 200), openPr);
  }

  private guessMystery(raw: string) {
    this.settleHelp();
    if (this.finished) return;
    this.claimBonus();
    if (this.mysteryFound) return this.showToast("Merge final déjà trouvé : termine la grille !");
    const guess = normalize(raw);
    if (!guess) return;
    if (guess === this.grid.mystery.answer) {
      const bonus = this.gainNow();
      const gridDone = this.words.every((w) => w.solved);
      // #449 Les lettres trouvées vont dans les cases jaunes : verrouillées, sans pénalité (une lettre fausse est remplacée)
      const golds = [...this.cells.values()].filter((c) => c.mystery.length).sort((a, b) => a.mystery[0] - b.mystery[0]);
      for (const c of golds) {
        if (this.isLocked(c.key)) continue;
        c.value = c.answer;
        c.state = "empty";
        c.golden = true;
        this.paintCell(c);
      }
      this.refreshValidate();
      this.score += bonus;
      this.mysteryBonus = bonus;
      this.mysteryFound = true;
      if (this.mergeChip) this.mergeChip.hidden = true;
      this.mysteryMs = this.elapsedMs();
      this.opts.duel?.mystery();
      this.mysteryEarly = !gridDone && bonus > 0; // #732 il faut avoir deviné au moins une lettre
      if (THEMES.some((t) => t.id === this.grid.theme)) {
        unlockNotion(this.grid.theme, this.grid.mystery.answer);
        // #661 Le merge final entre aussi dans les dernières notions, à sa découverte seulement
        if (!loadWordHistory()[wordKey(this.grid.theme, this.grid.mystery.answer)]) recordWord(this.grid.theme, this.grid.mystery.answer, "solo", 0);
      }
      this.emit({ type: "mystery" });
      checkPromotion();
      this.setFact(`Merge final : ${this.grid.mystery.answer}`, this.grid.mystery.fact, this.grid.mystery.answer);
      this.say(bonus ? `Merge final trouvé, bonus ${fmtNumber(bonus)}.` : "Merge final trouvé.");
      vibrate([30, 50, 30, 50, 60]);
      this.inFlight += bonus;
      this.hudPrev.score = this.score;
      this.prPending = true;
      this.showPr();
    } else {
      const lost = this.mysteryLoss();
      this.score -= lost;
      this.refreshStats();
      sound.sfx("err");
      vibrate([40, 30, 40]);
      this.say(`${guess} : push refusé${lost ? `, −${lost}` : ""}.`);
    }
  }

  /** #723 La pull request s'ouvre et attend le joueur ; le chrono est arrêté tant qu'elle est là. */
  private showPr() {
    this.closeMerge();
    this.cardPending = true;
    this.pausedAt ??= performance.now();
    const root = document.documentElement;
    root.classList.add("typing-off", "merge-cine");
    this.scroller().scrollTo({ top: 0, behavior: "instant" });
    this.refreshCascade();
    closeBubble();
    this.prClose = openPrCard({ root: this.root, theme: this.grid.theme, answer: this.grid.mystery.answer, fact: this.grid.mystery.fact, branch: this.gridBranch(), onMerged: () => this.merged() });
    this.persist();
  }

  private merged() {
    if (!this.root.isConnected) return;
    this.prClose = undefined;
    this.prPending = false;
    this.startedAt += performance.now() - this.pausedAt!;
    this.pausedAt = undefined;
    const golds = [...this.cells.values()].filter((c) => c.mystery.length).sort((a, b) => a.mystery[0] - b.mystery[0]);
    for (const c of golds) c.el.classList.remove("gold-ready");
    const bonus = this.mysteryBonus;
    let ms = 0;
    if (reducedMotion()) {
      this.land(bonus);
      sound.sfx("merge");
    } else ms = this.celebrateMerge(golds, bonus);
    this.refreshCascade();
    if (this.words.every((w) => w.solved)) return this.finish(ms, 1500);
    this.persist();
    this.fx.later(ms, () => {
      // Trouvé avant la fin : la main revient au joueur
      this.cardPending = false;
      document.documentElement.classList.remove("merge-cine", "typing-off");
      const chip = h("p", { class: "merged-chip", role: "status" }, h("b", {}, "Merged."), " Termine la grille pour déployer");
      this.root.append(chip);
      this.fx.later(3000, () => chip.classList.add("out"));
      this.fx.later(3300, () => chip.remove());
      this.closeOut();
      this.paintSelection();
      document.documentElement.style.setProperty("--typing-h", `${this.typing.offsetHeight}px`); // le clavier revient : la page reprend sa hauteur avant le centrage
      this.centerGrid();
      this.keepCellVisible();
    });
  }

  // ───────────────────────────── fin de partie

  private finish(delay = 900, endAfter = 1800) {
    if (this.finished) return;
    this.claimBonus();
    document.documentElement.classList.add("typing-off"); // partie finie : plus de clavier
    this.closeMerge();
    this.finished = true;
    this.depChip?.remove();
    const durationMs = this.elapsedMs();
    this.opts.duel?.stop();
    // Les ◆ gardés sont déjà dans le score ; l'affichage les compte un par un
    const kept = reducedMotion() ? 0 : this.tokens;
    if (!this.exam) { this.score += SCORE.delivered; this.inFlight += SCORE.delivered; } // #732 la grille terminée
    this.score += this.tokens * SCORE.tokenLeft;
    this.score = Math.max(0, this.score);
    this.inFlight += Math.min(this.score, kept * SCORE.tokenLeft);
    if (kept) endAfter = Math.max(endAfter, CASH_AT_MS + 500 + kept * CASH_STEP_MS + 900); // le total reste lisible un instant
    this.refreshStats();
    const checks = checksOf({ errors: this.errors, mysteryEarly: this.mysteryEarly }, this.words.length);
    // #142 La partie est vraiment finie (grille complète et merge final trouvé) : mise en production, puis l'écran de fin
    this.fx.later(delay, () => this.deployBanner());
    const end = () => {
      if (this.showEnd !== end) return;
      this.showEnd = null;
      // Animation passée ou finie : le HUD de la grille relue montre le total
      this.root.querySelector(".deploy-dock")?.remove(); // il couvrirait « Voir le résultat » en relisant la grille
      this.cashed = this.tokens;
      this.paintDebugs();
      this.land(this.inFlight);
      this.onFinish({ score: this.score, ...checks, errors: this.errors, tokensLeft: this.tokens, mysteryEarly: this.mysteryEarly, bestStreak: this.bestStreak, durationMs, mysteryMs: this.mysteryMs, wordTimesMs: [...this.wordTimesMs] });
    };
    this.showEnd = end;
    setTimeout(end, delay + (reducedMotion() ? 900 : endAfter));
  }

  /** #142 Bandeau « Deployed to production », posé au-dessus de la grille, avec la récompense de la grille terminée. */
  private deployBanner() {
    if (!this.root.isConnected || this.exam) return;
    const banner = h(
      "div",
      { class: "deploy", role: "status" },
      h("span", { class: "dp-ic", "aria-hidden": "true" }, "✓"),
      h("strong", {}, "Deployed to production"),
      h("span", { class: "dp-pts" }, `+${fmtNumber(SCORE.delivered)}`),
    );
    this.land(SCORE.delivered);
    this.bumpScore();
    this.root.append(h("div", { class: "deploy-dock" }, banner));
    this.say("Deployed to production : partie terminée.");
    if (reducedMotion()) this.cashIn(banner);
    else this.fx.later(CASH_AT_MS, () => this.cashIn(banner));
  }

  /** #671 Les ◆ gardés éclatent un par un, +100 chacun. Animations réduites : le total tout de suite. */
  private cashIn(banner: HTMLElement) {
    const kept = this.tokens;
    if (!kept || !banner.isConnected) return;
    const still = reducedMotion();
    const row = gemRow(), sum = h("strong", {}, `+${still ? kept * SCORE.tokenLeft : 0}`);
    paintGems(row, kept);
    const line = h("div", { class: "dp-gems" }, row, h("span", {}, kept > 1 ? "debugs gardés" : "debug gardé"), sum);
    banner.after(line);
    this.revealAboveKeyboard(line);
    if (still) return;
    for (let i = 0; i < kept; i++)
      this.fx.later(500 + i * CASH_STEP_MS, () => {
        if (!line.isConnected) return;
        const gem = row.children[kept - 1 - i];
        burst(gem, 9);
        floatText(gem, `+${SCORE.tokenLeft}`);
        paintGems(row, kept - 1 - i);
        replay(gem, "gem-out");
        sum.textContent = `+${(i + 1) * SCORE.tokenLeft}`;
        replay(sum, "sum-pop");
        sound.sfx("ok", 0, i + 1);
        vibrate(20);
        this.cashed = i + 1;
        this.paintDebugs();
        this.land(SCORE.tokenLeft);
        this.bumpScore();
      });
  }

  // ───────────────────────────── infobulles de la barre du haut (#310)

  private hudTipCleanup?: () => void;
  private hudTip?: { chip: HTMLElement; pinned: boolean };
  private hudBubble?: HTMLElement;

  private hudTipData(kind: string): HudTip {
    switch (kind) {
      case "rule": return ruleTip(this.exam!.rule.name, this.exam!.rule.say);
      case "combo": return comboTip(this.multiplier());
      case "tokens": return tokensTip(this.tokens, this.streak, this.comboTokenGiven);
      case "errors": return errorsTip(this.errors, this.errorRule());
      default: return scoreTip(this.score);
    }
  }

  /** Ce que coûtent les erreurs ici : le check de la grille, le refus de l'examen ou le vert du Daily. */
  private errorRule(): ErrorRule {
    if (this.exam) return { kind: "exam", limit: this.exam.errorLimit };
    if (this.opts.daily) return { kind: "daily" };
    return { kind: "grid", max: maxErrors(this.words.length) };
  }

  /** Remplit la bulle et les aria-label des pastilles avec les valeurs réelles. */
  private refreshHudTip() {
    const hud = this.hudBubble?.parentElement;
    if (!hud || !this.hudBubble) return;
    for (const chip of hud.querySelectorAll<HTMLElement>("[data-tip]")) {
      const d = this.hudTipData(chip.dataset.tip!);
      chip.setAttribute("aria-label", d.label);
    }
    const cur = this.hudTip;
    if (!cur) return;
    const d = this.hudTipData(cur.chip.dataset.tip!);
    const b = this.hudBubble;
    b.replaceChildren(h("strong", { class: "ht-t" }, d.title));
    if (d.pips) b.append(h("span", { class: "ht-pips", "aria-hidden": "true" }, ...d.pips.map((on) => h("i", { class: on ? "on" : "" }, on ? "✗" : ""))));
    b.append(h("p", { class: "ht-x" }, d.text));
    if (d.ladder) b.append(h("p", { class: "ht-ladder" }, ...d.ladder.map((l) => h("span", { class: l.state }, l.v))));
    if (d.rows?.length) b.append(h("ul", { class: "ht-rows" }, ...d.rows.map((r) => h("li", { class: r.dim ? "dim" : "" }, r.text))));
  }

  private setupHudTips(hud: HTMLElement) {
    const bubble = h("div", { class: "hud-tip", role: "tooltip", id: "hud-tip", hidden: true });
    this.hudBubble = bubble;
    hud.append(bubble);
    const chips = [...hud.querySelectorAll<HTMLElement>("[data-tip]")];
    const phone = () => window.matchMedia("(max-width: 640px)").matches;
    const close = () => {
      this.hudTip = undefined;
      bubble.classList.remove("show");
      bubble.hidden = true;
      for (const c of chips) { c.setAttribute("aria-expanded", "false"); c.removeAttribute("aria-describedby"); }
    };
    const open = (chip: HTMLElement, pinned: boolean) => {
      this.dropTokenNote(); // l'infobulle prend la place de l'annonce
      this.hudTip = { chip, pinned };
      this.refreshHudTip();
      const kind = chip.dataset.tip;
      const right = (kind === "errors" || kind === "tokens") && phone();
      bubble.classList.toggle("right", right);
      bubble.hidden = false;
      const hr = hud.getBoundingClientRect();
      const cr = chip.getBoundingClientRect();
      // La bulle s'ouvre sous sa pastille : décalée si la flèche tomberait hors d'elle
      const ax = cr.left + cr.width / 2 - hr.left;
      const left = right ? 0 : Math.max(0, Math.round(ax - bubble.offsetWidth + 24));
      bubble.style.left = left ? `${left}px` : "";
      bubble.style.setProperty("--ax", `${Math.round(ax - left)}px`);
      bubble.style.setProperty("--ax-r", `${Math.round(hr.right - (cr.left + cr.width / 2))}px`);
      requestAnimationFrame(() => bubble.classList.add("show"));
      for (const c of chips) c.setAttribute("aria-expanded", String(c === chip));
      chip.setAttribute("aria-describedby", "hud-tip");
    };
    for (const chip of chips) {
      chip.setAttribute("aria-expanded", "false");
      chip.addEventListener("pointerenter", (e) => { if (e.pointerType === "mouse" && !this.hudTip?.pinned) open(chip, false); });
      chip.addEventListener("pointerleave", (e) => { if (e.pointerType === "mouse" && this.hudTip && !this.hudTip.pinned) close(); });
      chip.addEventListener("focus", () => { if (chip.matches(":focus-visible") && !this.hudTip?.pinned) open(chip, false); });
      chip.addEventListener("blur", () => { if (this.hudTip && !this.hudTip.pinned) close(); });
      chip.addEventListener("click", () => {
        if (this.hudTip?.chip === chip && this.hudTip.pinned) close();
        else open(chip, true);
      });
    }
    const onDown = (e: Event) => {
      if (this.hudTip && !(e.target as Element).closest?.("[data-tip], .hud-tip")) close();
    };
    const onEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape" && this.hudTip) { close(); e.stopPropagation(); }
    };
    document.addEventListener("pointerdown", onDown);
    document.addEventListener("keydown", onEsc, true);
    this.hudTipCleanup = () => {
      document.removeEventListener("pointerdown", onDown);
      document.removeEventListener("keydown", onEsc, true);
    };
  }

  // ───────────────────────────── affichage

  /** `delay` : le score affiché attend la fin de l'animation (les points « arrivent » dans le score). */
  private refreshStats(delay = 0) {
    this.hudBump(delay); // avant comboFx, qui oublie la série précédente
    this.tweenScore(delay);
    this.comboFx(delay);
    if (delay) window.setTimeout(() => this.paintDebugs(), delay);
    else this.paintDebugs();
    this.stats.errors.textContent = String(this.errors);
    this.refreshHudTip();
    this.debug.refresh(this.tokens, this.finished);
  }

  // ───────────────────────────── animations

  /** #239 Une pastille du HUD qui change rebondit ; une erreur qui casse le combo affiche « ✗ combo cassé ». */
  private hudBump(delay: number) {
    const prev = this.hudPrev;
    const bump = (el: HTMLElement, d = 0) => {
      if (reducedMotion()) return;
      window.setTimeout(() => {
        el.classList.remove("bump");
        void el.offsetWidth;
        el.classList.add("bump");
      }, d);
    };
    if (this.score !== prev.score) bump(this.stats.score.parentElement!, delay);
    if (this.errors > prev.errors) {
      const chip = this.stats.errors.parentElement!;
      bump(chip);
      if (this.prevStreak >= 1 && this.streak === 0 && !this.exam) {
        const r = chip.getBoundingClientRect();
        const f = h("span", { class: "hud-pop bad", "aria-hidden": "true", style: `left: ${Math.round(r.left)}px; top: ${Math.round(r.bottom - 4)}px` }, "✗ combo cassé");
        document.body.append(f);
        window.setTimeout(() => f.remove(), 1100);
      }
    }
    this.hudPrev = { score: this.score, errors: this.errors };
  }

  /** Le score affiché défile jusqu'à la vraie valeur. */
  private tweenScore(delay: number, duration = 550) {
    const id = ++this.scoreAnim;
    const target = this.score - this.inFlight; // #449 les points en vol ne sont pas encore arrivés
    this.stats.score.dataset.target = String(this.score); // valeur finale, pendant que l'affichage défile
    if (reducedMotion()) {
      this.shownScore = target;
      this.stats.score.textContent = fmtNumber(target);
      return;
    }
    window.setTimeout(() => {
      if (id !== this.scoreAnim) return;
      const from = this.shownScore;
      const t0 = performance.now();
      const tick = (now: number) => {
        if (id !== this.scoreAnim) return;
        const k = Math.min(1, (now - t0) / duration);
        this.shownScore = Math.round(from + (target - from) * (1 - Math.pow(1 - k, 3)));
        this.stats.score.textContent = fmtNumber(this.shownScore);
        if (k < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    }, delay);
  }

  // ───────────────────────────── jauge du combo (#127)

  private buildGauge(hudMsg: HTMLElement | null) {
    const dots = Array.from({ length: COMBO_MAX_STREAK }, () => h("span", { class: "cg-dot" }));
    const tier = h("span", { class: "cg-tier" });
    const msg = h("span", { class: "cg-msg", "aria-live": "polite" });
    const root = h("div", { class: "combo-gauge", role: "img" }, h("span", { class: "cg-lbl", "aria-hidden": "true" }, "combo"), h("span", { class: "cg-chain", "aria-hidden": "true" }, ...dots), tier, msg);
    this.gauge = { root, dots, tier, msg };
    this.paintGauge();
    if (!hudMsg) return root;
    hudMsg.append(msg);
    // hors-modele: bouton compact dans le bloc du clavier, maquette #605
    this.logOpen = h(
      "button",
      { type: "button", class: "gl-btn", "aria-haspopup": "dialog", onclick: () => this.showLog() },
      h("b", { "aria-hidden": "true" }, "$"),
      " git log",
      this.logCount,
    );
    return this.logOpen;
  }

  private paintGauge() {
    const n = Math.min(this.streak, COMBO_MAX_STREAK);
    // #605 L'anneau de la flamme, sur téléphone, suit la série
    this.stats.combo.parentElement?.style.setProperty("--fill", String(n / COMBO_MAX_STREAK));
    const mult = (s: number) => SCORE.combo[Math.min(s, SCORE.combo.length - 1)];
    this.gauge.dots.forEach((d, i) => {
      const on = i < n;
      d.classList.toggle("on", on);
      d.classList.toggle("gold", on && mult(i + 1) > 1 && mult(i + 1) < 3);
      d.classList.toggle("max", on && mult(i + 1) >= 3);
    });
    const name = COMBO_TIERS[this.multiplier()] ?? "";
    this.gauge.tier.textContent = name;
    this.gauge.root.classList.toggle("max", this.multiplier() >= 3);
    this.gauge.root.setAttribute("aria-label", `Série : ${this.streak} mot${this.streak > 1 ? "s" : ""} d'affilée, combo ×${fmtMult(this.multiplier())}${name ? `, palier ${name}` : ""}`);
  }

  /** Message court à côté de la jauge, qui disparaît tout seul. */
  private flashGauge(text: string, kind: "up" | "ko" | "tok") {
    const m = this.gauge.msg;
    m.textContent = text;
    m.className = "cg-msg";
    void m.offsetWidth;
    m.classList.add("show", kind);
    window.clearTimeout(Number(m.dataset.t));
    m.dataset.t = String(window.setTimeout(() => m.classList.remove("show"), 2200));
  }

  /** Combo : il grossit quand il monte (avec une flamme dès ×1.5), il se fissure quand on le perd. */
  private comboFx(delay: number) {
    const prev = this.prevStreak;
    this.prevStreak = this.streak;
    const val = this.stats.combo;
    const stat = val.parentElement!;
    const apply = () => {
      val.textContent = `×${fmtMult(this.multiplier())}`;
      stat.classList.toggle("hot", this.multiplier() > 1);
      this.paintGauge();
      const tier = Object.keys(COMBO_TIERS).map(Number).filter((m) => this.multiplier() >= m).length; // 0 à 4
      for (let i = 0; i <= 4; i++) stat.classList.toggle(`t${i}`, i === tier);
    };
    const bonusTold = Boolean(this.pointsMsg); // #671 main pleine au 5e mot : son message passe avant « combo ×3 »
    if (this.pointsMsg) {
      const msg = this.pointsMsg;
      this.pointsMsg = "";
      window.setTimeout(() => {
        this.flashGauge(msg, "tok");
        try {
          const r = this.fx.rel(this.stats.tokens);
          this.fx.float(`+${TOKEN_POINTS}`, "#f0b429", { x: r.left, y: r.top }, this.stats.score);
        } catch {
          /* le flottant est un plus */
        }
      }, reducedMotion() ? 0 : delay);
    }
    const replay = (cls: string) => {
      val.classList.remove("pop", "crack");
      void val.offsetWidth;
      val.classList.add(cls);
    };
    // Série perdue (#130) : la chaîne tremble puis se vide, « git reset --hard »
    if (prev >= 2 && this.streak === 0) {
      window.setTimeout(() => {
        const g = this.gauge.root;
        g.classList.remove("broken");
        void g.offsetWidth;
        if (!reducedMotion()) {
          g.classList.add("broken");
          stat.classList.remove("out");
          void stat.offsetWidth;
          stat.classList.add("out");
          window.setTimeout(() => stat.classList.remove("out"), 1900);
        }
        this.flashGauge(`git reset --hard · série de ${prev} perdue`, "ko");
      }, reducedMotion() ? 0 : delay);
    }
    // Son et ambiance suivent le combo
    const mult = (n: number) => SCORE.combo[Math.min(n, SCORE.combo.length - 1)];
    if (prev >= 2 && this.streak === 0) {
      sound.sfx("brk", delay);
      window.setTimeout(() => sound.crash(), delay);
    } else if (this.streak > prev && mult(this.streak) > mult(prev)) {
      sound.sfx("up", delay + 700, this.musicLevel());
      window.setTimeout(() => sound.setLevel(this.musicLevel()), delay);
    }
    if (prev >= 2 && this.streak === 0 && !reducedMotion()) {
      replay("crack");
      window.setTimeout(() => {
        apply();
        replay("pop");
      }, 650);
    } else if (this.streak > prev && SCORE.combo[Math.min(this.streak, SCORE.combo.length - 1)] > SCORE.combo[Math.min(prev, SCORE.combo.length - 1)]) {
      const reached = this.streak;
      window.setTimeout(() => {
        if (this.streak < reached) return; // série perdue entre-temps : « git reset --hard » garde la place
        apply();
        replay("pop");
        // Le nom du palier est déjà dans la pastille : elle s'anime, le message dit juste le combo
        stat.classList.remove("surge");
        void stat.offsetWidth;
        stat.classList.add("surge");
        this.gauge.tier.classList.remove("pop");
        void this.gauge.tier.offsetWidth;
        this.gauge.tier.classList.add("pop");
        if (!bonusTold) this.flashGauge(`combo ×${fmtMult(this.multiplier())}`, "up");
        this.emit({ type: "tier", mult: this.multiplier() });
      }, reducedMotion() ? 0 : delay);
    } else apply();
  }

  /**
   * #144 Case d'un mot validé : l'icône git-merge (Octicons) dans le coin, pour toujours. Avec un délai, elle naît
   * en grand au centre pendant que la lettre s'efface, puis glisse dans le coin. Une case partagée n'en a qu'une.
   */
  private mergeIcon(cell: Cell, delay: number | null) {
    if (cell.el.querySelector(".mi")) return;
    const icon = h("span", { class: delay === null ? "mi" : "mi born", "aria-hidden": "true", html: octicon("git-merge") });
    cell.el.append(icon);
    if (delay === null) return;
    icon.style.setProperty("--dl", `${delay}ms`);
    cell.letterEl.style.setProperty("--dl", `${delay}ms`);
    cell.letterEl.classList.add("mi-hide");
    this.fx.later(delay + 1100, () => {
      icon.classList.remove("born");
      cell.letterEl.classList.remove("mi-hide");
    });
  }

  /** Un grattement de disque dur par étape de la pipeline, calé sur l'animation. */
  private pipeSounds(steps: number) {
    for (let i = 0; i < steps; i++) sound.sfx("pipe", reducedMotion() ? i * 40 : i * STEP + RUN - 40);
  }

  /**
   * Pipeline de CI sur un mot : chaque lettre est une étape (orange qui tourne, puis ✓ vert).
   * Avec `failAt`, la pipeline s'arrête en rouge sur cette lettre et les étapes suivantes sont annulées.
   * Renvoie la durée de l'animation, pour que le score attende la fin.
   */
  private pipeline(w: WordState, failAt = -1, pts = 0): number {
    const cells = w.cells.map((c) => this.cells.get(c)!);
    const steps = failAt >= 0 ? failAt + 1 : cells.length;
    const end = (steps - 1) * STEP + RUN;
    const mult = this.multiplier(); // celui de ce mot, même si un autre mot est validé pendant l'animation
    if (reducedMotion()) return 0;
    cells.forEach((c, i) => {
      const el = c.el;
      const id = this.fx.tag(el);
      el.classList.remove("fx-job", "fx-fail", "fx-skip", "fx-conflict", ...LINT_CLASSES);
      el.querySelectorAll(".fx-spin, .fx-tick").forEach((n) => n.remove());
      void el.offsetWidth;
      if (failAt >= 0 && i > failAt) {
        el.style.animationDelay = `${end}ms`;
        el.classList.add("fx-skip");
      } else {
        const fail = i === failAt;
        el.style.animationDelay = `${i * STEP}ms`;
        el.classList.add("fx-job");
        if (fail) el.classList.add("fx-fail");
        // Mot validé : le ✓ de chaque étape est l'icône merge (#144), posée par solve() ; une case déjà mergée garde la sienne.
        if (failAt < 0 && el.querySelector(".mi")) return;
        const spin = h("span", { class: "fx-spin" });
        spin.style.animationDelay = `${i * STEP}ms, ${i * STEP}ms`;
        el.append(spin);
        if (failAt >= 0) {
          const tick = h("span", { class: fail ? "fx-tick ko" : "fx-tick" }, fail ? "✗" : "✓");
          tick.style.animationDelay = `${i * STEP + RUN - 40}ms`;
          el.append(tick);
        }
      }
      this.fx.later(end + 1500, () => {
        if (el.dataset.fx !== id) return;
        el.classList.remove("fx-job", "fx-fail", "fx-skip");
        el.style.animationDelay = "";
        el.querySelectorAll(".fx-spin, .fx-tick").forEach((n) => n.remove());
      });
    });

    // Statut de la CI au bout du mot : « en cours… » puis le badge build passing / failing
    const box = this.fx.union(cells.map((c) => c.el));
    const chip = h("div", { class: "fx-chip" }, h("span", { class: "run" }, "● CI · lint › test › build"));
    this.fx.placeNear(chip, box, w.dir === "across");
    this.fx.later(end, () => {
      const ok = failAt < 0;
      chip.replaceChildren(h("span", { class: "lbl" }, badge(ok)[0]), h("span", { class: ok ? "pass" : "failc" }, badge(ok)[1]));
      if (!ok) crash(cells.map((c) => c.el));
      chip.classList.remove("pop");
      void chip.offsetWidth;
      chip.classList.add("pop");
      // #129 #449 Les points du mot s'envolent vers le score, avec le multiplicateur du combo
      if (ok && pts) this.flyScore(cells.map((c) => c.el), pts, mult);
    });
    this.fx.later(end + 1500, () => {
      chip.classList.add("fx-out");
      this.fx.later(300, () => chip.remove());
    });
    return end + 200;
  }

  /** #443 Scanner du linter : un faisceau balaie le mot, les lettres tapées se retournent une à une, puis « lint clean ✓ » si tout est juste. */
  private scan(w: WordState, typed: Cell[], clean: boolean) {
    const at = (c: Cell) => (reducedMotion() ? 40 : LINT_STEP) * w.cells.indexOf(c.key) + 80;
    for (const c of typed) sound.sfx("lint", at(c), c.state === "correct" ? w.cells.indexOf(c.key) : -1);
    if (reducedMotion()) return;
    for (const c of typed) {
      const el = c.el;
      const id = this.fx.tag(el);
      el.classList.remove("fx-job", "fx-fail", "fx-skip", "fx-conflict");
      void el.offsetWidth;
      el.style.animationDelay = `${at(c)}ms`;
      el.classList.add("fx-lint", c.state === "correct" ? "lint-ok" : "lint-ko");
      this.fx.later(at(c) + LINT_HOLD, () => {
        if (el.dataset.fx !== id) return;
        el.classList.remove(...LINT_CLASSES);
        el.style.animationDelay = "";
      });
    }
    const across = w.dir === "across";
    const box = this.fx.union(w.cells.map((c) => this.cells.get(c)!.el));
    const width = box.right - box.left, height = box.bottom - box.top;
    const ms = w.cells.length * LINT_STEP + 80;
    const beam = h("div", { class: `lint-beam ${across ? "across" : "down"}` });
    Object.assign(beam.style, across ? { left: `${box.left}px`, top: `${box.top - 8}px`, height: `${height + 16}px` } : { left: `${box.left - 8}px`, top: `${box.top}px`, width: `${width + 16}px` });
    beam.style.setProperty("--run", `${(across ? width : height) - 6}px`);
    beam.style.animationDuration = `${ms}ms`;
    this.fx.el.append(beam);
    this.fx.later(ms, () => beam.remove());
    if (!clean) return;
    const stamp = h("div", { class: "lint-stamp" }, "lint clean ✓");
    this.fx.el.append(stamp);
    // Le tampon part grand puis tombe sur le mot : jamais plus large que la grille, même contre un bord
    const W = this.fx.el.clientWidth, sw = stamp.offsetWidth;
    const left = Math.max(0, Math.min(W - sw, (box.left + box.right - sw) / 2));
    stamp.style.left = `${left}px`;
    stamp.style.top = `${(box.top + box.bottom - stamp.offsetHeight) / 2}px`;
    const room = Math.min(left, W - sw - left) * 2 + sw;
    stamp.style.setProperty("--from", String(Math.max(1, Math.min(2.6, room / sw))));
    stamp.style.animationDelay = `${ms + 200}ms, ${ms + 1700}ms`;
    this.fx.later(ms + 2100, () => stamp.remove());
  }

  /** #449 Icônes Git du mot jusqu'au score. */
  private flyScore(cells: HTMLElement[], pts: number, mult: number) {
    if (!this.root.isConnected) return this.land(pts);
    const pill = this.stats.score.parentElement!;
    flyPoints(cells, pill, pts, mult, {
      note: (midi, delay) => this.root.isConnected && sound.sfx("pt", delay, midi),
      point: (i, delay) => this.root.isConnected && sound.sfx("point", delay, i),
      land: (share) => {
        this.land(share);
        this.bumpScore();
      },
    });
  }

  private bumpScore() {
    const pill = this.stats.score.parentElement!;
    pill.classList.remove("bump");
    void pill.offsetWidth;
    pill.classList.add("bump");
  }

  /** Des points arrivent : l'affichage les prend tout de suite. */
  private land(share: number) {
    this.inFlight = Math.max(0, this.inFlight - share);
    this.scoreAnim++;
    this.shownScore = this.score - this.inFlight;
    this.stats.score.textContent = fmtNumber(this.shownScore);
  }

  /** #449 Merge final : lettres dans les cases jaunes, branches vers le score, puis « merged +N ». Renvoie sa durée. */
  private celebrateMerge(golds: Cell[], bonus: number): number {
    const pill = this.stats.score.parentElement!;
    this.celebrating = true;
    this.root.classList.add("pfx-clip"); // lettres qui tombent et secousse ne dépassent pas de l'écran
    (document.activeElement as HTMLElement | null)?.blur?.(); // le clavier du téléphone laisse voir la grille
    this.scroller().scrollTo({ top: 0, behavior: "instant" });
    this.finaleLayer = mergeFinale(golds.map((c) => c.el), pill, bonus, {
      note: (midi, delay) => sound.sfx("pt", delay, midi),
      rise: (delay) => sound.sfx("rise", delay, 1),
      hit: () => {
        if (!this.root.isConnected) return;
        sound.sfx("merge", 0, 1);
        this.inFlight = Math.max(0, this.inFlight - bonus);
        this.tweenScore(0, 900);
        this.bumpScore();
        pill.classList.add("pfx-hot");
        const board = this.fx.el.parentElement!;
        board.classList.add("pfx-shake");
        this.fx.later(400, () => board.classList.remove("pfx-shake"));
        this.fx.later(1750, () => pill.classList.remove("pfx-hot"));
        this.fx.later(900, () => {
          this.celebrating = false;
          this.root.classList.remove("pfx-clip");
          if (this.pendingReveal?.isConnected) this.revealAboveKeyboard(this.pendingReveal);
          this.pendingReveal = undefined;
        });
      },
    });
    return HIT_AT + 900;
  }

  /** Conflit git : marqueurs <<<<<<< / >>>>>>> autour du mot, qui tremble et vire au rouge. */
  private conflict(w: WordState, penalty: string) {
    if (reducedMotion()) return;
    const els = w.cells.map((c) => this.cells.get(c)!.el);
    for (const el of els) {
      const id = this.fx.tag(el);
      el.classList.remove("fx-job", "fx-fail", "fx-skip", "fx-conflict", ...LINT_CLASSES);
      el.style.animationDelay = "";
      void el.offsetWidth;
      el.classList.add("fx-conflict");
      this.fx.later(1000, () => el.dataset.fx === id && el.classList.remove("fx-conflict"));
    }
    const box = this.fx.union(els);
    const W = this.fx.el.clientWidth, H = this.fx.el.clientHeight;
    const ours = h("div", { class: "fx-marker ours" }, "<<<<<<< HEAD (ta proposition)");
    const theirs = h("div", { class: "fx-marker theirs" }, ">>>>>>> main (attendu)");
    for (const [m, above] of [[ours, true], [theirs, false]] as const) {
      m.style.visibility = "hidden";
      this.fx.el.append(m);
      const mw = m.offsetWidth, mh = m.offsetHeight;
      m.style.left = `${Math.max(0, Math.min(W - mw, box.left))}px`;
      m.style.top = `${above ? Math.max(0, box.top - mh - 3) : Math.min(H - mh, box.bottom + 3)}px`;
      if (!above) m.style.animationDelay = "120ms";
      m.style.visibility = "";
      this.fx.later(1800, () => {
        m.classList.add("fx-out");
        this.fx.later(300, () => m.remove());
      });
    }
    this.fx.float(penalty, "#f85149", { x: box.left + 10, y: box.top - 10 }, this.stats.score, 200);
  }

  /** Fait défiler juste assez pour qu'un élément ne soit pas caché par le clavier à l'écran (téléphone) ni sous l'écran. */
  private revealAboveKeyboard(el: HTMLElement) {
    if (this.merging) return; // la saisie du merge final ne fait pas défiler la page
    if (this.celebrating) {
      this.pendingReveal = el;
      return;
    }
    const kb = this.floor();
    const bottom = el.getBoundingClientRect().bottom;
    const limit = Math.min(kb, window.innerHeight) - 12;
    const top = el.getBoundingClientRect().top;
    const behavior = reducedMotion() ? "auto" : "smooth";
    if (top < 0) this.scroller().scrollBy({ top: top - 12, behavior });
    else if (bottom > limit) this.scroller().scrollBy({ top: Math.min(bottom - limit, top - 12), behavior });
  }

  // ───────────────────────────── « Le savais-tu ? »
  // La carte reste affichée jusqu'à ce que le joueur la ferme ou qu'un autre mot soit trouvé.

  private showFact(w: WordState) {
    this.setFact(w.answer, w.fact, w.answer, w.theme);
  }

  private setFact(title: string, text: string, mot = "", theme = this.grid.theme) {
    this.fact.theme = theme;
    this.fact.title.innerHTML = `<span class="tag">Le savais-tu ?</span> ${escapeHtml(title)}`;
    this.fact.text.innerHTML = factHtml(text);
    this.fact.box.classList.remove("empty");
    this.fact.mot = mot;
    this.fact.more.hidden = !mot || !ficheExists(theme, mot);
  }

  private closeFact() {
    this.fact.box.classList.add("empty");
    this.fact.more.hidden = true;
    this.fact.title.innerHTML = `<span class="tag">Le savais-tu ?</span>`;
    this.fact.text.textContent = this.words.some((w) => w.solved)
      ? "Touche un mot validé (dans la grille ou la liste) pour relire son anecdote."
      : "Trouve un mot pour débloquer son anecdote.";
  }

  private showLog() {
    if (this.logSheet) {
      this.logOpen?.classList.remove("glow");
      this.logSheet.showModal();
      this.logSheet.focus(); // pas d'anneau de focus sur ✕ à l'ouverture
      return;
    }
    const wrap = this.root.querySelector<HTMLElement>("#git-log");
    if (!wrap) return;
    wrap.scrollIntoView({ behavior: "smooth", block: "start" });
    wrap.classList.remove("flash");
    void wrap.offsetWidth;
    wrap.classList.add("flash");
  }

  private toastTimer = 0;
  /** #514 La branche de la grille, celle sur laquelle on pousse le merge final : feat/fondations. */
  private gridBranch() {
    return this.grid.branch ?? "main"; // git init (sans nom de branche) : tout se passe sur main
  }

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

/** « ✓ grille gardée », 2,2 s, à l'arrivée sur l'accueil ou le Daily. */
function keptNote() {
  window.setTimeout(() => {
    document.querySelector(".kept-msg")?.remove();
    const el = h("p", { class: "kept-msg", role: "status" }, h("b", { "aria-hidden": "true" }, "✓ "), "grille gardée");
    document.body.append(el);
    window.setTimeout(() => el.remove(), KEPT_MS);
  }, 250);
}
