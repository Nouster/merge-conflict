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

// ───────────────────────────── git help

export interface HelpItem {
  id: string;
  /** La commande affichée (« commit »). */
  k: string;
  short: string;
  text: string;
}

export interface HelpGroup {
  name: string;
  items: HelpItem[];
}

export const HELP: HelpGroup[] = [
  {
    name: "Grille",
    items: [
      { id: "saisie", k: "commit", short: "Taper et valider un mot", text: "Tape un mot puis commit (Entrée sur ordinateur). Rien n'est vérifié avant." },
      { id: "croisement", k: "croiser", short: "Les mots se croisent", text: "Les mots se croisent : une lettre trouvée sert aux deux mots." },
    ],
  },
  {
    name: "Niveaux",
    items: [
      { id: "erreur", k: "niveau 1", short: "Lettres fausses en rouge", text: "Définitions directes. Au commit, les lettres fausses passent en rouge. Aucun point retiré, mais le combo repart à zéro." },
      { id: "niveau2", k: "niveau 2", short: "Lettres fausses, −50", text: "Définitions détournées. Au commit, les lettres fausses passent en rouge. Mot faux : −50 et combo à zéro." },
      { id: "niveau3", k: "niveau 3", short: "Juste ou faux, −50", text: "Définitions en code. Au commit, juste ou faux, sans détail. Mot faux : −50 et combo à zéro. Pour voir les lettres : le linter." },
    ],
  },
  {
    name: "Points",
    items: [
      { id: "score", k: "score", short: "Ce que vaut un mot", text: "Mot trouvé : 50 + 10 par lettre, multiplié par le combo (jusqu'à ×3). Mot révélé : 0." },
      { id: "prix", k: "prix", short: "Ce que coûtent les erreurs et l'aide", text: "Mot faux (niveaux 2 et 3) : −50. Aide à un jeton : l'équivalent de 100 points. Révéler un mot : 2 jetons, soit 200." },
    ],
  },
  {
    name: "Combo",
    items: [{ id: "combo", k: "combo", short: "Enchaîner sans erreur", text: "Mots sans erreur : fast-forward ×1.5, --amend ×2, --no-verify ×2.5, git push --force ×3. Une erreur le remet à zéro." }],
  },
  {
    name: "Jetons ◆",
    items: [
      {
        id: "jetons",
        k: "jetons",
        short: "Jetons de debug ◆",
        text: "Révéler une lettre : 1 jeton ◆. Révéler un mot : 2 jetons ◆. Linter un mot (niveaux 2 et 3) : 1 jeton ◆, ou −100 points si tu n'en as plus. Le linter montre les lettres justes et fausses déjà tapées, sans compter d'erreur ni casser le combo. Tenir ×3 pendant 2 mots : +1 jeton, une fois par grille (ensuite +100 points). 5 jetons au maximum, le surplus devient des points. Chaque jeton gardé à la fin : +100.",
      },
    ],
  },
  {
    name: "Merge final",
    items: [
      {
        id: "merge",
        k: "merge",
        short: "Le mot mystère doré",
        text: "Les cases dorées forment un mot mystère, jamais révélé. Il rapporte 300 + 700 × la part des cases encore vides : grille vide +1000, moitié vide +650, grille finie +300. Mauvaise proposition : −100.",
      },
    ],
  },
  {
    name: "Checks",
    items: [{ id: "checks", k: "checks", short: "Les 3 jobs de la CI", text: "grille-finie, max-2-erreurs et merge-anticipe (merge final trouvé avant d'avoir validé tous les mots), comme une CI." }],
  },
  {
    name: "Vrai ou faux des fiches",
    items: [
      {
        id: "defis",
        k: "vrai ou faux",
        short: "Une affirmation par fiche",
        text: "Chaque fiche commence par une affirmation : vrai ou faux ? La réponse est dans la fiche. Réponds en bas de la fiche, quand tu veux, sans chrono. Bonne réponse : la fiche passe ✓ testée. Toutes les 5 fiches testées : +1 jeton ◆ pour ta prochaine grille. Mauvaise réponse : aucune pénalité, la fiche revient à ta prochaine fin de grille. Pas de vrai ou faux pendant un Hotfix.",
      },
    ],
  },
  {
    name: "Hotfix",
    items: [{ id: "hotfix", k: "hotfix", short: "Incidents de prod (Alternant·e)", text: "Dès le grade Alternant·e : deux incidents par jour, 6 mots contre la montre. Mot juste +10 s, erreur −5 s. Le linter s'y paie seulement en jetons ◆." }],
  },
];

// ───────────────────────────── bulles

/** Un morceau de texte d'une bulle : `k` commande, `g` or, `r` rouge, `v` vert. */
export type Part = string | [string, "k" | "g" | "r" | "v"];

export interface Tip {
  id: string;
  /** Entrée de git help que la bulle explique. */
  help: string;
  text: Part[];
}

/** Les 8 étapes de git init, dans l'ordre. */
export const INIT_TIPS: Tip[] = [
  { id: "commit", help: "saisie", text: ["Tape le mot au clavier, puis ", ["commit", "k"], " pour le valider. Rien n'est vérifié avant."] },
  { id: "grille", help: "croisement", text: ["Les mots se croisent : le ", ["T", "k"], " de COMMIT est déjà en place dans 2↓."] },
  { id: "combo", help: "combo", text: ["2 mots sans erreur : ", ["fast-forward ×1.5", "g"], ". Enchaîne jusqu'à ", ["git push --force ×3", "g"], "."] },
  { id: "conflit", help: "erreur", text: ["Niveau 1 : les lettres fausses passent en ", ["rouge", "r"], ". Corrige et recommite. Une erreur remet le combo à zéro."] },
  { id: "jetons", help: "jetons", text: ["Touche ", ["Debug ◆", "k"], " puis ", ["Lettre", "k"], " : 1 jeton ◆ par lettre. ×3 sur 2 mots : +1 jeton (une fois par grille, 5 au plus)."] },
  { id: "merge", help: "merge", text: ["Les cases dorées forment le merge final : ", ["+300", "g"], ", plus jusqu'à ", ["+700", "g"], " selon les cases encore vides. Tape-le puis ", ["git push", "k"], "."] },
  { id: "checks", help: "checks", text: ["Ta CI vérifie 3 checks : ", ["grille-finie", "v"], ", ", ["max-2-erreurs", "v"], ", ", ["merge-anticipe", "v"], "."] },
  { id: "main", help: "saisie", text: ["Chaque notion débloquée te fait monter en ", ["grade", "g"], ", sur toutes les branches. Les règles restent dans ", ["git help", "k"], "."] },
];

/** #300 Fin de git init : une seule fois, sur l'avatar. */
export const MENU_TIP: Tip = { id: "menu", help: "saisie", text: [["git help", "k"], ", ton profil et tes réglages sont dans ce menu."] };

/** Bulles des vraies parties : une seule fois, la première fois que la mécanique arrive. */
export const GAME_TIPS: Record<string, Tip> = {
  conflit: INIT_TIPS[3],
  combo: INIT_TIPS[2],
  token: { id: "token", help: "jetons", text: ["Tu as tenu ", ["git push --force ×3", "g"], " pendant 2 mots : ", ["+1 jeton ◆", "g"], ". Garde-le (+100 à la fin) ou dépense-le."] },
  niveau2: { id: "niveau2", help: "niveau2", text: ["Niveau 2 : définitions détournées. Au commit, les lettres fausses passent en ", ["rouge", "r"], ". Mot faux : ", ["−50", "r"], " et combo à zéro."] },
  niveau3: { id: "niveau3", help: "niveau3", text: ["Niveau 3 : définitions en code. Au commit, juste ou faux, sans détail. Mot faux : ", ["−50", "r"], ". Pour voir les lettres : ", ["Debug ◆", "k"], " puis ", ["Linter", "k"], "."] },
};
