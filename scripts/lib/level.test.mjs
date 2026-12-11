import { test } from "node:test";
import assert from "node:assert/strict";
import { arcPath, gridUnlocked, isMulti, levelEvent, levelInfo, levelUnlocked, lockText, headOn, pillText, ringLabel, summaryText, visibleGrids } from "../../src/levelcore.ts";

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

test("toutes les grilles d'un niveau ouvert se jouent, dans le désordre", () => {
  const a = info(1, 5, "poo-1");
  for (let k = 0; k < 5; k++) assert.equal(gridUnlocked(a, k, done("poo-1")), true);
});

test("le niveau N+1 se débloque quand TOUTES les grilles du niveau N sont finies, seulement si N a plusieurs grilles", () => {
  const l2 = info(2, 5);
  assert.equal(levelUnlocked(null, info(1, 5)), true);
  assert.equal(levelUnlocked(info(1, 5, ...ids(1, 5).slice(0, 4)), l2), false);
  assert.equal(levelUnlocked(info(1, 5, ...ids(1, 5)), l2), true);
  // une seule grille au niveau précédent : jamais de verrou (toutes les autres branches)
  assert.equal(levelUnlocked(info(1, 1), info(2, 1)), true);
  // un niveau déjà entamé reste ouvert
  assert.equal(levelUnlocked(info(1, 5, "poo-1"), info(2, 5, "poo-2")), true);
});

test("texte du verrou : encore K grille(s), les grilles qui restent", () => {
  assert.equal(lockText(info(1, 5)), "🔒 encore 5 grilles");
  assert.equal(lockText(info(1, 5, "poo-1", "poo-1-2", "poo-1-3", "poo-1-4")), "🔒 encore 1 grille");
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

test("événements : une grille de plus, 5/5 merge le niveau", () => {
  const l1 = (...d) => info(1, 5, ...d);
  const g = ids(1, 5);
  assert.equal(levelEvent(l1(g[0]), l1(g[0], g[1])), "grid");
  assert.equal(levelEvent(l1(), l1()), null);
  assert.equal(levelEvent(l1(...g.slice(0, 4)), l1(...g)), "merge");
  // un niveau à une seule grille ne merge pas
  assert.equal(levelEvent(info(1, 1), info(1, 1, "poo-1")), "grid");
});

test("anneau : un arc par grille, chemins SVG sur un cercle de rayon 9", () => {
  const arcs = Array.from({ length: 5 }, (_, i) => arcPath(i, 5));
  assert.equal(new Set(arcs).size, 5);
  for (const a of arcs) assert.match(a, /^M[\d. ]+ A9 9 0 [01] 1 [\d. ]+$/);
  assert.match(arcPath(0, 1), /A9 9 0 1 1/);
});

test("#267 HEAD : sur la grille à jouer quand le niveau est déplié, sur le niveau sinon", () => {
  assert.equal(headOn(info(1, 5, "poo-1"), true), "grid");
  assert.equal(headOn(info(1, 5, "poo-1"), false), "level"); // replié
  assert.equal(headOn(info(1, 5, ...ids(1, 5)), true), "level"); // tout fini
  assert.equal(headOn(info(1, 1), false), "level"); // une seule grille : la ligne du niveau
});
