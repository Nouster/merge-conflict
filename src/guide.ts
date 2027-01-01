// #818 Accompagnement du joueur : des bulles courtes, espacées, dans les vraies parties et sur l'accueil.
import { reducedMotion } from "./fx";
import type { Game, GameEvent } from "./game";
import { canShow, homeHint, spend, startPace, type HomeHint } from "./guidecore";
import { introClosed } from "./intro";
import { GAME_TIPS, HOME_TIPS, loadOnboarding, markMet, markTip } from "./onboarding";
import { loadProgress } from "./storage";
import { closeBubble, showBubble } from "./tips";

const LIFE_MS = 6000;
/** Temps pendant lequel un mot reliant deux mots trouvés doit rester choisi. */
const CASCADE_HOLD_MS = 900;
/** Ce qui parle déjà, ou passe devant : la bulle attend l'occasion suivante. */
const BUSY = '.tip-bubble, .lang-hint, .hud-tip:not([hidden]), .tok-note:not(:empty), [aria-modal="true"], dialog[open], .gh-overlay, .ab-menu';

const seen = (id: string) => {
  const s = loadOnboarding();
  return s.hintsOff || s.tips.includes(id);
};

/** Petit écran : si la bulle touche le mot à trouver, la grille (pas la page) remonte juste assez. */
export function clearWord(g: Game) {
  window.setTimeout(() => {
    const b = document.querySelector(".tip-bubble")?.getBoundingClientRect();
    const cells = (g.anchor("word") as HTMLElement[] | null)?.map((c) => c.getBoundingClientRect());
    if (!b || !cells?.length || !g.anchor("keyboard")) return;
    const low = Math.max(...cells.map((r) => r.bottom)), high = Math.min(...cells.map((r) => r.top));
    const across = Math.min(...cells.map((r) => r.left)) < b.right && Math.max(...cells.map((r) => r.right)) > b.left;
    if (across && high < b.bottom && low > b.top) g.root.scrollBy({ top: low - b.top + 10, behavior: reducedMotion() ? "auto" : "smooth" });
  }, 120);
}

/** Les bulles d'une grille : créé à chaque partie. */
export function gameTips(game: () => Game | null) {
  const grids = Object.keys(loadProgress()).length;
  let pace = startPace(false);

  /** `forced` : demandée par le joueur (linter), hors du compte de la grille. */
  const show = (id: keyof typeof GAME_TIPS, target: () => HTMLElement | HTMLElement[] | null, forced = false) => {
    const g = game();
    const tip = GAME_TIPS[id];
    markMet(tip.help); // l'entrée de git help devient « nouvelle » tant qu'elle n'est pas lue
    if (!g?.root.isConnected || seen(tip.id) || document.querySelector(BUSY)) return;
    if (!forced && !canShow(pace, g.solvedCount())) return;
    const wait = g.cascadeWait();
    if (wait) return void window.setTimeout(() => game() === g && show(id, target, forced), Math.min(wait, 200));
    if (!target()) return;
    if (!forced) pace = spend(pace, g.solvedCount());
    markTip(tip.id);
    showBubble({ tip, target, ok: null, lifeMs: LIFE_MS, avoid: () => [g.anchor("word"), g.anchor("keyboard")] });
    clearWord(g);
  };

  /** La pastille « merge N commits » : seulement si le mot reste choisi, pour ne pas gâcher la bulle pendant une frappe rapide. */
  const watchCascade = (g: Game) => {
    let since = 0;
    let on: HTMLElement | null = null;
    const watch = window.setInterval(() => {
      if (game() !== g || !g.root.isConnected || seen(GAME_TIPS.cascade.id)) return window.clearInterval(watch);
      if (g.solvedCount() < 3 || !g.anchor("cascade") || g.cascadeLinks() < 2) return void (on = null);
      const word = (g.anchor("word") as HTMLElement[])[0];
      if (on !== word) {
        on = word;
        since = performance.now();
      } else if (performance.now() - since >= CASCADE_HOLD_MS) show("cascade", () => g.anchor("cascade") ?? g.anchor("word"));
    }, 150);
  };

  return (e: GameEvent) => {
    const g = game();
    if (!g) return;
    if (e.type === "start") {
      pace = startPace(document.querySelector(".lang-hint") !== null);
      // Au prochain tour : la partie reprise est alors en place
      if (e.level === 1 && grids >= 1) window.setTimeout(() => game() === g && watchCascade(g));
      if (e.level === 2) show("niveau2", () => g.anchor("cluebar"));
      if (e.level === 3) show("niveau3", () => g.anchor("cluebar"));
    }
    if (e.type === "solved" && document.querySelector(`.tip-bubble[data-tip="${GAME_TIPS.cascade.id}"]`)) closeBubble();
    if (e.type === "tier" && g.solvedCount() >= 3) show("combo", () => g.anchor("gauge"));
    if (e.type === "lint") window.setTimeout(() => game() === g && show("linter", () => g.anchor("tool"), true), reducedMotion() ? 0 : 1800);
  };
}

const HOME_TARGETS: Record<HomeHint, string> = {
  "premiere-grille": ".gg-card",
  profil: ".appnav .ab-av",
  "onglet-notions": '.tabbar a[href="#/notions"]',
};

let visit = 0;

/** Accueil : la bulle de la visite, une fois l'intro, la ligne de carrière et les fenêtres passées. */
export function guideHome() {
  const run = ++visit;
  const s = loadOnboarding();
  const id = s.hintsOff ? null : homeHint(Object.keys(loadProgress()).length, s.tips, s.init);
  if (!id) return;
  const go = () => {
    if (run !== visit || (location.hash || "#/") !== "#/") return;
    const el = [...document.querySelectorAll<HTMLElement>(HOME_TARGETS[id])].find((e) => e.getClientRects().length);
    if (!el || document.querySelector(`${BUSY}, .cb-wake, .cb-fly, .hf-overlay, .fiche-overlay`)) return void window.setTimeout(go, 400);
    markTip(id);
    const bubble = showBubble({ tip: HOME_TIPS[id], target: () => el, ok: null, lifeMs: LIFE_MS });
    el.addEventListener("click", bubble.close, { once: true, capture: true });
  };
  // Les animations de la ligne de carrière démarrent après l'intro : on les laisse commencer
  void introClosed().then(() => window.setTimeout(go, 1200));
}
