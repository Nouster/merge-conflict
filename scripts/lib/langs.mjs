// #526 Où se trouve le contenu de chaque langue : le français à la racine (content/, src/grids/), les autres dans leur dossier.
import { existsSync, readdirSync } from "node:fs";
import { join } from "node:path";
import { BASE_LANG, LANGS } from "../../src/langcore.ts";

export { BASE_LANG };
export const LANG_IDS = LANGS.map((l) => l.id);
/** Langues ouvertes aux joueurs : leur contenu doit être complet. */
export const isLangOpen = (lang) => LANGS.some((l) => l.id === lang && l.available);

const sub = (lang) => (lang === BASE_LANG ? [] : [lang]);
/** « content » ou « content/en », relatif à la racine du dépôt. */
export const contentPath = (lang = BASE_LANG) => ["content", ...sub(lang)].join("/");
/** « src/grids » ou « src/grids/en ». */
export const gridsPath = (lang = BASE_LANG) => ["src/grids", ...sub(lang)].join("/");

/** Fichiers .json des grilles générées d'une langue (noms seuls). */
export const gridFiles = (root, lang = BASE_LANG) => {
  const dir = join(root, gridsPath(lang));
  return existsSync(dir) ? readdirSync(dir).filter((f) => f.endsWith(".json")) : [];
};
