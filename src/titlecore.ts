// #257 Titres de fiche animés selon le niveau : la logique, sans navigateur (testée par node --test).
// Niveau 1 : machine à écrire. Niveau 2 : ligne de diff. Niveau 3 : décodage hexadécimal.
// Première ouverture d'une fiche : version longue ; ensuite : version courte (titre seul, 600 ms au plus).

export type TitleKind = "typewriter" | "diff" | "decode";

export const titleKind = (niveau: number): TitleKind => (niveau <= 1 ? "typewriter" : niveau === 2 ? "diff" : "decode");

export const GLYPHS = "0123456789abcdef#$%&<>/*";

/** Délai par caractère de la machine à écrire : 35 ms au plus en version courte (jamais plus de 560 ms en tout), 55 ms en version longue. */
export const typePer = (len: number, long: boolean) => (long ? 55 : Math.min(35, 560 / Math.max(1, len)));

/** Nombre de caractères tapés à l'instant t (ms) : le premier apparaît tout de suite. */
export const typedCount = (len: number, t: number, long: boolean) => Math.max(0, Math.min(len, Math.floor(t / typePer(len, long)) + 1));

/** Le curseur bleu disparaît à 900 ms. */
export const cursorOn = (t: number) => t < 900;

/** Instant (ms) où le caractère i du titre est fixé par le décodage. */
export function lockAt(i: number, len: number, long: boolean) {
  return long ? 200 + i * 45 : 120 + (i * 380) / Math.max(1, len);
}

/** Texte du décodage à l'instant t : les caractères se fixent de gauche à droite, les espaces restent. */
export function decodeText(txt: string, t: number, long: boolean) {
  return [...txt]
    .map((ch, i) => (ch === " " || t >= lockAt(i, txt.length, long) ? ch : GLYPHS[(Math.floor(t / 40) * 7 + i * 13) % GLYPHS.length]))
    .join("");
}

/** Durée (ms) de l'animation du titre. */
export function titleDuration(kind: TitleKind, len: number, long: boolean) {
  if (kind === "typewriter") return Math.ceil(typePer(len, long) * len);
  if (kind === "diff") return long ? 1000 : 600;
  return Math.ceil(lockAt(Math.max(0, len - 1), len, long));
}

/** Titres de rubrique de la version longue : délai de départ (ms) du i-ème, et durée de la frappe (32 ms par caractère). */
export const headingDelay = (kind: TitleKind, i: number) => (kind === "diff" ? (i === 0 ? 550 : 800) : 250 + i * 150);
export const headingDuration = (len: number) => len * 32;

/** Fiches déjà ouvertes (valeurs inconnues ignorées). */
export const parseSeen = (raw: unknown): string[] => (Array.isArray(raw) ? [...new Set(raw.filter((x): x is string => typeof x === "string"))] : []);

/** Première ouverture de la fiche `key` : version longue, puis elle est notée comme vue. */
export function takeOpening(seen: readonly string[], key: string): { long: boolean; seen: string[] } {
  return seen.includes(key) ? { long: false, seen: [...seen] } : { long: true, seen: [...seen, key] };
}
