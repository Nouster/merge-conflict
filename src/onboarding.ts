// #174 Prise en main : tutoriel git init, bulles « hint: » et git help. Ici : l'état gardé sur l'appareil et les textes.
import { IS_DEVELOP } from "./env";
import { loadProgress } from "./storage";
import { stamp } from "./syncstate";

const KEY = IS_DEVELOP ? "merge-conflict:develop:onboarding:v1" : "merge-conflict:onboarding:v1";

export interface OnboardingState {
  /** git init : terminé, passé, ou jamais lancé. */
  init?: "done" | "skipped";
  /** Bulles déjà montrées (une seule fois chacune). */
  tips: string[];
  /** git config advice.hints false */
  hintsOff: boolean;
  /** Entrées de git help rencontrées en jouant, et entrées déjà lues. */
  met: string[];
  read: string[];
}

export function loadOnboarding(): OnboardingState {
  try {
    const v = JSON.parse(localStorage.getItem(KEY) ?? "{}") as Partial<OnboardingState>;
    return { init: v.init, tips: v.tips ?? [], hintsOff: v.hintsOff === true, met: v.met ?? [], read: v.read ?? [] };
  } catch {
    return { tips: [], hintsOff: false, met: [], read: [] };
  }
}

/** Événement émis à chaque changement : le bouton « ? » repeint son point vert. */
export const HELP_CHANGE = "mc-help-change";

export function saveOnboarding(patch: Partial<OnboardingState>) {
  if (patch.hintsOff !== undefined) stamp("hintsOff");
  try {
    localStorage.setItem(KEY, JSON.stringify({ ...loadOnboarding(), ...patch }));
  } catch {
    /* navigation privée */
  }
  document.dispatchEvent(new Event(HELP_CHANGE));
}

const add = (list: string[], id: string) => (list.includes(id) ? list : [...list, id]);

export const markTip = (id: string) => saveOnboarding({ tips: add(loadOnboarding().tips, id) });
export const markMet = (id: string) => saveOnboarding({ met: add(loadOnboarding().met, id) });
export const markRead = (id: string) => saveOnboarding({ read: add(loadOnboarding().read, id) });

/** Premier lancement : jamais joué, jamais passé le tutoriel. Un joueur qui a déjà de la progression n'y est pas forcé. */
export function needsInit(): boolean {
  const s = loadOnboarding();
  return !s.init && Object.keys(loadProgress()).length === 0;
}

// ───────────────────────────── bulles

/** Un morceau de texte d'une bulle : `k` commande, `g` or, `r` rouge, `v` vert. */
export type Part = string | [string, "k" | "g" | "r" | "v"];

export interface Tip {
  id: string;
  /** Entrée de git help que la bulle explique. */
  help: string;
  text: Part[];
}

/** #818 git init : 3 bulles courtes, le reste s'explique en jouant. */
export const INIT_TIPS = {
  commit: { id: "commit", help: "saisie", text: ["Tape le mot, puis ", ["commit", "k"], "."] },
  merge: { id: "merge", help: "merge", text: ["Devine le ", ["mot doré", "g"], " avant la fin."] },
  jetons: { id: "jetons", help: "jetons", text: ["Bloqué ? Touche ", ["Debug ◆", "k"], "."] },
} satisfies Record<string, Tip>;

/** #818 Vraies parties : une seule fois chacune, au rythme de guidecore.ts. */
export const GAME_TIPS = {
  combo: { id: "combo", help: "combo", text: ["Sans faute, ", ["tes points grimpent", "g"], "."] },
  cascade: { id: "cascade", help: "croisement", text: ["Relier des ", ["mots trouvés", "g"], " rapporte."] },
  linter: { id: "linter", help: "jetons", text: ["Le ", ["linter", "k"], " ne casse pas le combo."] },
  niveau2: { id: "niveau2", help: "niveau2", text: ["Niveau 2 : un mot faux coûte 50 points."] },
  niveau3: { id: "niveau3", help: "niveau3", text: ["Niveau 3 : définitions en code."] },
} satisfies Record<string, Tip>;

/** #818 Accueil : une bulle au plus par visite. */
export const HOME_TIPS = {
  barre: { id: "barre", help: "checks", text: ["Tes mots te font ", ["grimper", "g"], " ici."] },
  // le nombre est celui du moment (guide.ts)
  "barre-avance": { id: "barre-avance", help: "checks", text: ["Encore ", ["des notions", "g"], " avant l'examen."] },
  "premiere-grille": { id: "premiere-grille", help: "saisie", text: ["Ta première grille est ici."] },
  profil: { id: "profil", help: "saisie", text: ["Ton ", ["profil", "k"], " est ici, touche-le."] },
  "onglet-notions": { id: "onglet-notions", help: "checks", text: ["Tes fiches sont dans ", ["Notions", "k"], "."] },
} satisfies Record<string, Tip>;

/** Une bulle à la première ouverture de chaque onglet, tant que le joueur ne s'en est pas servi. */
export const PAGE_TIPS = {
  daily: { id: "page-daily", help: "saisie", text: ["Une ", ["petite grille", "k"], " par jour."] },
  notions: { id: "page-notions", help: "checks", text: ["Un mot trouvé, ", ["une fiche", "k"], "."] },
  setup: { id: "page-setup", help: "score", text: ["Tes ", ["points", "g"], " se dépensent ici."] },
} satisfies Record<string, Tip>;

/** #459 Infobulles des mécaniques hors grille : une seule fois, jamais deux à la fois. */
export const EXTRA_TIPS = {
  defis: { id: "defis", help: "defis", text: ["Teste les notions trouvées dans ", ["Notions", "k"], ". 5 bonnes réponses = ", ["+1 ◆", "g"], "."] },
  "defi-envoi": { id: "defi-envoi", help: "score", text: ["Ton score part avec le défi : la même grille, à toi d'être battu·e. Le résultat arrivera sur l'accueil."] },
  "defi-resultat": { id: "defi-resultat", help: "score", text: ["Ton défi a été relevé : ", ["git pull", "k"], " pour voir qui gagne."] },
} satisfies Record<string, Tip>;

/** « Revoir » dans git help : toutes les bulles rejouables, dans l'ordre où elles arrivent. */
export const SEEN_TIPS: [label: string, tip: Tip][] = [
  ["commit", INIT_TIPS.commit],
  ["merge final", INIT_TIPS.merge],
  ["debugs ◆", INIT_TIPS.jetons],
  ["ta barre", HOME_TIPS.barre],
  ["avant l'examen", HOME_TIPS["barre-avance"]],
  ["première grille", HOME_TIPS["premiere-grille"]],
  ["combo", GAME_TIPS.combo],
  ["profil", HOME_TIPS.profil],
  ["cascade", GAME_TIPS.cascade],
  ["notions", HOME_TIPS["onglet-notions"]],
  ["daily", PAGE_TIPS.daily],
  ["fiches", PAGE_TIPS.notions],
  ["setup", PAGE_TIPS.setup],
  ["linter", GAME_TIPS.linter],
  ["niveau 2", GAME_TIPS.niveau2],
  ["niveau 3", GAME_TIPS.niveau3],
  ["quiz des notions", EXTRA_TIPS.defis],
  ["défi", EXTRA_TIPS["defi-envoi"]],
  ["résultat du défi", EXTRA_TIPS["defi-resultat"]],
];
