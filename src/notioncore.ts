// #526 Identifiant d'une notion, le même dans toutes les langues : son mot français. Logique pure (testée par node --test).
//
// La progression (notions trouvées, lues, testées, historique des mots) est rangée sous cet identifiant : les sauvegardes
// d'avant les langues sont donc déjà au bon format. Une fiche d'une autre langue le donne dans son en-tête (« notion: BRANCHE ») ;
// une notion qui n'existe que dans cette langue garde son propre mot.

/** langue → branche → mot → fiche. */
export type Cards = Partial<Record<string, Record<string, Record<string, { notion?: string }>>>>;

/**
 * L'identifiant d'un mot. Un mot sans fiche dans la langue courante est cherché dans les autres (un incident Hotfix tiré
 * avant de changer de langue) ; inconnu partout, il est son propre identifiant.
 */
export function notionIdOf(cards: Cards, lang: string, theme: string, mot: string): string {
  for (const l of [lang, ...Object.keys(cards).filter((x) => x !== lang)]) {
    const card = cards[l]?.[theme]?.[mot];
    if (card) return card.notion ?? mot;
  }
  return mot;
}

/** Les notions d'une branche dans une langue. */
const idsIn = (cards: Cards, lang: string, theme: string) => Object.entries(cards[lang]?.[theme] ?? {}).map(([mot, c]) => c.notion ?? mot);

/** Les notions d'une branche, toutes langues réunies : chacune compte une seule fois (grades). */
export const allNotionIds = (cards: Cards, theme: string): string[] => [...new Set(Object.keys(cards).flatMap((l) => idsIn(cards, l, theme)))];

/** Les notions trouvées qui ont leur place dans une langue : tout, sauf celles qui n'existent que dans une autre. */
export function foundIn(cards: Cards, lang: string, theme: string, found: readonly string[]): string[] {
  const here = new Set(idsIn(cards, lang, theme));
  const all = new Set(allNotionIds(cards, theme));
  return found.filter((id) => here.has(id) || !all.has(id));
}
