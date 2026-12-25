// #173 Mode Hotfix : deux incidents de prod par jour, à des heures imprévisibles, à partir du grade Alternant·e.
// Les règles pures (planning, chrono, SLA, grille) sont dans hotfixcore.ts ; ici, le stockage, l'accueil et la partie.
import { unlockAll } from "./testmode";
import { GRIDS, LEVELS, THEMES } from "./config";
import { clueHtml, h } from "./dom";
import { IS_DEVELOP } from "./env";
import { sound } from "./audio";
import { Beacon } from "./beacon";
import { reducedMotion, vibrate } from "./fx";
import { gradeState } from "./grades";
import { isNotionUnlocked } from "./notions";
import { gridSlot } from "./langcore";
import { slotProgress } from "./storage";
import { getPrefs } from "./settings";
import { octicon } from "./octicons";
import { shouldPlayIntro } from "./intro";
import { Game } from "./game";
import type { Grid } from "./types";
import {
  HOTFIX_BONUS,
  HOTFIX_PENALTY,
  HOTFIX_WORDS,
  advance,
  clockFor,
  crossed,
  drawIncident,
  emptyState,
  fmtClock,
  fmtMmss,
  hash32,
  hotfixTokens,
  dayOf,
  hotfixUnlocked,
  isPlayable,
  patchTag,
  remaining,
  slaFor,
  visibleIncidents,
  type HotfixState,
  type Incident,
  type LevelPool,
} from "./hotfixcore";

const KEY = IS_DEVELOP ? "merge-conflict:develop:hotfix:v1" : "merge-conflict:hotfix:v1";

const newDevice = () => {
  try {
    return crypto.randomUUID();
  } catch {
    return Math.random().toString(36).slice(2) + Date.now().toString(36);
  }
};

export function loadHotfix(): HotfixState {
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) {
      const v = JSON.parse(raw) as Partial<HotfixState>;
      if (v && typeof v.device === "string") return { ...emptyState(v.device), ...v } as HotfixState;
    }
  } catch {
    /* illisible : on repart de zéro */
  }
  const s = emptyState(newDevice());
  saveHotfix(s);
  return s;
}

function saveHotfix(s: HotfixState) {
  try {
    localStorage.setItem(KEY, JSON.stringify(s));
  } catch {
    /* navigation privée */
  }
}

/** git reset --hard : compteurs et incidents effacés (l'appareil garde ses heures d'incident du jour). */
export function resetHotfix() {
  const s = loadHotfix();
  saveHotfix({ ...emptyState(s.device), slots: s.slots, hintSeen: s.hintSeen });
}

/** Les mots déjà vus de chaque niveau, toutes branches mêlées, et les branches dont ce niveau a été joué. */
function pools(everyWord = false): LevelPool[] {
  const progress = slotProgress(); // #526 branches jouées dans une langue ou l'autre
  return LEVELS.map(({ level }) => {
    const grids = GRIDS.filter((g) => g.level === level);
    const seen = new Map<string, LevelPool["seen"][number]>();
    for (const g of grids)
      for (const w of g.words)
        if (!seen.has(w.answer) && (everyWord || isNotionUnlocked(g.theme, w.answer))) seen.set(w.answer, { answer: w.answer, clue: w.clue, fact: w.fact, theme: g.theme, alt: w.alt });
    return { level, played: grids.filter((g) => progress[gridSlot(g.id)]).map((g) => g.theme), seen: [...seen.values()] };
  });
}

/** #544 Mode test : fait tomber un incident tout de suite. Renvoie son numéro. */
export function testIncident(now = Date.now()): number | null {
  const state = loadHotfix();
  const body = drawIncident(pools(true), hash32(`test#${now}`));
  if (!body) return null;
  const n = ++state.count;
  state.incidents = [...state.incidents, { ...body, n, day: dayOf(now), slot: 0, at: now, status: "pending" as const }].slice(-6);
  saveHotfix(state);
  return n;
}

/** Fait tomber les incidents dus (et expirer les anciens). Renvoie l'état à jour et les incidents créés. */
export function syncHotfix(now = Date.now()): { state: HotfixState; created: Incident[] } {
  const state = loadHotfix();
  const created = advance(state, now, unlockAll() || hotfixUnlocked(gradeState().index), (_n, day, slot) => drawIncident(pools(), hash32(`${day}#${slot}#${state.device}`)));
  saveHotfix(state);
  if (created.length) notify(created[created.length - 1]);
  return { state, created };
}

function update(n: number, patch: (inc: Incident, s: HotfixState) => void) {
  const s = loadHotfix();
  const inc = s.incidents.find((i) => i.n === n);
  if (!inc) return;
  patch(inc, s);
  saveHotfix(s);
}

const label = (n: number) => `hotfix/incident-${n}`;
const title = (n: number) => `Incident #${n} : la prod est tombée !`;
const summary = (inc: Incident) => `Niveau ${inc.level} · ${HOTFIX_WORDS} mots à corriger · ${fmtClock(clockFor(inc.level))}. Disponible jusqu'à minuit.`;
const themeColor = (id: string) => THEMES.find((t) => t.id === id)?.color ?? "#8b949e";

// ───────────────────────────── notifications (opt-in)

/**
 * Notification système quand un incident tombe alors que l'onglet est en arrière-plan (réglage du profil, coupé par défaut).
 * Application fermée : il faudrait un serveur Web Push, pas encore en place.
 */
function notify(inc: Incident) {
  try {
    if (!getPrefs().notifications || typeof Notification === "undefined" || Notification.permission !== "granted" || !document.hidden) return;
    const body = summary(inc);
    const opts = { body, tag: label(inc.n), icon: "icons/icon-192.png" };
    if (navigator.serviceWorker?.controller) void navigator.serviceWorker.ready.then((r) => r.showNotification(title(inc.n), opts));
    else new Notification(title(inc.n), opts);
  } catch {
    /* pas de notification sur ce navigateur */
  }
}

/** Demande la permission du système (seulement quand le joueur active le réglage). */
export async function askNotificationPermission(): Promise<boolean> {
  try {
    if (typeof Notification === "undefined") return false;
    if (Notification.permission === "granted") return true;
    return (await Notification.requestPermission()) === "granted";
  } catch {
    return false;
  }
}

// ───────────────────────────── accueil : git graph

/** Ce que le git graph de l'accueil montre d'un incident. */
export interface GraphIncident {
  n: number;
  theme: string;
  level: number;
  status: Incident["status"];
  playable: boolean;
  clock: string;
  tag?: string;
  sla?: string;
  /** Fin pas encore vue sur l'accueil : la branche se merge (ou se ferme) sous les yeux du joueur. */
  fresh: boolean;
}

export function graphIncidents(state: HotfixState, now = Date.now()): GraphIncident[] {
  return visibleIncidents(state).map((inc) => ({
    n: inc.n,
    theme: inc.theme,
    level: inc.level,
    status: inc.status,
    playable: isPlayable(inc, now),
    clock: fmtClock(clockFor(inc.level)),
    tag: inc.tag,
    sla: inc.sla,
    fresh: inc.status !== "pending" && !inc.shown,
  }));
}

/** La fin de ces incidents a été vue sur l'accueil. */
export function markShown(state: HotfixState) {
  if (!state.incidents.some((i) => i.status !== "pending" && !i.shown)) return;
  for (const i of state.incidents) if (i.status !== "pending") i.shown = true;
  saveHotfix(state);
}

// ───────────────────────────── accueil : alerte, conseil, carte

const BELL = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/></svg>';

const start = (n: number) => {
  location.hash = `#/hotfix/${n}`;
};

/** Le premier incident encore jouable (le plus ancien d'abord : il expire le premier). */
const playable = (state: HotfixState, now = Date.now()) => state.incidents.find((i) => isPlayable(i, now));

/**
 * Accueil (#323) : plus de bandeau rouge. L'incident est une branche du git graph ; à l'arrivée son nœud bat 3 fois
 * (son et vibration du pager), puis reste immobile. Toucher la branche ouvre la carte « Fixer la prod ».
 * Repli : une pastille « Incident » dans la barre du haut quand la branche est hors de l'écran.
 */
export function hotfixHome(state: HotfixState) {
  const now = Date.now();
  const inc = playable(state, now);
  const slot = h("div", { class: "hf-slot" });
  const pill = h(
    "button",
    { class: "hf-pill", type: "button", hidden: true, "aria-label": "Ouvrir l'incident" },
    h("span", { class: "hf-bell", html: BELL }),
    "Incident",
  );
  let io: IntersectionObserver | null = null;
  const row = () => document.querySelector<HTMLElement>("button.gg-hotfix");
  pill.addEventListener("click", () => {
    const r = row();
    if (!r) return;
    r.scrollIntoView({ block: "center", behavior: reducedMotion() ? "auto" : "smooth" });
    r.click();
  });

  if (inc) {
    if (!state.hintSeen) {
      // Premier incident seulement : le conseil s'affiche une fois
      slot.append(hint());
      state.hintSeen = true;
      update(inc.n, (_x, s) => (s.hintSeen = true));
    }
    if (!inc.alerted) {
      update(inc.n, (x) => (x.alerted = true));
      // Le nœud bat 3 fois et le pager sonne une fois, quand l'intro de l'accueil a fini de se jouer
      afterIntro(() => {
        const r = row();
        if (!r?.isConnected) return;
        r.classList.add("hf-beat");
        window.setTimeout(() => r.classList.remove("hf-beat"), 3200);
        if (!pill.hidden) {
          pill.classList.add("ping");
          window.setTimeout(() => pill.classList.remove("ping"), 3200);
        }
        sound.sfx("pager");
        vibrate([180, 90, 180, 90, 180]);
      });
    }
  }

  return {
    top: slot,
    pill,
    /** À rappeler quand le graph est reconstruit : la pastille n'apparaît que si la branche est hors de l'écran. */
    watch() {
      io?.disconnect();
      const r = row();
      pill.hidden = true;
      if (!r || typeof IntersectionObserver === "undefined") return;
      io = new IntersectionObserver((es) => {
        const e = es[es.length - 1];
        pill.hidden = e.isIntersecting;
      });
      io.observe(r);
    },
    /** La carte de l'incident : à côté du graph sur ordinateur, sous le graph sur téléphone. */
    card(n: number, close: () => void): HTMLElement | null {
      const i = state.incidents.find((x) => x.n === n);
      if (!i || !isPlayable(i, Date.now())) return null;
      return h(
        "div",
        { class: "hf-card", role: "alert" },
        h("div", { class: "hf-cardtop" }, h("div", { class: "hf-plab" }, "INCIDENT EN PROD"), h("button", { class: "hf-close", type: "button", "aria-label": "Fermer", onclick: close }, "×")),
        h("h3", {}, title(i.n)),
        h("p", { class: "muted small" }, summary(i)),
        h("p", { class: "muted small" }, "Deux incidents par jour au maximum."),
        h("button", { class: "btn hf-go", type: "button", onclick: () => start(i.n) }, "Fixer la prod"),
      );
    },
  };
}

/** Attend la fin de l'intro de l'accueil (si elle se joue) avant de lancer `fn`. */
function afterIntro(fn: () => void) {
  const html = document.documentElement;
  const busy = () => html.classList.contains("intro-on") || shouldPlayIntro();
  if (!busy()) return void requestAnimationFrame(() => (busy() ? afterIntro(fn) : fn()));
  const mo = new MutationObserver(() => {
    if (busy()) return;
    mo.disconnect();
    fn();
  });
  mo.observe(html, { attributes: true, attributeFilter: ["class"] });
}

/** Conseil du premier incident, dans le style des lignes `hint:` de git. */
function hint() {
  const el = h(
    "div",
    { class: "hf-hint", role: "note" },
    h("span", {}, h("b", {}, "hint:"), " Les incidents tombent sans prévenir : touche la branche rouge du graph."),
    h("span", {}, h("b", {}, "hint:"), " Mot juste ", h("i", { class: "pos" }, `+${HOTFIX_BONUS} s`), ", erreur ", h("i", { class: "neg" }, `−${HOTFIX_PENALTY} s`), ". Merge avant la fin du chrono !"),
    h("span", {}, h("b", {}, "hint:"), " Le hotfix part d'un niveau déjà joué : plus il est haut, moins tu as de temps."),
    h("span", {}, h("b", {}, "hint:"), " Pour masquer ce message : ", h("button", { class: "hf-hbtn", type: "button", onclick: () => el.remove() }, "git config advice.hotfix false")),
  );
  return el;
}

// ───────────────────────────── la partie

const MERGE_ICON = octicon("git-merge");
const REVERT_ICON =
  '<svg viewBox="0 0 16 16" aria-hidden="true"><path fill="currentColor" d="M3.25 1A2.25 2.25 0 0 1 4 5.372v5.256a2.251 2.251 0 1 1-1.5 0V5.372A2.251 2.251 0 0 1 3.25 1Zm9.5 5.5a.75.75 0 0 1 .75.75v3.378a2.251 2.251 0 1 1-1.5 0V7.25a.75.75 0 0 1 .75-.75Zm-2.03-5.273a.75.75 0 0 1 1.06 0l.97.97.97-.97a.748.748 0 0 1 1.265.332.75.75 0 0 1-.205.729l-.97.97.97.97a.751.751 0 0 1-.018 1.042.751.751 0 0 1-1.042.018l-.97-.97-.97.97a.749.749 0 0 1-1.275-.326.749.749 0 0 1 .215-.734l.97-.97-.97-.97a.75.75 0 0 1 0-1.06ZM2.5 3.25a.75.75 0 1 0 1.5 0 .75.75 0 0 0-1.5 0ZM3.25 12a.75.75 0 1 0 0 1.5.75.75 0 0 0 0-1.5Zm9.5 0a.75.75 0 1 0 0 1.5.75.75 0 0 0 0-1.5Z"/></svg>';
const CHECK = '<svg viewBox="0 0 16 16" aria-hidden="true"><path fill="currentColor" d="M13.78 4.22a.75.75 0 0 1 0 1.06l-7.25 7.25a.75.75 0 0 1-1.06 0L2.22 9.28a.751.751 0 0 1 .018-1.042.751.751 0 0 1 1.042-.018L6 10.94l6.72-6.72a.75.75 0 0 1 1.06 0Z"/></svg>';
const CROSS = '<svg viewBox="0 0 16 16" aria-hidden="true"><path fill="currentColor" d="M3.72 3.72a.75.75 0 0 1 1.06 0L8 6.94l3.22-3.22a.749.749 0 0 1 1.275.326.749.749 0 0 1-.215.734L9.06 8l3.22 3.22a.749.749 0 0 1-.326 1.275.749.749 0 0 1-.734-.215L8 9.06l-3.22 3.22a.751.751 0 0 1-1.042-.018.751.751 0 0 1-.018-1.042L6.94 8 3.72 4.78a.75.75 0 0 1 0-1.06Z"/></svg>';

/** Circonférence de l'anneau du chrono (r = 20). */
const RING = 2 * Math.PI * 20;

/** Un hotfix en cours : le chrono, ses effets et la fin (PR mergée ou revert). */
export class HotfixRun {
  game: Game;
  private inc: Incident;
  private start: number;
  private timer = 0;
  private ended = false;
  private found: number[];
  private last: number;
  private lastBeat = -1;
  private quitEl: HTMLElement | null = null;
  private clock = h("span", { class: "hf-clock", role: "timer", "aria-label": "Chrono" });
  private ringEl: HTMLElement;
  private ringFg: SVGCircleElement;
  private count: HTMLElement;
  private live = h("div", { class: "sr-only", "aria-live": "assertive" });
  private layer = h("div", { class: "hf-layer", "aria-hidden": "true" });
  private beacon: Beacon;
  private lastSec = -1;

  constructor(private app: HTMLElement, inc: Incident) {
    this.inc = inc;
    this.start = clockFor(inc.level);
    this.found = [...(inc.found ?? [])];
    this.count = h("span", { class: "hf-count" }, `${this.found.length}/${HOTFIX_WORDS}`);
    this.ringEl = h(
      "div",
      { class: "hf-ring", role: "img", "aria-label": `${this.found.length} mots sur ${HOTFIX_WORDS}` },
      h("span", {
        html: `<svg viewBox="0 0 46 46" aria-hidden="true"><circle cx="23" cy="23" r="20" class="bg"/><circle cx="23" cy="23" r="20" class="fg" stroke-dasharray="${RING.toFixed(1)}" transform="rotate(-90 23 23)"/></svg>`,
      }),
      this.count,
    );
    this.ringFg = this.ringEl.querySelector<SVGCircleElement>("circle.fg")!;
    const grid: Grid = {
      id: `hotfix-${inc.n}`,
      theme: inc.theme,
      level: inc.level,
      title: `Incident #${inc.n}`,
      width: inc.width,
      height: inc.height,
      mystery: { answer: "", clue: "", fact: "", cells: [] },
      words: inc.words,
    };
    this.game = new Game(grid, () => {}, {
      branch: label(inc.n),
      tokens: hotfixTokens(gradeState().index),
      clock: this.clock,
      ring: this.ringEl,
      onWord: (ok, i) => this.onWord(ok, i),
      onSolved: () => this.win(),
      onBack: () => this.askQuit(),
    });
    this.last = inc.deadline ? remaining(inc.deadline, Date.now()) : this.start;
    this.beacon = new Beacon(() => this.rem());
  }

  /** Temps restant au chrono, en secondes. */
  private rem() {
    return this.inc.deadline === undefined ? this.start : remaining(this.inc.deadline, Date.now());
  }

  mount() {
    this.game.mount(this.app);
    this.app.prepend(this.beacon.el);
    this.app.append(this.layer, this.live);
    if (this.found.length) this.game.restore(this.found);
    this.paint(this.last);
    if (this.inc.deadline !== undefined) this.run();
    else this.countdown();
  }

  destroy() {
    window.clearInterval(this.timer);
    this.timer = 0;
    sound.stopIncident();
    this.beacon.destroy();
    this.game.destroy();
    document.querySelector(".hf-overlay")?.remove();
  }

  /** Le joueur quitte l'écran pendant le hotfix : confirmation d'abord (le chrono continue). */
  guard(): boolean {
    if (this.ended) return false;
    this.askQuit();
    return true;
  }

  get active() {
    return !this.ended;
  }

  // ── compte à rebours, puis chrono

  private countdown() {
    this.game.freeze(true);
    const n = h("span", { class: "hf-cdn" });
    const overlay = h("div", { class: "hf-cd", role: "status", "aria-live": "polite" }, n);
    this.app.append(overlay);
    const steps = ["3", "2", "1", "git checkout -b hotfix"];
    const show = (i: number) => {
      n.textContent = steps[i];
      n.className = `hf-cdn k${i % 2}${i === 3 ? " go" : ""}`;
      sound.sfx(i === 3 ? "go" : "tick");
    };
    let i = 0;
    show(0);
    const iv = window.setInterval(() => {
      i++;
      if (i < steps.length) return show(i);
      window.clearInterval(iv);
      overlay.remove();
      if (this.ended) return;
      const now = Date.now();
      update(this.inc.n, (x) => {
        x.startedAt = now;
        x.deadline = now + this.start * 1000;
        x.found = [];
        x.snoozed = true; // plus d'alerte pour cet incident
      });
      this.inc.startedAt = now;
      this.inc.deadline = now + this.start * 1000;
      this.game.freeze(false);
      this.run();
    }, 750);
  }

  private run() {
    this.tick();
    this.timer = window.setInterval(() => this.tick(), 200);
    // #204 Musique d'incident ; les gyrophares tournent sur ses temps
    sound.startIncident(() => this.rem(), (b, ms) => this.beacon.beat(b, ms));
  }

  private tick() {
    if (this.ended || this.inc.deadline === undefined) return;
    const rem = remaining(this.inc.deadline, Date.now());
    this.paint(rem);
    // #204 À 30 s, les gyrophares prennent le relais du flash (annonce gardée pour les lecteurs d'écran)
    if (crossed(this.last, rem, 30)) this.live.textContent = "Plus que 30 secondes.";
    if (crossed(this.last, rem, 10)) this.flash("10 secondes !", "Plus que 10 secondes.");
    const sec = Math.ceil(rem);
    // Sans musique d'incident : un battement de cœur par seconde sous 30 s, une pulsation de gyrophare par seconde
    if (!sound.incidentPlaying) {
      if (rem > 0 && rem <= 30 && sec !== this.lastBeat) {
        this.lastBeat = sec;
        sound.sfx("beat");
      }
      if (sec !== this.lastSec) this.beacon.beat(sec, 1000);
    }
    if (sec !== this.lastSec) this.beacon.tick();
    this.lastSec = sec;
    this.last = rem;
    if (rem <= 0) this.lose("timeout");
  }

  private paint(rem: number) {
    this.clock.textContent = fmtMmss(Math.ceil(rem));
    const ratio = Math.min(1, rem / this.start);
    this.ringFg.setAttribute("stroke-dashoffset", (RING * (1 - ratio)).toFixed(1));
    // Le cœur bat plus vite quand le temps file
    this.ringEl.style.setProperty("--beat", `${(0.35 + ratio * 0.9).toFixed(2)}s`);
    this.game.root.classList.toggle("hot", rem <= 30);
  }

  // ── effets

  private onWord(ok: boolean, index: number) {
    if (this.ended || this.inc.deadline === undefined) return;
    const delta = (ok ? HOTFIX_BONUS : -HOTFIX_PENALTY) * 1000;
    this.inc.deadline += delta;
    if (ok && !this.found.includes(index)) this.found.push(index);
    const deadline = this.inc.deadline, found = [...this.found];
    update(this.inc.n, (x) => {
      x.deadline = deadline;
      x.found = found;
    });
    this.count.textContent = `${this.found.length}/${HOTFIX_WORDS}`;
    this.ringEl.setAttribute("aria-label", `${this.found.length} mots sur ${HOTFIX_WORDS}`);
    this.delta(ok ? `+${HOTFIX_BONUS} s` : `−${HOTFIX_PENALTY} s`, ok);
    sound.sfx(ok ? "hit" : "miss");
    if (ok) this.beacon.hit();
    else this.beacon.miss();
    if (ok && this.found.length === HOTFIX_WORDS - 1) this.flash("Dernier bug !", "Plus qu'un mot.");
    this.tick();
  }

  /** +10 s ou −5 s qui flotte au-dessus du chrono, puis disparaît (même sans animation). */
  private delta(text: string, ok: boolean) {
    const el = h("span", { class: `hf-delta ${ok ? "pos" : "neg"}` }, text);
    this.ringEl.parentElement?.append(el);
    window.setTimeout(() => el.remove(), 1100);
  }

  /** Flash d'une seconde au centre de l'écran, avec un son, et annoncé aux lecteurs d'écran. */
  private flash(text: string, say: string) {
    this.layer.querySelector(".hf-flash")?.remove();
    const el = h("span", { class: "hf-flash" }, text);
    this.layer.append(el);
    sound.sfx("flash");
    this.live.textContent = say;
    window.setTimeout(() => el.remove(), 1100);
  }

  // ── sortie

  private askQuit() {
    if (this.ended || this.quitEl) return;
    this.game.freeze(true);
    const rest = h("span", { class: "hf-rest" });
    const paint = () => {
      rest.textContent = `reste ${fmtMmss(Math.ceil(this.inc.deadline === undefined ? this.start : remaining(this.inc.deadline, Date.now())))}`;
    };
    paint();
    const iv = window.setInterval(() => (this.quitEl ? paint() : window.clearInterval(iv)), 250);
    const close = () => {
      this.quitEl?.remove();
      this.quitEl = null;
      window.clearInterval(iv);
      if (!this.ended && this.inc.deadline !== undefined) this.game.freeze(false);
    };
    const stay = h("button", { class: "hf-qbtn stay", type: "button", onclick: close }, "Continuer le fix");
    this.quitEl = h(
      "div",
      { class: "hf-overlay" },
      h(
        "div",
        { class: "hf-quit", role: "alertdialog", "aria-modal": "true", "aria-labelledby": "hf-qt", "aria-describedby": "hf-qd" },
        h("h2", { id: "hf-qt" }, "Abandonner le hotfix ?"),
        h("p", { id: "hf-qd", class: "muted" }, "Le chrono continue pendant que tu hésites. Abandonner, c'est un rollback de la prod, sans nouvel essai."),
        rest,
        h(
          "div",
          { class: "hf-qa" },
          stay,
          h("button", {
            class: "hf-qbtn out",
            type: "button",
            onclick: () => {
              close();
              this.lose("revert");
            },
          }, "git revert"),
        ),
      ),
    );
    this.quitEl.addEventListener("keydown", (e) => {
      if (e.key === "Escape") close();
    });
    document.body.append(this.quitEl);
    stay.focus();
  }

  private finish() {
    this.ended = true;
    window.clearInterval(this.timer);
    this.timer = 0;
    this.game.stop();
    this.quitEl?.remove();
    this.quitEl = null;
  }

  private win() {
    if (this.ended) return;
    const seconds = Math.max(1, Math.round((Date.now() - (this.inc.startedAt ?? Date.now())) / 1000));
    const sla = slaFor(seconds);
    let tag = "";
    update(this.inc.n, (x, s) => {
      s.patch++;
      tag = patchTag(s.patch);
      x.status = "won";
      x.seconds = seconds;
      x.sla = sla;
      x.tag = tag;
      x.found = [...this.found];
    });
    this.finish();
    sound.stopIncident();
    this.beacon.end(true);
    sound.sfx("win");
    this.card(
      "merged",
      h("span", { class: "hf-badge merged" }, h("span", { html: MERGE_ICON }), "Merged"),
      h("p", { class: "hf-prb" }, h("span", { class: "hf-ref" }, label(this.inc.n)), " → main"),
      h(
        "div",
        { class: "hf-checks" },
        h("span", { class: "hf-ck c0" }, h("span", { html: CHECK }), `${HOTFIX_WORDS}/${HOTFIX_WORDS} bugs corrigés`),
        h("span", { class: "hf-ck c1" }, h("span", { html: CHECK }), "deploy production · ", h("b", { class: "hf-tag" }, tag)),
        h("span", { class: "hf-ck c2" }, h("span", { html: CHECK }), h("b", { class: `hf-sla ${sla.toLowerCase()}` }, `SLA ${sla}`), ` · résolu en ${seconds} s`),
      ),
    );
  }

  private lose(why: "timeout" | "revert") {
    if (this.ended) return;
    const missed = this.game.missedWords();
    update(this.inc.n, (x) => {
      x.status = "lost";
      x.found = [...this.found];
    });
    this.finish();
    sound.stopIncident();
    this.beacon.end(false);
    sound.sfx("lose");
    this.card(
      "reverted",
      h("span", { class: "hf-badge reverted" }, h("span", { html: REVERT_ICON }), "Reverted"),
      h("p", { class: "hf-prb hf-ko" }, h("span", { html: CROSS }), why === "timeout" ? "timeout · rollback de la prod" : "git revert · rollback de la prod"),
      h(
        "div",
        { class: "hf-pm" },
        h("h3", {}, "## Post-mortem"),
        ...missed.map((w) => {
          // #177 La définition du hotfix, puis celle d'origine quand c'était une alternative
          const orig = this.inc.words.find((x) => x.answer === w.answer)?.orig;
          return h(
            "div",
            { class: "hf-pmr" },
            h("span", { class: "hf-dot", style: `--c: ${themeColor(w.theme)}`, title: w.theme }),
            h("b", {}, w.answer),
            h("span", { class: "hf-pmc" }, h("span", { class: "muted", html: clueHtml(w.clue) }), orig ? h("span", { class: "hf-orig" }, "définition d'origine : ", h("span", { html: clueHtml(orig) })) : null),
          );
        }),
      ),
    );
  }

  /** Carte de pull request (mergée ou annulée), avec un seul bouton : git checkout main. */
  private card(kind: "merged" | "reverted", badge: HTMLElement, ...body: HTMLElement[]) {
    const back = h("button", { class: "btn hf-main", type: "button", onclick: () => (location.hash = "#/") }, "git checkout main");
    const overlay = h(
      "div",
      { class: "hf-overlay" },
      h(
        "div",
        { class: `hf-pr ${kind}`, role: "dialog", "aria-modal": "true", "aria-label": kind === "merged" ? `Incident #${this.inc.n} résolu` : `Incident #${this.inc.n} : rollback` },
        h("div", { class: "hf-prh" }, badge, h("strong", { class: "hf-prt" }, `fix: incident #${this.inc.n}`)),
        ...body,
        back,
      ),
    );
    document.body.append(overlay);
    back.focus();
  }
}

/** Lance (ou reprend) le hotfix n, s'il est encore jouable. */
export function openHotfix(app: HTMLElement, n: number): HotfixRun | null {
  const { state } = syncHotfix();
  const inc = state.incidents.find((i) => i.n === n);
  if (!inc || !isPlayable(inc, Date.now())) return null;
  const run = new HotfixRun(app, inc);
  run.mount();
  return run;
}
