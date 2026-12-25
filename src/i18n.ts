// #526 t("clé") : le texte de l'interface dans la langue courante. Un fichier par langue dans src/strings/.
// Les textes encore écrits dans le code y passeront écran par écran.
import { LANG } from "./lang";
import { translator } from "./i18ncore";
import type { Lang } from "./langcore";
import en from "./strings/en.json";
import fr from "./strings/fr.json";

export type StringKey = keyof typeof fr;
const STRINGS: Record<Lang, Partial<Record<StringKey, string>>> = { fr, en };

export const { t, tn } = translator<StringKey>(LANG, fr, STRINGS[LANG]);
