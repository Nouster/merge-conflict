// #174 git init : le tutoriel. Une vraie grille de 4 mots (COMMIT, GIT, BRANCH, MERGE), les cases dorées forment INIT.
// On apprend en jouant : 8 bulles « hint: » pointent l'élément réel au moment où il sert. Impossible de le rater.
import { h } from "./dom";
import { Game } from "./game";
import { closeBubble, showBubble } from "./tips";
import { INIT_TIPS, MENU_TIP, loadOnboarding, markMet, markRead, markTip, saveOnboarding, type Tip } from "./onboarding";
import { reducedMotion } from "./fx";
import { sound } from "./audio";
import { checkIcon } from "./checks";
import type { Grid, Result } from "./types";
import { unlockNotion } from "./notions";
import { ficheExists } from "./fiche";
import { checkPromotion, type GradeState } from "./grades";

export const INIT_GRID: Grid = {
  id: "init",
  theme: "init",
  level: 1,
  title: "git init",
  width: 7,
  height: 7,
  mystery: {
    answer: "INIT",
    clue: "La toute première commande d'un dépôt.",
    fact: "git init crée le dossier caché .git : tout l'historique du projet vivra dedans.",
    cells: [
      [1, 5],
      [4, 4],
      [2, 4],
      [2, 5],
    ],
  },
  // Dans l'ordre du tutoriel : après chaque mot, la partie passe au suivant
  words: [
    { number: 1, dir: "across", row: 2, col: 0, answer: "COMMIT", clue: "Enregistre un instantané de ton travail dans l'historique.", fact: "Chaque commit porte un identifiant unique, calculé à partir de son contenu : c'est le hash qu'on voit dans git log." },
    { number: 2, dir: "down", row: 0, col: 5, answer: "GIT", clue: "Le gestionnaire de versions créé par Linus Torvalds.", fact: "Linus Torvalds a écrit la première version de Git en 2005, en une dizaine de jours, pour gérer le noyau Linux." },
    { number: 4, dir: "across", row: 4, col: 1, answer: "BRANCH", clue: "Ligne de développement parallèle, à côté de main.", fact: "Créer une branche dans Git est quasi instantané : ce n'est qu'un petit fichier qui pointe vers un commit." },
    { number: 3, dir: "down", row: 2, col: 2, answer: "MERGE", clue: "Réunir deux branches en une seule.", fact: "Quand deux branches modifient la même ligne, Git ne choisit pas : c'est un conflit, à résoudre à la main." },
  ],
};

/**
 * Bulle « croisement » : la case que le mot trouvé partage avec un autre. L'autre mot n'est désigné que par son numéro,
 * jamais par sa réponse : le joueur peut commencer par n'importe lequel.
 */
function crossing(index: number): { row: number; col: number; text: Tip["text"] } {
  const cells = (w: Grid["words"][number]) =>
    [...w.answer].map((letter, i) => ({ letter, row: w.row + (w.dir === "down" ? i : 0), col: w.col + (w.dir === "across" ? i : 0) }));
  const found = INIT_GRID.words[index];
  for (const other of INIT_GRID.words) {
    if (other === found) continue;
    const x = cells(found).find((a) => cells(other).some((b) => a.row === b.row && a.col === b.col));
    if (x) {
      const label = `${other.number}${other.dir === "across" ? "→" : "↓"}`;
      return { row: x.row, col: x.col, text: ["Les mots se croisent : le ", [x.letter, "k"], ` de ${found.answer} est déjà en place dans ${label}.`] };
    }
  }
  throw new Error(`git init : ${found.answer} ne croise aucun mot`);
}

const N = INIT_TIPS.length;
/** La bulle « main » attend l'accueil, juste après le tutoriel. */
let homeTipPending = false;

/** #213 Les 5 mots du tutoriel débloquent de vraies fiches de la branche Git (BRANCH : la fiche BRANCHE). */
export const INIT_NOTIONS: [shown: string, mot: string][] = [["COMMIT", "COMMIT"], ["GIT", "GIT"], ["BRANCH", "BRANCHE"], ["MERGE", "MERGE"], ["INIT", "INIT"]];

/** Le tutoriel est fini : les bulles qu'il a montrées ne reviennent pas en vraie partie, leurs entrées de git help sont lues. */
function complete() {
  saveOnboarding({ init: "done" });
  // #213 5 notions débloquées : le grade Stagiaire arrive par la règle normale, sur l'accueil
  for (const [, mot] of INIT_NOTIONS) if (ficheExists("git", mot)) unlockNotion("git", mot);
  for (const t of INIT_TIPS) {
    markTip(t.id);
    markMet(t.help);
    markRead(t.help);
  }
  homeTipPending = true;
}

/** Lance git init. Renvoie la partie (pour la détruire en quittant l'écran). */
export function playInit(app: HTMLElement): Game {
  let step = -1;
  let solved = 0;
  let game: Game;
  const skip = h(
    "button",
    {
      class: "btn init-skip",
      type: "button",
      onclick: () => {
        closeBubble();
        if (!loadOnboarding().init) saveOnboarding({ init: "skipped" });
        location.hash = "#/";
      },
    },
    "Passer",
  );
  const avoid = () => [game.anchor("word"), game.anchor("keyboard")];
  type Extra = { tip?: Tip; ok?: string; onOk?: () => void; avoid?: () => (HTMLElement | HTMLElement[] | null)[] };
  const show = (i: number, target: () => HTMLElement | HTMLElement[] | null, extra: Extra = {}) => {
    if (i <= step) return;
    step = i;
    showBubble({ tip: INIT_TIPS[i], target, avoid, count: `${i + 1}/${N}`, ...extra });
  };

  const onFinish = (r: Result) => buildCard(r.score);
  game = new Game(INIT_GRID, onFinish, undefined, {
    branch: "main · git init",
    tokens: 3,
    topExtra: [skip],
    onEvent: (e) => {
      if (e.type === "start") show(0, () => game.anchor("commit"));
      if (e.type === "solved") {
        solved++;
        if (solved === 1) {
          const x = crossing(e.index);
          show(1, () => game.cellEl(x.row, x.col), { tip: { ...INIT_TIPS[1], text: x.text } });
        }
        if (solved === 2) show(2, () => game.anchor("gauge"), { onOk: () => show(3, () => game.anchor("cluebar")) });
        if (solved === 3)
          show(4, () => game.anchor("tool"), {
            ok: "Révéler une lettre",
            onOk: () => game.revealLetter(),
          });
      }
      if (e.type === "debug" && step === 4) closeBubble(); // le panneau s'ouvre là où est la bulle
      if (e.type === "reveal" && step === 4) window.setTimeout(() => step === 4 && closeBubble(), 1200);
      if (e.type === "allSolved") window.setTimeout(() => show(5, () => game.anchor("mystery")), reducedMotion() ? 0 : 1800);
      if (e.type === "mystery") closeBubble();
    },
  });
  game.mount(app);

  /** Fin : Build #1 · git init, ses 3 checks, puis retour sur main. */
  function buildCard(score: number) {
    complete();
    sound.sfx("end", 0, 3);
    const check = (name: string, i: number) => {
      const c = checkIcon("mck on");
      c.style.setProperty("--i", String(i));
      return h("li", { class: "ib-ck" }, c, name);
    };
    const checks = h("ul", { class: "checks ib-checks" }, check("grille-finie", 0), check("max-2-erreurs", 1), check("merge-anticipe", 2));
    const back = h("button", { class: "btn primary ib-main", type: "button", onclick: () => {
      overlay.remove();
      closeBubble();
      location.hash = "#/";
    } }, "git checkout main");
    const overlay = h(
      "div",
      { class: "hf-overlay ib-overlay" },
      h(
        "div",
        { class: "hf-pr ib-card", role: "dialog", "aria-modal": "true", "aria-label": "Build #1 · git init" },
        h("div", { class: "hf-prh" }, h("span", { class: "ib-badge" }, "✓ passed"), h("strong", { class: "hf-prt" }, "Build #1 · git init")),
        checks,
        h("p", { class: "ib-score" }, "score ", h("b", {}, String(score))),
        back,
      ),
    );
    document.body.append(overlay);
    show(6, () => checks, { avoid: () => [back] });
    back.focus({ preventScroll: true });
  }
  return game;
}

/** Accueil juste après git init : la dernière bulle désigne le commit initial sur main. */
export function takeInitHomeTip(): boolean {
  const v = homeTipPending;
  homeTipPending = false;
  return v;
}

export function showHomeTip(row: HTMLElement | null, play: () => void) {
  const last = () => row?.isConnected && showBubble({ tip: INIT_TIPS[7], target: () => row, count: `${N}/${N}`, ok: "Jouer", onOk: play });
  const tip = () => menuHint(last);
  // #213 La promotion passe d'abord (une seule fois : rien sur un git init --replay déjà promu), puis la dernière bulle
  if (!checkPromotion({ modal: true, why: initWhy, onClose: tip })) tip();
}

/** « 5 notions débloquées avec git init : COMMIT, GIT, BRANCH, MERGE et INIT. », si elles sont les seules. */
function initWhy(s: GradeState): string | undefined {
  if (s.unlocked !== INIT_NOTIONS.length) return undefined;
  const names = INIT_NOTIONS.map(([shown]) => shown);
  return `${names.length} notions débloquées avec git init : ${names.slice(0, -1).join(", ")} et ${names.at(-1)}.`;
}

const MENU_HINT_MS = 6000;

/**
 * #300 Fin de git init, une seule fois : la bulle hint: désigne l'avatar (git help, profil et réglages sont dans son menu),
 * environ 6 s ou jusqu'à « Compris », puis la suite.
 */
function menuHint(next: () => void) {
  const av = document.querySelector<HTMLElement>(".appnav .ab-me, .appnav .ab-av");
  if (!av || loadOnboarding().tips.includes(MENU_TIP.id)) return void next();
  markTip(MENU_TIP.id);
  let done = false;
  const go = () => {
    if (done) return;
    done = true;
    window.clearTimeout(timer);
    next();
  };
  const timer = window.setTimeout(go, MENU_HINT_MS);
  showBubble({ tip: MENU_TIP, target: () => av, lifeMs: MENU_HINT_MS, onOk: go });
}
