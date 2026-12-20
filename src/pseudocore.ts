// #346 Pseudo en ligne (pseudo#tag), sans navigateur (testé par node --test).
// Mêmes règles que la fonction SQL public.pseudo_allowed (supabase/migrations) : le serveur a le dernier mot.

export const PSEUDO_MIN = 3;
export const PSEUDO_MAX = 20;
export const DEFAULT_PSEUDO = "ghost";

export interface Blocklist {
  /** Refusé si le pseudo normalisé, séparateurs retirés, contient le mot. */
  contains: string[];
  /** Refusé si un morceau du pseudo (entre séparateurs) est exactement le mot : « con » oui, « console » non. */
  exact: string[];
}

const LEET: Record<string, string> = { "0": "o", "1": "i", "3": "e", "4": "a", "5": "s", "7": "t", "@": "a" };
const SEP = /[_.>-]/g;

/** Minuscules, accents retirés, leetspeak (0→o 1→i 3→e 4→a 5→s 7→t @→a). */
export const normalisePseudo = (s: string) =>
  s
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[013457@]/g, (c) => LEET[c] ?? c);

/** Le nom du profil en pseudo en ligne : accents retirés, espaces en « _ », seulement lettres, chiffres, _ - . > ; null si trop court. */
export function toPseudo(name: string): string | null {
  const p = name
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .trim()
    .replace(/\s+/g, "_")
    .replace(/[^A-Za-z0-9_.>-]/g, "")
    .slice(0, PSEUDO_MAX);
  return p.length >= PSEUDO_MIN ? p : null;
}

/** 3 à 20 caractères permis et aucun mot de la liste noire. */
export function isPseudoAllowed(p: string, list: Blocklist): boolean {
  if (!/^[A-Za-z0-9_.>-]+$/.test(p) || p.length < PSEUDO_MIN || p.length > PSEUDO_MAX) return false;
  const n = normalisePseudo(p);
  const joined = n.replace(SEP, "");
  const parts = n.split(/[_.>-]+/);
  return !list.contains.some((w) => joined.includes(w)) && !list.exact.some((w) => parts.includes(w));
}

/** Pseudo à envoyer pour un nom de profil : le nom converti s'il passe le filtre, sinon ghost. */
export const pseudoFor = (name: string, list: Blocklist) => {
  const p = toPseudo(name);
  return p && isPseudoAllowed(p, list) ? p : DEFAULT_PSEUDO;
};

/** Pourquoi un nom de profil n'est pas repris en ligne : trop court, refusé (réservé ou liste noire), ou null s'il passe. */
export function pseudoRefusal(name: string, list: Blocklist): "short" | "refused" | null {
  const p = toPseudo(name);
  if (!p) return "short";
  return isPseudoAllowed(p, list) ? null : "refused";
}

export const handle = (pseudo: string, tag: string) => `${pseudo}#${tag}`;
