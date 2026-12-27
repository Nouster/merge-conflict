import test from "node:test";
import assert from "node:assert/strict";
import { checkDots, maxErrors, notionsLinkText, notionsTileText, nextTarget, nextCounter } from "../../src/endcore.ts";

const glyphs = (r, words = 14) => checkDots(r, words).map((d) => d.glyph).join("");

test("pastilles : 3/3, 2/3, 0/3", () => {
  assert.equal(glyphs({ errors: 0, mysteryEarly: true }), "✓✓✓");
  assert.equal(glyphs({ errors: 3, mysteryEarly: true }), "✓✗✓");
  assert.equal(glyphs({ errors: 2, mysteryEarly: false }), "✓✓✗");
  assert.equal(glyphs({ errors: 5, mysteryEarly: false }), "✓✗✗"); // la grille finie passe toujours
});

test("#633 peu d'erreurs : 3 au plus au-delà de 20 mots, 2 sinon", () => {
  assert.equal(maxErrors(14), 2);
  assert.equal(maxErrors(20), 2);
  assert.equal(maxErrors(21), 3);
  assert.equal(glyphs({ errors: 3, mysteryEarly: true }, 32), "✓✓✓");
  assert.equal(glyphs({ errors: 4, mysteryEarly: true }, 32), "✓✗✓");
});

test("lien des notions", () => {
  assert.equal(notionsLinkText(15), "15 nouvelles notions");
  assert.equal(notionsLinkText(1), "1 nouvelle notion");
  assert.equal(notionsLinkText(0), "Voir les notions");
});

test("#514 tuile des notions", () => {
  assert.equal(notionsTileText(15), "15 notions");
  assert.equal(notionsTileText(1), "1 notion");
  assert.equal(notionsTileText(0), "Notions");
});

test("#514 grille suivante : même niveau, niveau suivant ouvert ou fermé, dernière grille", () => {
  assert.equal(nextTarget("b", "c", true), "b");
  assert.equal(nextTarget(undefined, "c", true), "c");
  assert.equal(nextTarget(undefined, "c", false), null);
  assert.equal(nextTarget(undefined, undefined, false), null);
  assert.equal(nextCounter({ level: 1, grid: 2 }, 1, 5), "2/5");
  assert.equal(nextCounter({ level: 2 }, 1, 5), "niv. 2 · 1/5");
});
