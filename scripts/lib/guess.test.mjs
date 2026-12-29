// #723 #732 Merge final à trous, gain au prorata et exemple de la carte pull request.
import assert from "node:assert/strict";
import { test } from "node:test";
import { exampleLines } from "../../src/examplecore.ts";
import { eraseAt, gapWord, nextGap } from "../../src/gapcore.ts";
import { checksOf } from "../../src/checkcore.ts";
import { SCORE, guessGain } from "../../src/scorecore.ts";

test("gain : au prorata des lettres qui manquent, maximum inchangé", () => {
  assert.equal(guessGain(8, 8), 3000);
  assert.equal(guessGain(4, 8), 1500);
  assert.equal(guessGain(0, 8), 0);
  assert.equal(guessGain(13, 13), 3000);
  assert.equal(guessGain(5, 13), 1154);
  assert.equal(SCORE.mysteryGuess + SCORE.delivered, 4000);
});

test("check « merge avant la fin » : sans lettre devinée, il n'est pas donné", () => {
  assert.notDeepEqual(checksOf({ errors: 0, mysteryEarly: true }, 16), checksOf({ errors: 0, mysteryEarly: false }, 16));
});

test("saisie à trous : le curseur saute les lettres posées, ⌫ aussi", () => {
  const given = ["C", "", "", "M", ""];
  assert.equal(nextGap(given, [], 0), 1);
  assert.equal(nextGap(given, ["", "O"], 2), 2);
  assert.equal(nextGap(given, ["", "O", "M", "", "I"], 0), -1);
  assert.equal(nextGap(given, ["", "O", "M", "", "I"], 2, true), 2);
  assert.equal(gapWord(given, ["", "O", "M", "", "T"]), "COMMT");
  assert.equal(eraseAt(given, ["", "O"], 2), 1);
  assert.equal(eraseAt(given, ["", "O", "M", "", "T"], -1), 4);
  assert.equal(eraseAt(given, [], 1), -1);
});

test("exemple : shell (2 commandes, commentaire au-dessus), autre langage (5 lignes), sans commentaire", () => {
  assert.deepEqual(exampleLines("# voir l'état\ngit status\ngit add .   # tout préparer\ngit commit", "language-bash"), [
    { kind: "note", text: "# voir l'état" },
    { kind: "cmd", text: "git status" },
    { kind: "note", text: "# tout préparer" },
    { kind: "cmd", text: "git add ." },
  ]);
  const java = exampleLines("class A {\n  int x;\n\n  int y;\n  int z;\n}\n// fin", "language-java");
  assert.equal(java.length, 5);
  assert.ok(java.every((l) => l.kind === "code"));
  assert.deepEqual(exampleLines("SELECT 1;", "language-sql"), [{ kind: "code", text: "SELECT 1;" }]);
  assert.deepEqual(exampleLines("docker ps", ""), [{ kind: "cmd", text: "docker ps" }]);
  assert.deepEqual(exampleLines(""), []);
});
