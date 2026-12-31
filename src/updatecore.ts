// #784 Ce que la nouvelle version apporte : les lignes de patch note que la version installée n'a pas.
export interface Note {
  kind: string;
  text: string;
}

/** « +7 nouveautés » (lignes feat) ; sans nouveauté, « 4 corrections » ; rien à compter : null.
 *  Compare toutes les versions à la fois : qui a sauté une mise en production voit tout. */
export function updateCount(installed: Note[], next: Note[]): string | null {
  const known = new Set(installed.map((n) => `${n.kind}: ${n.text}`));
  const added = next.filter((n) => !known.has(`${n.kind}: ${n.text}`));
  const feats = added.filter((n) => n.kind === "feat").length;
  if (feats) return `+${feats} nouveauté${feats > 1 ? "s" : ""}`;
  const fixes = added.length;
  return fixes ? `${fixes} correction${fixes > 1 ? "s" : ""}` : null;
}
