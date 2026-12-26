// #615 Répartit les notions d'une branche entre ses grilles, en choisissant et plaçant les mots ensemble (crossed.mjs).
// Règles : une notion paraît 3 fois au plus, jamais avant son niveau, et au moins une fois si possible.
import { MAX_APPEARANCES } from "./content.mjs";
import { composeGrids, crossedStats, layoutLines, readLayout } from "./crossed.mjs";

/** Intérêt d'un mot déjà présent dans la grille actuelle (10 = un croisement) : garder son thème. */
const KEEP = 4;

/** Réponses interdites dans une grille : son merge final et le sujet de son nom de branche. */
const banned = (g) => new Set([g.src.mystery.answer, g.src.branch?.split("/")[1]?.toUpperCase()]);

/** Notions des grilles actuelles : [{ mot, niveau }], au niveau de leur première grille. */
export function gridNotions(grids) {
  const levels = new Map();
  for (const g of grids) for (const w of g.src.words) levels.set(w.answer, Math.min(g.level, levels.get(w.answer) ?? Infinity));
  return [...levels].map(([mot, niveau]) => ({ mot, niveau }));
}

/** Niveaux où les notions, vues `maxUses` fois au plus, ne suffisent pas à remplir les grilles. */
export function shortages(grids, notions, count, maxUses = MAX_APPEARANCES) {
  const errors = [];
  let need = 0;
  for (const level of [...new Set(grids.map((g) => g.level))].sort()) {
    need += grids.filter((g) => g.level === level).length * count;
    const known = notions.filter((n) => n.niveau <= level).length;
    if (known * maxUses < need) errors.push(`niveau ${level} : ${known} notions vues ${maxUses} fois au plus donnent ${known * maxUses} placements, il en faut ${need}`);
  }
  return errors;
}

/**
 * grids : grilles du contenu d'une seule branche (readContentGrids). count : mots par grille.
 * notions : [{ mot, niveau, statut?, grappe?, voisins?, confusables? }], celles des grilles actuelles par défaut. Celles de
 *   statut « nouvelle » cèdent la place aux autres s'il n'y en a pas pour toutes. Croiser deux mots d'une
 *   même `grappe` ou `voisins` est un plus, croiser deux `confusables` est évité.
 * only : ne composer que ce niveau ; les autres grilles déjà croisées (champ `layout`) comptent alors dans les apparitions.
 * Une notion `prioritaire` est à placer en premier (les notions clés d'un niveau).
 * levelUses : apparitions au plus dans les grilles composées ensemble (1 : aucun mot répété d'une grille à l'autre).
 * steps : essais par grille. tries : passages au plus ; chacun repart du meilleur, tant qu'une grille est sous la cible.
 * Renvoie { plan: [{ id, level, grid, width, height, layout, kept, fresh, stats, errors }], unused }.
 */
export function planBranch(grids, { count, notions = gridNotions(grids), only, maxUses = MAX_APPEARANCES, levelUses = maxUses, seed = 1, steps = 40000, tries = 4 }) {
  const todo = grids.filter((g) => !only || g.level === only);
  const short = shortages(todo, notions, count, maxUses);
  if (short.length) throw new Error(short.join("\n"));
  const used = new Map();
  for (const g of grids) if (!todo.includes(g)) for (const { answer } of readLayout(g.src.layout)) used.set(answer, (used.get(answer) ?? 0) + 1);
  const last = todo.some((g) => g.level === Math.max(...grids.map((x) => x.level))); // avant, une notion peut encore attendre le niveau suivant
  const words = notions.map((n) => ({
    answer: n.mot, level: n.niveau,
    // levelUses : limite dans les grilles composées ensemble, pour éviter les redites d'une grille à l'autre
    used: maxUses - Math.max(0, Math.min(levelUses, maxUses - (used.get(n.mot) ?? 0))), must: n.prioritaire || (last && n.statut !== "nouvelle"), avoid: n.confusables,
    related: [...(n.voisins ?? []), ...(n.grappe ? notions.filter((x) => x !== n && x.grappe === n.grappe).map((x) => x.mot) : [])],
  }));
  const goals = todo.map((g) => ({
    count, level: g.level, grid: g.grid, mystery: g.src.mystery.answer, banned: banned(g), wants: new Map([...g.src.words.map((w) => [w.answer, KEEP]), ...notions.filter((n) => n.prioritaire).map((n) => [n.mot, KEEP * 3])]),
  }));
  const below = (list) => list.reduce((n, g) => n + g.errors.length, 0);
  let found = composeGrids(words, goals, seed, { maxUses, steps });
  for (let k = 1; k < tries && below(found); k++) {
    const next = composeGrids(words, goals.map((g, i) => ({ ...g, from: found[i].placed, turns: found[i].errors.length ? 4 : 1 })), seed + k * 7919, { maxUses, steps });
    if (below(next) < below(found)) found = next;
  }

  const seen = new Set(todo[0].level > 1 ? used.keys() : []);
  const plan = todo.map((g, i) => {
    const { width, height, placed, errors } = found[i], own = new Set(g.src.words.map((w) => w.answer)), answers = placed.map((p) => p.answer);
    const fresh = answers.filter((a) => !seen.has(a));
    fresh.forEach((a) => seen.add(a));
    return { id: g.id, level: g.level, grid: g.grid, width, height, layout: layoutLines(placed), kept: answers.filter((a) => own.has(a)), fresh, stats: crossedStats({ width, height, words: placed }), errors };
  });
  const placed = new Set([...used.keys(), ...plan.flatMap((g) => readLayout(g.layout).map((p) => p.answer))]);
  return { plan, unused: notions.filter((n) => !placed.has(n.mot) && (!only || n.niveau <= only)).map((n) => n.mot) };
}
