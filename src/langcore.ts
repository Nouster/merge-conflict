// #526 Langues du jeu. Logique pure, sans navigateur : lue par le jeu, le build, les scripts et les tests.
//
// Les grilles sont refaites dans chaque langue (les croisements ne se traduisent pas), mais toutes les langues partagent
// les mêmes emplacements : branche, niveau, numéro de grille. Le français garde ses identifiants d'origine (« git-1-2 ») ;
// les autres langues ajoutent leur code devant (« en-git-1-2 »). L'emplacement d'une grille est son identifiant français.

export type Lang = "fr" | "en";

export interface LangDef {
  id: Lang;
  name: string;
  /** Ouverte aux joueurs. */
  available: boolean;
  /** Ouverte sur le site de test seulement, comme une branche en préparation. */
  preview?: boolean;
}

/** Une langue fermée peut déjà avoir son contenu dans le dépôt : il reste invisible et injouable. */
export const LANGS: LangDef[] = [
  { id: "fr", name: "Français", available: true },
  { id: "en", name: "English", available: false },
];

/** Langue de référence : identifiants des notions, échelle des points, langue par défaut. */
export const BASE_LANG: Lang = "fr";

export const openLangs = (develop: boolean, langs: readonly LangDef[] = LANGS): Lang[] => langs.filter((l) => l.available || (develop && l.preview)).map((l) => l.id);

/** La langue enregistrée si elle est ouverte, sinon le français. */
export const pickLang = (saved: unknown, open: readonly Lang[]): Lang => open.find((l) => l === saved) ?? BASE_LANG;

/** Code de langue en tête d'identifiant. Jamais ambigu : après le nom d'une branche vient toujours un chiffre. */
const PREFIX = /^([a-z]{2})-(?=[a-z])/;

/** Code de langue d'une grille, même d'une langue que cette version ne connaît pas encore. */
export const gridLang = (id: string): string => PREFIX.exec(id)?.[1] ?? BASE_LANG;

/** Emplacement d'une grille, le même dans toutes les langues. */
export const gridSlot = (id: string): string => id.replace(PREFIX, "");

/** Identifiant de la grille d'un emplacement dans une langue. */
export const gridIdIn = (lang: Lang, slot: string): string => (lang === BASE_LANG ? slot : `${lang}-${slot}`);
