import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

// #178 POO niveau 3 : définitions en Java, sans PHP ni nom du patron dans les extraits
const grid = JSON.parse(readFileSync(new URL("../../content/poo/niveau-3.json", import.meta.url), "utf8"));

test("#178 aucune définition de POO 3 n'est écrite en PHP", () => {
  for (const w of grid.words) assert.doesNotMatch(w.clue, /\$\w|->|::|__construct|\?self/, `${w.answer} : ${w.clue}`);
});

test("#178 les extraits des patrons ne donnent ni le nom ni les mots-clés habituels", () => {
  for (const id of ["SINGLETON", "FABRIQUE", "OBSERVATEUR"]) {
    const { clue } = grid.words.find((w) => w.answer === id);
    assert.doesNotMatch(clue, /getInstance|create|listener|attach|singleton|factory|fabrique|observ/i, `${id} : ${clue}`);
  }
});
