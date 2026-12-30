// Mot verrouillé : les règles de choix (docs/mot-verrouille.md, partie 3), sans navigateur.
// Lues par la génération, la validation des grilles et les tests.
import type { Grid, GridLock } from "./types";

type LockGrid = Pick<Grid, "level" | "grid" | "words" | "lock">;

/** À partir de ce nombre de croisements, un mot reste libre : il sert aux grandes cascades. */
const CASCADE = 4;

/** Nombres de mots clés permis dans cette grille, du préféré au repli. Vide : pas de mot verrouillé. */
export function lockSizes(g: Pick<Grid, "level" | "grid">): number[] {
  if (g.level !== 1) return [];
  if (g.grid === 3 || g.grid === 4) return [2];
  return g.grid === 5 ? [3, 2] : [];
}

/** Pour chaque mot, les mots qui le croisent, dans l'ordre de ses cases. */
export function crossings(words: LockGrid["words"]): number[][] {
  const cells = words.map((w) => [...w.answer].map((_, i) => (w.dir === "across" ? `${w.row},${w.col + i}` : `${w.row + i},${w.col}`)));
  return cells.map((own, a) => own.flatMap((c) => cells.flatMap((other, b) => (b !== a && other.includes(c) ? [b] : []))));
}

/** Grilles croisées (30 mots et plus, #615) : un mot vertical de 7 lettres ou plus ne tient pas entier sur un petit téléphone. */
const tooTall = (g: LockGrid, i: number) => g.words.length >= 30 && g.words[i].dir === "down" && g.words[i].answer.length > 6;

const allowed = (cross: number[][], word: number, size: number) => cross[word].length === size && cross[word].every((key) => cross[key].length < CASCADE);

/** Le mot à verrouiller et ses mots clés ; à égalité de mots clés, le mot le plus long (qui tient à l'écran). */
export function pickLock(g: LockGrid): GridLock | undefined {
  const cross = crossings(g.words);
  for (const size of lockSizes(g)) {
    const fits = g.words.map((_, i) => i).filter((i) => allowed(cross, i, size));
    if (!fits.length) continue;
    const better = (a: number, b: number) => (tooTall(g, a) !== tooTall(g, b) ? !tooTall(g, b) : g.words[b].answer.length > g.words[a].answer.length);
    const word = fits.reduce((a, b) => (better(a, b) ? b : a));
    return { word, keys: cross[word] };
  }
  return undefined;
}

/** Ce qui ne respecte pas les règles dans le mot verrouillé enregistré. */
export function lockErrors(g: LockGrid): string[] {
  const sizes = lockSizes(g), { lock } = g;
  if (!sizes.length) return lock ? ["mot verrouillé interdit ici : seulement dans les grilles 3, 4 et 5 du niveau 1"] : [];
  const best = pickLock(g);
  if (!lock)
    return [
      best
        ? "mot verrouillé manquant : lance « npm run grids » et commite le résultat"
        : `aucun mot ne peut être verrouillé : il en faut un croisé par ${sizes.join(" ou ")} mots, eux-mêmes croisés par moins de ${CASCADE} mots (change « seed » ou un mot)`,
    ];
  const cross = crossings(g.words), own = cross[lock.word];
  if (!own) return [`mot verrouillé inconnu (indice ${lock.word})`];
  const errors: string[] = [];
  const name = g.words[lock.word].answer;
  const sorted = (list: number[]) => [...list].sort((a, b) => a - b).join();
  if (sorted(lock.keys) !== sorted(own)) errors.push(`mot verrouillé ${name} : ses mots clés doivent être tous les mots qui le croisent, et eux seuls`);
  if (own.length >= CASCADE) errors.push(`mot verrouillé ${name} : croisé par ${own.length} mots, il doit rester libre pour les cascades`);
  else if (!sizes.includes(own.length)) errors.push(`mot verrouillé ${name} : ${own.length} mot(s) clé(s), il en faut ${sizes.join(" ou ")}`);
  else if (best && own.length < best.keys.length) errors.push(`mot verrouillé ${name} : ${own.length} mots clés alors que la grille en permet ${best.keys.length}`);
  for (const key of own) if (cross[key].length >= CASCADE) errors.push(`mot clé ${g.words[key].answer} : croisé par ${cross[key].length} mots, il doit rester libre pour les cascades`);
  return errors;
}
