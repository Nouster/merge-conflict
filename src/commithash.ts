// #711 Le hash d'un commit du git log vient du mot, comme git le tire du contenu : même mot, même hash, chez tout le monde.

/** FNV-1a sur 32 bits, puis un mélange final ; 7 caractères hexadécimaux, comme `git log --oneline`. */
export function commitHash(theme: string, answer: string): string {
  let n = 0x811c9dc5;
  for (const c of `${theme}:${answer}`) n = Math.imul(n ^ c.charCodeAt(0), 0x01000193);
  n = Math.imul(n ^ (n >>> 16), 0x45d9f3b);
  return ((n ^ (n >>> 16)) >>> 0).toString(16).padStart(8, "0").slice(0, 7);
}
