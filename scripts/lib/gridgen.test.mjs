// #550 Grilles d'examen : alternatives et construction. Node 22 retire les types TypeScript.
import { test } from "node:test";
import assert from "node:assert/strict";

test("#177 altClue : l'alternative si elle existe, sinon la définition d'origine", async () => {
  const { altClue } = await import("../../src/gridgen.ts");
  assert.deepEqual(altClue({ clue: "Origine", alt: ["Autre"] }), { clue: "Autre", orig: "Origine" });
  assert.deepEqual(altClue({ clue: "Origine" }), { clue: "Origine" });
  assert.deepEqual(altClue({ clue: "Origine", alt: ["  "] }), { clue: "Origine" });
});

test("#177 buildCrossword garde la définition d'origine à côté de l'alternative", async () => {
  const { buildCrossword, rng } = await import("../../src/gridgen.ts");
  const words = ["COMMIT", "MERGE", "BRANCHE", "REBASE"].map((answer) => ({ answer, clue: `def ${answer}`, fact: "f", theme: "git", alt: [`alt ${answer}`] }));
  const g = buildCrossword(words, rng(7));
  assert.ok(g);
  for (const w of g.words) {
    assert.equal(w.clue, `alt ${w.answer}`);
    assert.equal(w.orig, `def ${w.answer}`);
  }
});
