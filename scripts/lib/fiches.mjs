// Fiches notions : lecture et vérification (content/fiches/<thème>/<mot>.md).
import { readdirSync, readFileSync, existsSync } from "node:fs";
import { join } from "node:path";
import YAML from "yaml";

/** Sections d'une fiche, dans l'ordre. La 3e montre la notion en action : « En Java », ou « En pratique » (SQL, shell, YAML…). */
export const PRACTICE = ["En Java", "En pratique"];
export const SECTIONS = ["Définition", "Analogie", "En Java", "Pièges courants", "À retenir"];
export const LANGS = ["java", "sql", "bash", "yaml", "dockerfile", "http", "json", "html", "javascript", "ini", "hcl", "xml", "properties", "python", "text"];
/** Les sections de la fiche dans l'ordre attendu (avec sa propre section pratique). */
export const sectionsOf = (order = []) => SECTIONS.map((s) => (s === "En Java" && order.includes("En pratique") ? "En pratique" : s));
/** Les blocs de code d'une fiche : [{ lang, code }]. */
export function codeBlocks(sections) {
  const body = PRACTICE.map((s) => sections.get(s) ?? "").join("\n");
  return [...body.matchAll(/```(\w+)\n([\s\S]+?)\n```/g)].map((m) => ({ lang: m[1], code: m[2] }));
}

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

/** Mots du tutoriel git init (src/initgrid.ts) absents des grilles : [thème, mot, niveau]. */
export const TUTORIAL_WORDS = [["git", "GIT", 1]];

/** Tous les mots des grilles (et merges finaux), par thème : mot → niveau de sa première apparition. */
export function gridWords(root) {
  const dir = join(root, "src", "grids");
  const out = new Map();
  for (const f of readdirSync(dir).filter((x) => x.endsWith(".json"))) {
    const g = JSON.parse(readFileSync(join(dir, f), "utf8"));
    if (!out.has(g.theme)) out.set(g.theme, new Map());
    const words = out.get(g.theme);
    // #260 Un mot peut figurer dans plusieurs grilles d'une branche : sa fiche porte le niveau de sa première apparition
    for (const mot of [...g.words.map((w) => w.answer), g.mystery.answer]) words.set(mot, Math.min(g.level, words.get(mot) ?? Infinity));
  }
  // #213 Mots du tutoriel git init qui n'apparaissent dans aucune grille : ils ont quand même leur fiche
  for (const [theme, mot, level] of TUTORIAL_WORDS) {
    if (!out.has(theme)) out.set(theme, new Map());
    if (!out.get(theme).has(mot)) out.get(theme).set(mot, level);
  }
  return out;
}

/**
 * #214 Vrai ou faux : exactement 2 défis, un « vrai » et un « faux », champs remplis,
 * et `phrase` copiée telle quelle d'une section de la fiche (elle y sera surlignée).
 */
export function defisErrors(defis, sections) {
  if (!Array.isArray(defis) || defis.length !== 2) return ["defis : exactement 2 affirmations attendues"];
  const errors = [];
  const body = [...sections.values()].join("\n");
  defis.forEach((d, i) => {
    const n = `defis[${i + 1}]`;
    for (const k of ["affirmation", "explication", "phrase"]) if (typeof d?.[k] !== "string" || !d[k].trim()) errors.push(`${n} : « ${k} » manquant`);
    if (d?.reponse !== "vrai" && d?.reponse !== "faux") errors.push(`${n} : reponse vaut vrai ou faux`);
    if (typeof d?.phrase === "string" && d.phrase.trim() && !body.includes(d.phrase)) errors.push(`${n} : phrase introuvable telle quelle dans la fiche : « ${d.phrase} »`);
  });
  const r = defis.map((d) => d?.reponse).sort().join(",");
  if (r !== "faux,vrai") errors.push("defis : une affirmation vraie et une fausse");
  return errors;
}

/** Vérifie une fiche. `words` : mot → niveau, pour son thème. Renvoie la liste des problèmes. */
/**
 * #214 Pas à pas (modèle « graphe git ») : des commits (id court, message, voie 0 ou 1, parents),
 * puis 1 ou 2 modes (2 = bascule, par exemple revert ⇄ reset --hard) de 3 étapes chacun.
 * Une étape : une légende, des commits cachés ou fantômes, des étiquettes « nom@commit »
 * (« ! » devant le nom : étiquette d'alerte, comme un push refusé).
 */
export const PAS_TYPES = ["bug", "inverse", "copie", "fusion"];
export function pasAPasErrors(p) {
  if (p === undefined) return [];
  const errors = [];
  const n = "pas_a_pas";
  if (!p || typeof p !== "object") return [`${n} : objet { commits, modes } attendu`];
  const commits = Array.isArray(p.commits) ? p.commits : [];
  if (commits.length < 2 || commits.length > 6) errors.push(`${n}.commits : de 2 à 6 commits`);
  const ids = new Set();
  commits.forEach((c, i) => {
    const k = `${n}.commits[${i + 1}]`;
    if (typeof c?.id !== "string" || !/^[a-z0-9]{1,3}$/.test(c.id)) errors.push(`${k} : id court (1 à 3 caractères a-z 0-9)`);
    else if (ids.has(c.id)) errors.push(`${k} : id « ${c.id} » en double`);
    if (typeof c?.msg !== "string" || !c.msg.trim() || c.msg.length > 12) errors.push(`${k} : msg de 1 à 12 caractères`);
    if (c?.type !== undefined && !PAS_TYPES.includes(c.type)) errors.push(`${k} : type parmi ${PAS_TYPES.join(", ")}`);
    if (c?.voie !== undefined && c.voie !== 0 && c.voie !== 1) errors.push(`${k} : voie 0 ou 1`);
    if (c?.parents !== undefined) {
      if (!Array.isArray(c.parents) || c.parents.length > 2) errors.push(`${k} : parents, liste de 0 à 2 ids`);
      else for (const par of c.parents) if (!ids.has(par)) errors.push(`${k} : parent « ${par} » inconnu (il doit être listé avant)`);
    }
    if (typeof c?.id === "string") ids.add(c.id);
  });
  const modes = Array.isArray(p.modes) ? p.modes : [];
  if (modes.length < 1 || modes.length > 2) errors.push(`${n}.modes : 1 ou 2 modes`);
  modes.forEach((m, i) => {
    const k = `${n}.modes[${i + 1}]`;
    if (modes.length > 1 && (typeof m?.nom !== "string" || !m.nom.trim())) errors.push(`${k} : nom de la bascule manquant`);
    const etapes = Array.isArray(m?.etapes) ? m.etapes : [];
    if (etapes.length !== 3) errors.push(`${k} : exactement 3 étapes`);
    etapes.forEach((e, j) => {
      const ke = `${k}.etapes[${j + 1}]`;
      if (typeof e?.legende !== "string" || !e.legende.trim()) errors.push(`${ke} : légende manquante`);
      else if (e.legende.length > 110) errors.push(`${ke} : légende de 110 caractères au plus`);
      for (const f of ["caches", "fantomes"]) {
        if (e?.[f] === undefined) continue;
        if (!Array.isArray(e[f])) errors.push(`${ke} : ${f}, liste d'ids`);
        else for (const id of e[f]) if (!ids.has(id)) errors.push(`${ke} : ${f}, commit « ${id} » inconnu`);
      }
      if (e?.refs !== undefined) {
        if (!Array.isArray(e.refs)) errors.push(`${ke} : refs, liste « nom@commit »`);
        else {
          const per = {};
          for (const r of e.refs) if (typeof r === "string") per[r.split("@").pop()] = (per[r.split("@").pop()] ?? 0) + 1;
          for (const [id, k] of Object.entries(per)) if (k > 2) errors.push(`${ke} : 2 étiquettes au plus sur ${id}`);
          for (const r of e.refs) {
            const mm = typeof r === "string" && r.match(/^!?([^@\s][^@]{0,13})@([a-z0-9]{1,3})$/);
            if (!mm) errors.push(`${ke} : ref « ${r} » au format nom@commit (nom de 14 caractères au plus)`);
            else if (!ids.has(mm[2])) errors.push(`${ke} : ref « ${r} », commit inconnu`);
            else if ((e.caches ?? []).includes(mm[2])) errors.push(`${ke} : ref « ${r} » sur un commit caché`);
          }
        }
      }
    });
  });
  return errors;
}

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
      if (v === null) errors.push("voir_aussi : une valeur vide, souvent NULL, NO, ON ou OFF que YAML lit comme null ou booléen : écrire le mot entre guillemets (\"NULL\")");
      else if (typeof v !== "string") errors.push(`voir_aussi : « ${v} » n'est pas un mot (écrire le mot entre guillemets)`);
      else if (v === mot) errors.push("voir_aussi : la fiche ne peut pas se citer elle-même");
      else if (!words.has(v)) errors.push(`voir_aussi : « ${v} » n'est pas un mot des grilles de ce thème`);
    }
  if (!Array.isArray(meta.docs) || meta.docs.length === 0) errors.push("docs : au moins un lien de documentation");
  else
    for (const d of meta.docs) {
      if (!d?.titre) errors.push("docs : chaque lien a un titre");
      if (typeof d?.url !== "string" || !/^https:\/\/\S+$/.test(d.url)) errors.push(`docs : lien invalide (https:// attendu) : ${d?.url}`);
    }
  errors.push(...defisErrors(meta.defis, sections));
  errors.push(...pasAPasErrors(meta.pas_a_pas));
  const expected = sectionsOf(order);
  if (JSON.stringify(order) !== JSON.stringify(expected)) errors.push(`sections attendues, dans l'ordre : ${SECTIONS.join(", ")} (« En pratique » à la place de « En Java » pour un exemple hors Java) (trouvé : ${order.join(", ") || "aucune"})`);
  for (const s of expected) if (sections.has(s) && !sections.get(s).trim()) errors.push(`section « ${s} » vide`);
  const blocks = codeBlocks(sections);
  if (order.includes("En Java") && !blocks.some((b) => b.lang === "java")) errors.push("section « En Java » : un bloc de code ```java est obligatoire");
  if (order.includes("En pratique") && !blocks.length) errors.push(`section « En pratique » : au moins un bloc de code (${LANGS.join(", ")})`);
  for (const b of blocks) if (!LANGS.includes(b.lang)) errors.push(`bloc de code « ${b.lang} » : langages acceptés ${LANGS.join(", ")}`);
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
