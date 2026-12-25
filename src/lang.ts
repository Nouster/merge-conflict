// #526 La langue courante, choisie au chargement de la page. Aucun écran ne la propose encore.
import { IS_DEVELOP } from "./env";
import { openLangs, pickLang, type Lang } from "./langcore";

export const LANG_KEY = IS_DEVELOP ? "merge-conflict:develop:lang:v1" : "merge-conflict:lang:v1";

/** Langues ouvertes sur ce site. */
export const OPEN_LANGS = openLangs(IS_DEVELOP);

function saved(): string | null {
  try {
    return localStorage.getItem(LANG_KEY);
  } catch {
    return null;
  }
}

/** Fixe pendant toute la visite : grilles, fiches et textes sont lus une seule fois. */
export const LANG: Lang = pickLang(saved(), OPEN_LANGS);

/** Change de langue : la page se recharge. Une langue fermée est ignorée. */
export function setLang(lang: Lang) {
  if (lang === LANG || !OPEN_LANGS.includes(lang)) return;
  try {
    localStorage.setItem(LANG_KEY, lang);
  } catch {
    return; // navigation privée : le choix serait perdu au rechargement
  }
  location.reload();
}
