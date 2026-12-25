// #526 Textes de l'interface : un dictionnaire par langue, lus par clé. Logique pure (testée par scripts/lib/i18n.test.mjs).
//
// Clé simple : "fiche.close": "Fermer la fiche". Variables entre accolades : "{mot}".
// Pluriel : deux clés "grids.one" et "grids.other", choisies par la variable `n` selon les règles de la langue.

export type Params = Record<string, string | number>;

const fill = (text: string, params: Params) => text.replace(/\{(\w+)\}/g, (all, k: string) => (Object.hasOwn(params, k) ? String(params[k]) : all));

/** Le lecteur de textes d'une langue. Un texte pas encore traduit s'affiche dans la langue de référence (`base`). */
export function translator<K extends string>(lang: string, base: Record<K, string>, own: Partial<Record<K, string>> = base) {
  const baseMap: Record<string, string> = base, ownMap: Partial<Record<string, string>> = own;
  const plural = new Intl.PluralRules(lang);
  const read = (key: string) => ownMap[key] ?? baseMap[key];
  return {
    t: (key: K, params: Params = {}): string => fill(read(key), params),
    /** `key` sans « .one » ni « .other ». */
    tn: (key: PluralKey<K>, n: number, params: Params = {}): string => fill((plural.select(n) === "one" ? read(`${key}.one`) : undefined) ?? read(`${key}.other`), { n, ...params }),
  };
}

/** Les clés qui ont un pluriel. */
export type PluralKey<K extends string> = K extends `${infer P}.other` ? P : never;
