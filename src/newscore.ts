// #788 Bandeau des nouveautés : ce que la carte annonce (pur, testé par scripts/lib/newscore.test.mjs).

/** Une nouveauté. `demo` : la scène jouée par « Voir » ; `to` : où mène « essayer » (« #/… », ou « head »). */
export interface News {
  title: string;
  text: string;
  demo?: string;
  to?: string;
}
/** L'entrée d'une version dans content/nouveautes.json : des nouveautés, ou des corrections seules. */
export interface Entry {
  version: string;
  news?: News[];
  fixes?: string[];
}
interface Release {
  version: string;
  items: { kind: "feat" | "fix" }[];
}

const plural = (n: number, one: string) => `${n} ${one}${n > 1 ? "s" : ""}`;

/** La dernière version du CHANGELOG a-t-elle ses lignes en français ? Sinon, pas de carte. */
export const entryOf = (entries: Entry[], releases: Release[]) => (releases[0] ? entries.find((e) => e.version === releases[0].version) : undefined);

/** Le bas de la carte : ce que les lignes listées ne disent pas. */
export function footerText(entry: Entry, release: Release): string {
  const count = (kind: string) => release.items.filter((i) => i.kind === kind).length;
  const news = Math.max(0, count("feat") - (entry.news?.length ?? 0));
  const fixes = Math.max(0, count("fix") - (entry.fixes?.length ?? 0));
  // Corrections seules : « et 2 autres »
  if (entry.fixes && !news) return fixes ? `et ${plural(fixes, "autre")}` : "Toutes les notes";
  const parts = [news ? plural(news, "nouveauté") : "", fixes ? plural(fixes, "correction") : ""].filter(Boolean);
  return parts.length ? `et ${parts.join(", ")}` : "Toutes les notes";
}

/** Ce qui identifie l'annonce : elle suit l'entrée en français, pas le nombre de lignes du CHANGELOG. */
export const signatureOf = (entry: Entry) => [entry.version, ...(entry.news?.map((n) => n.title) ?? entry.fixes ?? [])].join("|");
