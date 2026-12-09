import { test } from "node:test";
import assert from "node:assert/strict";
import { arcPath, gridUnlocked, isMulti, levelEvent, levelInfo, levelUnlocked, lockText, needed, pillText, ringLabel, summaryText, visibleGrids } from "../../src/levelcore.ts";

// #262 Plusieurs grilles par niveau : déblocage, anneau, lignes visibles, événements
const ids = (l, n) => Array.from({ length: n }, (_, i) => (i ? `poo-${l}-${i + 1}` : `poo-${l}`));
const done = (...d) => (id) => d.includes(id);
const info = (l, n, ...d) => levelInfo(ids(l, n), done(...d));

test("état d'un niveau : grilles terminées, prochaine grille, complet", () => {
  const a = info(1, 5, "poo-1", "poo-1-2");
  assert.deepEqual([a.done, a.total, a.next, a.full], [2, 5, 2, false]);
  assert.equal(pillText(a), "2/5 grilles");
  assert.equal(ringLabel(a), "2 grilles sur 5");
  assert.equal(ringLabel(info(1, 5, "poo-1")), "1 grille sur 5");
  const full = info(1, 5, ...ids(1, 5));
  assert.deepEqual([full.full, full.next], [true, -1]);
  assert.equal(isMulti(a), true);
  assert.equal(isMulti(info(1, 1)), false);
});

test("les grilles se débloquent dans l'ordre, une grille finie se rejoue", () => {
  const a = info(1, 5, "poo-1");
  const fin = done("poo-1");
  assert.equal(gridUnlocked(a, 0, fin), true);
  assert.equal(gridUnlocked(a, 1, fin), true);
  assert.equal(gridUnlocked(a, 2, fin), false);
  // une grille finie plus loin (joueur d'avant) reste jouable
  assert.equal(gridUnlocked(a, 3, done("poo-1", "poo-1-4")), true);
});

test("le niveau N+1 se débloque après 3 grilles du niveau N, seulement si N a plusieurs grilles", () => {
  const l2 = info(2, 5);
  assert.equal(levelUnlocked(null, info(1, 5)), true);
  assert.equal(levelUnlocked(info(1, 5, "poo-1", "poo-1-2"), l2), false);
  assert.equal(levelUnlocked(info(1, 5, "poo-1", "poo-1-2", "poo-1-3"), l2), true);
  // une seule grille au niveau précédent : jamais de verrou (toutes les autres branches)
  assert.equal(levelUnlocked(info(1, 1), info(2, 1)), true);
  assert.equal(levelUnlocked(info(1, 1, "git-1"), info(2, 1)), true);
  // un niveau déjà entamé reste ouvert
  assert.equal(levelUnlocked(info(1, 5, "poo-1"), info(2, 5, "poo-2")), true);
  // moins de 3 grilles au niveau précédent : il faut les finir toutes
  assert.equal(needed(info(1, 2)), 2);
  assert.equal(levelUnlocked(info(1, 2, "poo-1"), info(2, 5)), false);
  assert.equal(levelUnlocked(info(1, 2, "poo-1", "poo-1-2"), info(2, 5)), true);
});

test("texte du verrou : encore K grille(s)", () => {
  assert.equal(lockText(info(1, 5)), "🔒 encore 3 grilles");
  assert.equal(lockText(info(1, 5, "poo-1", "poo-1-2")), "🔒 encore 1 grille");
});

test("lignes d'un niveau déplié : la suivante et la verrouillée d'après, tout si on le demande ou si le niveau est complet", () => {
  assert.deepEqual(visibleGrids(info(1, 5), false), [0, 1]);
  assert.deepEqual(visibleGrids(info(1, 5, "poo-1", "poo-1-2"), false), [2, 3]);
  assert.deepEqual(visibleGrids(info(1, 5, "poo-1", "poo-1-2", "poo-1-3", "poo-1-4"), false), [4]);
  assert.deepEqual(visibleGrids(info(1, 5, "poo-1"), true), [0, 1, 2, 3, 4]);
  assert.deepEqual(visibleGrids(info(1, 5, ...ids(1, 5)), false), [0, 1, 2, 3, 4]);
  assert.equal(summaryText(1), "✓ 1 grille jouée");
  assert.equal(summaryText(3), "✓ 3 grilles jouées");
});

test("événements : une grille de plus, le niveau suivant se débloque, 5/5 merge le niveau", () => {
  const l1 = (...d) => info(1, 5, ...d), l2 = (...d) => info(2, 5, ...d);
  const g = ["poo-1", "poo-1-2", "poo-1-3", "poo-1-4", "poo-1-5"];
  assert.equal(levelEvent(null, l1(g[0]), l1(g[0], g[1]), null), "grid");
  assert.equal(levelEvent(null, l1(), l1(), null), null);
  // la 3e grille du niveau 1 débloque le niveau 2
  assert.equal(levelEvent(l1(g[0], g[1], g[2]), l2(), l2(), l1(g[0], g[1])), "unlock");
  assert.equal(levelEvent(l1(g[0], g[1]), l2(), l2(), l1(g[0])), null);
  // la 5e grille merge le niveau
  assert.equal(levelEvent(null, l1(...g.slice(0, 4)), l1(...g), null), "merge");
  // un niveau à une seule grille ne merge pas
  assert.equal(levelEvent(null, info(1, 1), info(1, 1, "poo-1"), null), "grid");
});

test("anneau : un arc par grille, chemins SVG sur un cercle de rayon 9", () => {
  const arcs = Array.from({ length: 5 }, (_, i) => arcPath(i, 5));
  assert.equal(new Set(arcs).size, 5);
  for (const a of arcs) assert.match(a, /^M[\d. ]+ A9 9 0 [01] 1 [\d. ]+$/);
  assert.match(arcPath(0, 1), /A9 9 0 1 1/);
});
