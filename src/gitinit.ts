// #174 git init : le tutoriel. Une vraie grille de 5 mots (COMMIT, GIT, BRANCH, HEAD, MERGE), les cases dorées forment INIT.
// On apprend en jouant : 9 bulles « hint: » pointent l'élément réel au moment où il sert. Impossible de le rater.
import { h } from "./dom";
import { Game } from "./game";
import { closeBubble, showBubble } from "./tips";
import { countInitDone } from "./funnel";
import { INIT_TIPS, MENU_TIP, loadOnboarding, markMet, markRead, markTip, saveOnboarding, type Tip } from "./onboarding";
import { reducedMotion } from "./fx";
import { sound } from "./audio";
import { checkIcon } from "./checks";
import type { Grid, Result } from "./types";
import { INIT_GRID } from "./initgrid";
import { unlockNotion } from "./notions";
import { ficheExists } from "./fiche";
import { checkPromotion, type GradeState } from "./grades";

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
/** Rang d'une bulle dans le tutoriel. */
const at = (id: string) => INIT_TIPS.findIndex((t) => t.id === id);

/** #487 La bulle « cascade » dit combien de mots celui-ci relie ; en animations réduites, rien n'explose. */
function cascadeText(n: number): Tip["text"] {
  const what = n > 1 ? `${n} mots déjà trouvés` : "1 mot déjà trouvé";
  const boom = reducedMotion() ? "donne un bonus" : "explose";
  return ["Ce mot relie ", [what, "g"], ` : commite, et ${n > 1 ? "chaque" : "la"} case partagée ${boom}. Plus tu en relies, plus ça rapporte.`];
}
/** La bulle « main » attend l'accueil, juste après le tutoriel. */
let homeTipPending = false;

/** #213 Les mots du tutoriel débloquent de vraies fiches de la branche Git (BRANCH : la fiche BRANCH). */
export const INIT_NOTIONS: [shown: string, mot: string][] = [["COMMIT", "COMMIT"], ["GIT", "GIT"], ["BRANCH", "BRANCH"], ["MERGE", "MERGE"], ["HEAD", "HEAD"], ["INIT", "INIT"]];

/** Le tutoriel est fini : les bulles qu'il a montrées ne reviennent pas en vraie partie, leurs entrées de git help sont lues. */
function complete() {
  countInitDone();
  saveOnboarding({ init: "done" });
  // #213 6 notions débloquées : le grade Stagiaire arrive par la règle normale, sur l'accueil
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
  const show = (id: string, target: () => HTMLElement | HTMLElement[] | null, extra: Extra = {}) => {
    const i = at(id);
    if (i <= step) return;
    step = i;
    showBubble({ tip: INIT_TIPS[i], target, avoid, count: `${i + 1}/${N}`, ...extra });
  };
  const current = (id: string) => step === at(id);
  /** La case dorée la plus haute : au-dessus d'elle, la bulle laisse le mot en cours visible. */
  const gold = [...INIT_GRID.mystery.cells].sort((a, b) => a[0] - b[0])[0];
  /** #487 La bulle attend la fin de la cascade en cours (au moins `min` ms) : rien ne la cache. */
  const calm = (fn: () => void, min = 0) =>
    window.setTimeout(() => {
      if (!game.root.isConnected) return;
      if (game.cascadeWait()) calm(fn);
      else fn();
    }, Math.max(min, game.cascadeWait()));
  /** #487 Avant le dernier mot : la bulle désigne sa pastille « merge N commits », dès qu'elle est là. */
  const cascadeTip = () => {
    const before = solved;
    const wait = () => {
      if (!game.root.isConnected || solved !== before) return;
      if (!game.anchor("cascade")) return void window.setTimeout(wait, 100);
      // Le temps que la pastille finisse d'arriver
      window.setTimeout(() => {
        if (!game.root.isConnected || solved !== before || !game.anchor("cascade")) return;
        show("cascade", () => game.anchor("cascade") ?? game.anchor("word"), { tip: { ...INIT_TIPS[at("cascade")], text: cascadeText(game.cascadeLinks()) } });
      }, 350);
    };
    wait();
  };

  const onFinish = (r: Result) => buildCard(r.score);
  game = new Game(INIT_GRID, onFinish, undefined, {
    branch: "main · git init",
    tokens: 3,
    topExtra: [skip],
    autoNext: true,
    onEvent: (e) => {
      if (e.type === "start") show("commit", () => game.anchor("commit"));
      if (e.type === "solved") {
        solved++;
        if (step >= 0) closeBubble(); // la bulle du mot précédent ne reste pas sur la cascade
        if (solved === 1) {
          const x = crossing(e.index);
          show("grille", () => game.cellEl(x.row, x.col), { tip: { ...INIT_TIPS[at("grille")], text: x.text } });
        }
        if (solved === 2) calm(() => show("combo", () => game.anchor("gauge"), { onOk: () => show("conflit", () => game.anchor("cluebar")) }));
        if (solved === 3)
          show("jetons", () => game.anchor("tool"), {
            ok: "Révéler une lettre",
            onOk: () => game.revealLetter(),
          });
        // #732 La pull request s'ouvre d'elle-même à la dernière case : « merge final » se découvre avant le dernier mot
        if (solved === INIT_GRID.words.length - 1) calm(() => show("merge", () => game.cellEl(gold[0], gold[1]), { onOk: cascadeTip }));
      }
      if (e.type === "debug" && current("jetons")) closeBubble(); // le panneau s'ouvre là où est la bulle
      if (e.type === "reveal" && current("jetons")) window.setTimeout(() => current("jetons") && closeBubble(), 1200);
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
    show("checks", () => checks, { avoid: () => [back] });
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

export function showHomeTip(row: HTMLElement | null) {
  // Les branches sous le commit initial restent visibles pendant la lecture
  const tip: Tip = { ...INIT_TIPS[at("main")], text: ["Voici tes branches. Commence par Git ou choisis la tienne : chaque notion débloquée te fait monter en ", ["grade", "g"], "."] };
  const last = () => row?.isConnected && showBubble({ tip, target: () => row, count: `${N}/${N}`, above: true });
  // #213 La promotion passe d'abord (une seule fois : rien sur un git init --replay déjà promu), puis la dernière bulle
  if (!checkPromotion({ modal: true, why: initWhy, onClose: last })) last();
}

/** « 6 notions débloquées avec git init : COMMIT, GIT, BRANCH, MERGE, HEAD et INIT. », si elles sont les seules. */
function initWhy(s: GradeState): string | undefined {
  if (s.unlocked !== INIT_NOTIONS.length) return undefined;
  const names = INIT_NOTIONS.map(([shown]) => shown);
  return `${names.length} notions débloquées avec git init : ${names.slice(0, -1).join(", ")} et ${names.at(-1)}.`;
}

const MENU_HINT_MS = 6000;

/**
 * #300 Une seule fois, au premier retour sur l'accueil après une grille finie (#590) : la bulle hint: désigne l'avatar
 * (git help, profil et réglages sont dans son menu), environ 6 s ou jusqu'à « Compris ».
 */
export function menuHint(finishedGrids: number): boolean {
  const s = loadOnboarding();
  if (!finishedGrids || s.init !== "done" || s.hintsOff || s.tips.includes(MENU_TIP.id)) return false;
  const av = document.querySelector<HTMLElement>(".appnav .ab-me, .appnav .ab-av");
  // Une fenêtre ouverte passe devant : la bulle attendra le retour suivant
  if (!av || document.querySelector('[aria-modal="true"]')) return false;
  markTip(MENU_TIP.id);
  showBubble({ tip: MENU_TIP, target: () => av, lifeMs: MENU_HINT_MS });
  return true;
}
