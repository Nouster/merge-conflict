// Fiches notions : lecture et vérification (content/fiches/<thème>/<mot>.md).
import { readdirSync, readFileSync, existsSync } from "node:fs";
import { join } from "node:path";
import YAML from "yaml";

export const SECTIONS = ["Définition", "Analogie", "En Java", "Pièges courants", "À retenir"];

/** Sépare l'en-tête YAML et les sections « ## Titre » d'une fiche. */
export function parseFiche(text) {
  const errors = [];
  const m = text.match(/^---\n([\s\S]*?)\n---\n?([\s\S]*)$/);
  if (!m) return { meta: {}, sections: new Map(), errors: ["en-tête YAML manquant (bloc --- … --- en début de fichier)"] };
  let meta = {};
  try {
    meta = YAML.parse(m[1]) ?? {};
  } catch (e) {
    errors.push(`en-tête YAML illisible : ${e.message.split("\n")[0]}`);
  }
  const sections = new Map();
  const order = [];
  let current = null;
  for (const line of m[2].split("\n")) {
    const hdr = line.match(/^## (.+?)\s*$/);
    if (hdr) {
      current = hdr[1];
      order.push(current);
      sections.set(current, "");
    } else if (current) sections.set(current, sections.get(current) + line + "\n");
  }
  return { meta, sections, order, errors };
}

/** Identifiants des branches ouvertes aux joueurs (src/branches.json). */
export function openThemes(root) {
  return new Set(JSON.parse(readFileSync(join(root, "src", "branches.json"), "utf8")).filter((t) => t.available).map((t) => t.id));
}

/** Tous les mots des grilles (et merges finaux), par thème : mot → niveau. */
export function gridWords(root) {
  const dir = join(root, "src", "grids");
  const out = new Map();
  for (const f of readdirSync(dir).filter((x) => x.endsWith(".json"))) {
    const g = JSON.parse(readFileSync(join(dir, f), "utf8"));
    if (!out.has(g.theme)) out.set(g.theme, new Map());
    const words = out.get(g.theme);
    for (const w of g.words) words.set(w.answer, g.level);
    words.set(g.mystery.answer, g.level);
  }
  return out;
}

/** Vérifie une fiche. `words` : mot → niveau, pour son thème. Renvoie la liste des problèmes. */
export function validateFiche(fiche, { file, words }) {
  const errors = [...fiche.errors];
  const { meta, sections, order = [] } = fiche;
  const mot = meta.mot;
  if (typeof mot !== "string" || !/^[A-Z]{2,}$/.test(mot)) errors.push("mot : majuscules sans accent, comme dans la grille");
  else {
    if (!words.has(mot)) errors.push(`mot « ${mot} » absent des grilles de ce thème`);
    else if (meta.niveau !== words.get(mot)) errors.push(`niveau ${meta.niveau} ≠ niveau de la grille (${words.get(mot)})`);
    if (file && file !== `${mot.toLowerCase()}.md`) errors.push(`nom de fichier attendu : ${mot.toLowerCase()}.md`);
  }
  if (typeof meta.titre !== "string" || !meta.titre.trim()) errors.push("titre manquant");
  if (!Array.isArray(meta.voir_aussi)) errors.push("voir_aussi : liste attendue (peut être vide : [])");
  else
    for (const v of meta.voir_aussi) {
      if (v === mot) errors.push("voir_aussi : la fiche ne peut pas se citer elle-même");
      else if (!words.has(v)) errors.push(`voir_aussi : « ${v} » n'est pas un mot des grilles de ce thème`);
    }
  if (!Array.isArray(meta.docs) || meta.docs.length === 0) errors.push("docs : au moins un lien de documentation");
  else
    for (const d of meta.docs) {
      if (!d?.titre) errors.push("docs : chaque lien a un titre");
      if (typeof d?.url !== "string" || !/^https:\/\/\S+$/.test(d.url)) errors.push(`docs : lien invalide (https:// attendu) : ${d?.url}`);
    }
  if (JSON.stringify(order) !== JSON.stringify(SECTIONS)) errors.push(`sections attendues, dans l'ordre : ${SECTIONS.join(", ")} (trouvé : ${order.join(", ") || "aucune"})`);
  for (const s of SECTIONS) if (sections.has(s) && !sections.get(s).trim()) errors.push(`section « ${s} » vide`);
  const java = sections.get("En Java") ?? "";
  if (!/```java\n[\s\S]+?\n```/.test(java)) errors.push("section « En Java » : un bloc de code ```java est obligatoire");
  return errors;
}

/**
 * Vérifie toutes les fiches. `strict` : un mot de grille d'une branche ouverte sans fiche est une erreur
 * (sinon un avertissement). Pour une branche pas encore ouverte, c'est toujours un avertissement.
 */
export function validateAllFiches(root, { strict = false } = {}) {
  const errors = [];
  const warnings = [];
  const all = gridWords(root);
  const open = openThemes(root);
  const base = join(root, "content", "fiches");
  const seen = new Set();
  if (existsSync(base))
    for (const theme of readdirSync(base)) {
      const words = all.get(theme);
      for (const file of readdirSync(join(base, theme)).filter((f) => f.endsWith(".md"))) {
        const path = `content/fiches/${theme}/${file}`;
        if (!words) {
          errors.push(`${path} : thème « ${theme} » sans grille`);
          continue;
        }
        const fiche = parseFiche(readFileSync(join(base, theme, file), "utf8"));
        for (const e of validateFiche(fiche, { file, words })) errors.push(`${path} : ${e}`);
        if (fiche.meta.mot) {
          if (seen.has(`${theme}/${fiche.meta.mot}`)) errors.push(`${path} : deuxième fiche pour ${fiche.meta.mot}`);
          seen.add(`${theme}/${fiche.meta.mot}`);
        }
      }
    }
  for (const [theme, words] of all)
    for (const mot of words.keys())
      if (!seen.has(`${theme}/${mot}`)) (strict && open.has(theme) ? errors : warnings).push(`fiche manquante : content/fiches/${theme}/${mot.toLowerCase()}.md`);
  return { errors, warnings, count: seen.size };
}
