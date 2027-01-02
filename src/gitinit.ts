// #174 git init : le tutoriel. Une vraie grille de 5 mots (COMMIT, GIT, BRANCH, HEAD, MERGE), les cases dorées forment INIT.
// #818 On apprend en jouant : 3 bulles courtes sans bouton, la lettre partagée et les cases dorées qui pulsent.
import { homeTile } from "./hometile";
import { h } from "./dom";
import { Game } from "./game";
import { closeBubble, showBubble } from "./tips";
import { clearWord } from "./guide";
import { countInitDone } from "./funnel";
import { INIT_TIPS, loadOnboarding, markMet, markRead, markTip, saveOnboarding, type Tip } from "./onboarding";
import { sound } from "./audio";
import { checkIcon } from "./checks";
import type { Result } from "./types";
import { INIT_GRID } from "./initgrid";
import { unlockNotion } from "./notions";
import { ficheExists } from "./fiche";
import { checkPromotion, type GradeState } from "./grades";

/** La bulle « première grille » attend l'accueil, juste après le tutoriel. */
let homeTipPending = false;

/** #213 Les mots du tutoriel débloquent de vraies fiches de la branche Git (BRANCH : la fiche BRANCH). */
export const INIT_NOTIONS: [shown: string, mot: string][] = [["COMMIT", "COMMIT"], ["GIT", "GIT"], ["BRANCH", "BRANCH"], ["MERGE", "MERGE"], ["HEAD", "HEAD"], ["INIT", "INIT"]];

/** Le tutoriel est fini : les bulles qu'il a montrées ne reviennent pas en vraie partie, leurs entrées de git help sont lues. */
function complete() {
  countInitDone();
  saveOnboarding({ init: "done" });
  // #213 6 notions débloquées : le grade Stagiaire arrive par la règle normale, sur l'accueil
  for (const [, mot] of INIT_NOTIONS) if (ficheExists("git", mot)) unlockNotion("git", mot);
  for (const t of Object.values(INIT_TIPS)) {
    markTip(t.id);
    markMet(t.help);
    markRead(t.help);
  }
  homeTipPending = true;
}

/** Lance git init. Renvoie la partie (pour la détruire en quittant l'écran). */
export function playInit(app: HTMLElement): Game {
  let solved = 0;
  let mystery = false;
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
  const show = (tip: Tip, target: () => HTMLElement | HTMLElement[] | null) => {
    showBubble({ tip, target, ok: null, avoid: () => [game.anchor("word"), game.anchor("keyboard")] });
    clearWord(game);
  };
  /** Après la cascade en cours, et seulement si le joueur n'a pas déjà trouvé le mot suivant. */
  const calm = (fn: () => void) => {
    const at = solved;
    const go = () => {
      if (!game.root.isConnected || solved !== at) return;
      const wait = game.cascadeWait();
      if (wait) window.setTimeout(go, Math.min(wait, 150));
      else fn();
    };
    window.setTimeout(go, 100);
  };
  const clearPulse = () => game.root.querySelectorAll(".it-share, .it-gold").forEach((c) => c.classList.remove("it-share", "it-gold"));
  const showing = (tip: Tip) => document.querySelector(`.tip-bubble[data-tip="${tip.id}"]`) !== null;

  const onFinish = (r: Result) => buildCard(r.score);
  game = new Game(INIT_GRID, onFinish, undefined, {
    branch: "main · git init",
    tokens: 3,
    topExtra: [skip],
    autoNext: true,
    fromStart: true,
    onEvent: (e) => {
      if (e.type === "start") show(INIT_TIPS.commit, () => game.anchor("commit"));
      if (e.type === "solved") {
        solved++;
        closeBubble();
        clearPulse();
        // 2e mot : aucune bulle, la lettre déjà en place pulse dans le mot à trouver
        if (solved === 1)
          calm(() => (game.anchor("word") as HTMLElement[] | null)?.filter((c) => c.classList.contains("locked")).forEach((c) => c.classList.add("it-share")));
        // 3e mot : il manque encore une lettre dorée, deviner maintenant rapporte
        if (solved === 2)
          calm(() => {
            if (mystery) return;
            for (const [r, c] of INIT_GRID.mystery.cells) game.cellEl(r, c)?.classList.add("it-gold");
            show(INIT_TIPS.merge, () => game.anchor("mystery"));
          });
        if (solved === 3) calm(() => show(INIT_TIPS.jetons, () => game.anchor("tool")));
        // 5e mot : rien, la cascade fait le final
      }
      // Le geste est fait : la bulle s'en va
      if (e.type === "debug" && showing(INIT_TIPS.jetons)) closeBubble();
      if (e.type === "merge" || e.type === "mystery") {
        if (e.type === "mystery") mystery = true;
        if (showing(INIT_TIPS.merge)) closeBubble();
        clearPulse();
      }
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
    const back = homeTile({
      onPress: () => {
        overlay.remove();
        closeBubble();
        location.hash = "#/";
      },
    });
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
    back.focus({ preventScroll: true });
  }
  return game;
}

/** Accueil juste après git init : la promotion Stagiaire passe avant la bulle. */
export function takeInitHomeTip(): boolean {
  const v = homeTipPending;
  homeTipPending = false;
  return v;
}

/** #213 Une seule fois : rien sur un git init --replay déjà promu. */
export function initPromotion() {
  checkPromotion({ modal: true, why: initWhy });
}

/** « 6 notions débloquées avec git init : COMMIT, GIT, BRANCH, MERGE, HEAD et INIT. », si elles sont les seules. */
function initWhy(s: GradeState): string | undefined {
  if (s.unlocked !== INIT_NOTIONS.length) return undefined;
  const names = INIT_NOTIONS.map(([shown]) => shown);
  return `${names.length} notions débloquées avec git init : ${names.slice(0, -1).join(", ")} et ${names.at(-1)}.`;
}
