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

/** Les 9 étapes de git init, dans l'ordre. */
export const INIT_TIPS: Tip[] = [
  { id: "commit", help: "saisie", text: ["Tape le mot au clavier, puis ", ["commit", "k"], " pour le valider. Rien n'est vérifié avant."] },
  { id: "grille", help: "croisement", text: ["Les mots se croisent : le ", ["T", "k"], " de COMMIT est déjà en place dans 2↓."] },
  { id: "combo", help: "combo", text: ["2 mots sans erreur : ", ["fast-forward ×1.5", "g"], ". Enchaîne jusqu'à ", ["git push --force ×3", "g"], "."] },
  { id: "conflit", help: "erreur", text: ["Niveau 1 : les lettres fausses passent en ", ["rouge", "r"], ". Corrige et recommite. Une erreur remet le combo à zéro."] },
  { id: "jetons", help: "jetons", text: ["Touche ", ["Debug ◆", "k"], " puis ", ["Lettre", "k"], " : 1 jeton ◆ par lettre. ×3 sur 2 mots : +1 jeton (une fois par grille, 5 au plus)."] },
  { id: "cascade", help: "croisement", text: ["Un mot qui relie des ", ["mots déjà trouvés", "g"], " fait exploser chaque case partagée. Plus il en relie, plus ça rapporte."] },
  { id: "merge", help: "merge", text: ["Trouve le mot caché dans les cases dorées : il rapporte de ", ["2500 à 4000 points", "g"], ". Moins tu as validé de cases, plus tu gagnes."] },
  { id: "checks", help: "checks", text: ["Ta CI vérifie 3 checks : ", ["grille-finie", "v"], ", ", ["max-2-erreurs", "v"], ", ", ["merge-anticipe", "v"], "."] },
  { id: "main", help: "saisie", text: ["Chaque notion débloquée te fait monter en ", ["grade", "g"], ", sur toutes les branches. Les règles restent dans ", ["git help", "k"], "."] },
];

/** #300 Fin de git init : une seule fois, sur l'avatar. */
export const MENU_TIP: Tip = { id: "menu", help: "saisie", text: [["git help", "k"], ", ton profil et tes réglages sont dans ce menu."] };

/** Bulles des vraies parties : une seule fois, la première fois que la mécanique arrive. */
export const GAME_TIPS: Record<string, Tip> = {
  conflit: INIT_TIPS[3],
  combo: INIT_TIPS[2],
  token: { id: "token", help: "jetons", text: ["Tu as tenu ", ["git push --force ×3", "g"], " pendant 2 mots : ", ["+1 jeton ◆", "g"], ". Garde-le (+200 à la fin) ou dépense-le."] },
  niveau2: { id: "niveau2", help: "niveau2", text: ["Niveau 2 : définitions détournées. Au commit, les lettres fausses passent en ", ["rouge", "r"], ". Mot faux : ", ["−100", "r"], " et combo à zéro."] },
  niveau3: { id: "niveau3", help: "niveau3", text: ["Niveau 3 : définitions en code. Au commit, juste ou faux, sans détail. Mot faux : ", ["−100", "r"], ". Pour voir les lettres : ", ["Debug ◆", "k"], " puis ", ["Linter", "k"], "."] },
};

/** #459 Infobulles des mécaniques arrivées après git init : une seule fois, jamais deux à la fois. */
export const EXTRA_TIPS = {
  notion: { id: "notion", help: "checks", text: ["Première ", ["notion", "g"], " débloquée ! Sa fiche t'attend dans ", ["Notions", "k"], ", et chaque notion te rapproche du grade suivant."] },
  linter: { id: "linter", help: "jetons", text: ["Le ", ["linter", "k"], " vérifie les lettres déjà tapées, sans compter d'erreur ni casser le combo. 1 jeton ◆, ou ", ["−200 × ton combo", "r"], " si tu n'en as plus."] },
  defis: { id: "defis", help: "defis", text: ["Teste les notions trouvées dans ", ["Notions", "k"], ". 5 bonnes réponses = ", ["+1 ◆", "g"], "."] },
  "defi-envoi": { id: "defi-envoi", help: "score", text: ["Ton score part avec le défi : la même grille, à toi d'être battu·e. Le résultat arrivera sur l'accueil."] },
  "defi-resultat": { id: "defi-resultat", help: "score", text: ["Ton défi a été relevé : ", ["git pull", "k"], " pour voir qui gagne."] },
  hotfix: { id: "hotfix", help: "hotfix", text: ["Mode ", ["Hotfix", "r"], " débloqué : deux incidents par jour, 6 mots contre la montre. Mot juste +10 s, erreur −5 s."] },
} satisfies Record<string, Tip>;

/** « Revoir » dans git help : toutes les bulles rejouables, dans l'ordre où elles arrivent. */
export const SEEN_TIPS: [label: string, tip: Tip][] = [
  ...["commit", "croiser", "combo", "erreur", "jetons ◆", "cascade", "merge final", "checks", "grades"].map((l, i): [string, Tip] => [l, INIT_TIPS[i]]),
  ["menu", MENU_TIP],
  ["jeton gagné", GAME_TIPS.token],
  ["niveau 2", GAME_TIPS.niveau2],
  ["niveau 3", GAME_TIPS.niveau3],
  ["notion", EXTRA_TIPS.notion],
  ["linter", EXTRA_TIPS.linter],
  ["quiz des notions", EXTRA_TIPS.defis],
  ["défi", EXTRA_TIPS["defi-envoi"]],
  ["résultat du défi", EXTRA_TIPS["defi-resultat"]],
  ["hotfix", EXTRA_TIPS.hotfix],
];
