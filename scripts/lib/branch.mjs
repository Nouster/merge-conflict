// Contrôles d'une branche que ni `validate` ni les tests ne font (docs/nouvelle-branche.md).
// grids : grilles du contenu d'une seule branche, dans l'ordre (readContentGrids).

/** Un niveau complet : 5 grilles. */
export const GRIDS_PER_LEVEL = 5;
/** Longueur maximale d'une définition sans code (content/GUIDE.md). */
export const MAX_CLUE = 90;
/** Notions déjà vues dans la branche, au plus par grille. */
export const MAX_SEEN = 2;
/** Notions avec un extrait de code à trou : l'examen le plus long en demande 40, pris dans toutes les branches. */
export const MIN_CODE = 45;

const words = (text) => text.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toUpperCase().match(/[A-Z]+/g) ?? [];

/** Vrai si un autre mot du texte commence comme la réponse (EXECUTOR / « exécute »). */
function sharesRoot(text, answer) {
  if (answer.length < 6) return false;
  const root = answer.slice(0, Math.max(5, answer.length - 2));
  return words(text).some((w) => w !== answer && w.startsWith(root));
}

/** Problèmes du contenu : `errors` à corriger, `warnings` à relire. */
export function branchIssues(grids) {
  const errors = [];
  const warnings = [];
  const titles = new Map();
  const phrases = new Map(); // mot → définitions déjà utilisées dans la branche
  const known = new Set();
  for (const level of [1, 2, 3]) {
    const n = grids.filter((g) => g.level === level).length;
    if (!n) warnings.push(`niveau ${level} : pas encore de grille`);
    else if (n !== GRIDS_PER_LEVEL) errors.push(`niveau ${level} : ${n} grille(s), ${GRIDS_PER_LEVEL} attendues`);
  }
  for (const { id, level, src } of grids) {
    if (!src.title?.trim()) errors.push(`${id} : titre manquant`);
    else if (titles.has(src.title)) errors.push(`${id} : même titre que ${titles.get(src.title)}`);
    titles.set(src.title, id);
    if (!src.layout) errors.push(`${id} : « layout » manquant (docs/grilles-croisees.md)`);
    const { mystery = {} } = src;
    for (const k of ["clue", "fact"]) if (!mystery[k]?.trim()) errors.push(`${id} : merge final sans « ${k} »`);
    if (src.words.some((w) => w.answer === mystery.answer)) errors.push(`${id} : le merge final ${mystery.answer} est déjà un mot de la grille`);

    for (const w of src.words) {
      const at = `${id} ${w.answer}`;
      if (!w.alt?.length) errors.push(`${at} : variante Hotfix « alt » manquante`);
      if (words(w.clue).includes(w.answer)) errors.push(`${at} : la définition contient la réponse`);
      const used = phrases.get(w.answer) ?? [];
      for (const text of [w.clue, ...(w.alt ?? [])]) {
        if (used.includes(text)) errors.push(`${at} : définition déjà utilisée pour ce mot dans la branche`);
        used.push(text);
        if (!text.includes("`") && text.length > MAX_CLUE) errors.push(`${at} : ${text.length} caractères sans code, ${MAX_CLUE} au plus`);
        if (sharesRoot(text, w.answer)) warnings.push(`${at} : la définition contient peut-être la racine de la réponse : ${text}`);
      }
      phrases.set(w.answer, used);
    }

    const seen = src.words.filter((w) => known.has(w.answer)).length;
    src.words.forEach((w) => known.add(w.answer));
    if (seen > MAX_SEEN) warnings.push(`${id} : ${seen} notions déjà vues dans la branche, ${MAX_SEEN} au plus visées`);
    if (level === 3) {
      const code = src.words.filter((w) => w.clue.includes("`")).length;
      if (code < src.words.length * 0.8) warnings.push(`${id} : ${code} définitions sur ${src.words.length} avec du code ; les autres doivent être un symptôme ou une sortie de commande (8 sur 10 au total)`);
    }
  }
  return { errors, warnings };
}
