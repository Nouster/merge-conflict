import { test } from "node:test";
import assert from "node:assert/strict";
import { migrateSound, shouldHint, SOUND_DEFAULTS } from "../../src/soundcore.ts";

// #203 Son activé par défaut, choix des joueurs gardé, bouton muet, indice une seule fois

test("nouveau joueur : musique et effets activés, pas coupé", () => {
  assert.deepEqual(SOUND_DEFAULTS, { ambiance: true, effets: true, asked: false, muted: false, hinted: false });
  assert.deepEqual(migrateSound(null), SOUND_DEFAULTS);
  assert.deepEqual(migrateSound({}), SOUND_DEFAULTS);
});

test("joueur qui n'a jamais choisi (ancien défaut coupé) : son activé", () => {
  assert.deepEqual(migrateSound({ ambiance: false, effets: false, asked: false }), SOUND_DEFAULTS);
});

test("joueur qui a coupé le son : il reste coupé", () => {
  const s = migrateSound({ ambiance: false, effets: false, asked: true });
  assert.equal(s.ambiance, false);
  assert.equal(s.effets, false);
  const fx = migrateSound({ ambiance: false, effets: true, asked: true });
  assert.equal(fx.ambiance, false);
  assert.equal(fx.effets, true);
});

test("le bouton muet et l'indice sont gardés", () => {
  const s = migrateSound({ ambiance: true, effets: true, asked: true, muted: true, hinted: true });
  assert.equal(s.muted, true);
  assert.equal(s.hinted, true);
  assert.equal(s.ambiance, true);
});

test("indice : une fois, seulement si le son est vraiment activé", () => {
  assert.equal(shouldHint(SOUND_DEFAULTS), true);
  assert.equal(shouldHint({ ...SOUND_DEFAULTS, hinted: true }), false);
  assert.equal(shouldHint({ ...SOUND_DEFAULTS, muted: true }), false);
  assert.equal(shouldHint({ ...SOUND_DEFAULTS, ambiance: false, effets: false, asked: true }), false);
});
