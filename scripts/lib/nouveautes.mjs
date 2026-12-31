// #788 content/nouveautes.json : les lignes en français du bandeau des nouveautés, une entrée par version.
import { parseChangelog, UPCOMING } from "./changelog.mjs";

/** Les scènes de démo qui existent (src/newsdemo.ts). */
export const DEMOS = ["daily", "trou"];
const MAX = 3;

const filled = (s) => typeof s === "string" && s.trim() !== "";

export function newsErrors(entries, changelog) {
  if (!Array.isArray(entries)) return ["une liste d'entrées est attendue"];
  const known = new Set([...changelog.matchAll(/^##\s+(.+?)\s+·\s+/gm)].map((m) => m[1]));
  const seen = new Set();
  const errors = [];
  for (const e of entries) {
    const at = `version « ${e.version} »`;
    if (!known.has(e.version)) errors.push(`${at} : absente du CHANGELOG`);
    if (seen.has(e.version)) errors.push(`${at} : en double`);
    seen.add(e.version);
    const list = e.news ?? e.fixes;
    if (Boolean(e.news) === Boolean(e.fixes) || !Array.isArray(list) || !list.length) {
      errors.push(`${at} : « news » ou « fixes », l'un des deux, non vide`);
      continue;
    }
    if (list.length > MAX) errors.push(`${at} : ${MAX} lignes au plus`);
    if (e.fixes && !e.fixes.every(filled)) errors.push(`${at} : chaque correction est une phrase`);
    for (const n of e.news ?? []) {
      if (!filled(n.title) || !filled(n.text)) errors.push(`${at} : « title » et « text » obligatoires`);
      if (n.demo !== undefined && !DEMOS.includes(n.demo)) errors.push(`${at} : démo « ${n.demo} » inconnue`);
      if (Boolean(n.demo) !== Boolean(n.to)) errors.push(`${at} : « demo » et « to » vont ensemble`);
      if (n.to !== undefined && n.to !== "head" && !String(n.to).startsWith("#/")) errors.push(`${at} : « to » vaut « head » ou une adresse « #/… »`);
    }
  }
  return errors;
}

/** Pull request vers main : la version qui sort a ses lignes en français. */
export function releaseErrors(entries, changelog) {
  const out = parseChangelog(changelog).releases.find((r) => r.version !== UPCOMING);
  return !out || entries.some((e) => e.version === out.version) ? [] : [`version « ${out.version} » : aucune entrée dans content/nouveautes.json`];
}
