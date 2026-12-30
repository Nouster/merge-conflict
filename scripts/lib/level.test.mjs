import { test } from "node:test";
import assert from "node:assert/strict";
import { gridUnlocked, isMulti, levelInfo, levelUnlocked } from "../../src/levelcore.ts";

// #262 Plusieurs grilles par niveau : déblocage
const ids = (l, n) => Array.from({ length: n }, (_, i) => (i ? `poo-${l}-${i + 1}` : `poo-${l}`));
const done = (...d) => (id) => d.includes(id);
const info = (l, n, ...d) => levelInfo(ids(l, n), done(...d));

test("état d'un niveau : grilles terminées, prochaine grille, complet", () => {
  const a = info(1, 5, "poo-1", "poo-1-2");
  assert.deepEqual([a.done, a.total, a.next, a.full], [2, 5, 2, false]);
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
