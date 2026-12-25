// #526 Les fiches de la langue courante, et l'identifiant commun des notions (voir notioncore.ts).
import cards, { type FicheData } from "virtual:fiches";
import { LANG } from "./lang";
import { allNotionIds, foundIn, notionIdOf } from "./notioncore";

/** branche → mot → fiche. */
export const FICHES: Record<string, Record<string, FicheData>> = cards[LANG] ?? {};

export const notionId = (theme: string, mot: string) => notionIdOf(cards, LANG, theme, mot);
export const notionIds = (theme: string) => allNotionIds(cards, theme);
export const foundHere = (theme: string, found: readonly string[]) => foundIn(cards, LANG, theme, found);
