import test from "node:test";
import assert from "node:assert/strict";
import { checkDots, replayLabel, notionsLinkText } from "../../src/endcore.ts";

const glyphs = (r) => checkDots(r).map((d) => d.glyph).join("");

test("pastilles : 3/3, 2/3, 0/3", () => {
  assert.equal(glyphs({ errors: 0, mysteryEarly: true }), "✓✓✓");
  assert.equal(glyphs({ errors: 3, mysteryEarly: true }), "✓✗✓");
  assert.equal(glyphs({ errors: 2, mysteryEarly: false }), "✓✓✗");
  assert.equal(glyphs({ errors: 5, mysteryEarly: false }), "✓✗✗"); // la grille finie passe toujours
});

test("libellé de Rejouer", () => {
  assert.equal(replayLabel(checkDots({ errors: 0, mysteryEarly: true })), "Rejouer · 3 checks sur 3");
  assert.equal(replayLabel(checkDots({ errors: 3, mysteryEarly: true })), "Rejouer · 2 checks sur 3");
  assert.equal(replayLabel(checkDots({ errors: 5, mysteryEarly: false })), "Rejouer · 1 check sur 3");
});

test("lien des notions", () => {
  assert.equal(notionsLinkText(15), "15 nouvelles notions");
  assert.equal(notionsLinkText(1), "1 nouvelle notion");
  assert.equal(notionsLinkText(0), "Voir les notions");
});
