import { test } from "node:test";
import assert from "node:assert/strict";
import { updateCount } from "../../src/updatecore.ts";

// #784 Ce qu'annonce le message de mise à jour
const feat = (text) => ({ kind: "feat", text });
const fix = (text) => ({ kind: "fix", text });
const installed = [feat("ancienne"), fix("vieux bug")];

test("seules les nouveautés sont comptées, au singulier comme au pluriel", () => {
  assert.equal(updateCount(installed, [feat("a"), fix("b"), ...installed]), "+1 nouveauté");
  assert.equal(updateCount(installed, [feat("a"), feat("b"), fix("c"), ...installed]), "+2 nouveautés");
});

test("sans nouveauté, les corrections", () => {
  assert.equal(updateCount(installed, [fix("a"), ...installed]), "1 correction");
  assert.equal(updateCount(installed, [fix("a"), fix("b"), ...installed]), "2 corrections");
});

test("rien à compter", () => {
  assert.equal(updateCount(installed, installed), null);
  assert.equal(updateCount(installed, []), null);
});

test("une mise en production sautée est comptée aussi (toutes les versions à la fois)", () => {
  assert.equal(updateCount(installed, [feat("d'aujourd'hui"), feat("de la version sautée"), ...installed]), "+2 nouveautés");
});
