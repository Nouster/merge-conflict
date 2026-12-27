import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { answer, emptyDefis, parseDefis, release } from "../../src/defiscore.ts";
import { BRANCH_LOGOS } from "../../src/branchlogos.ts";
import { BONUS_MS, breakable, chipStatus, gaugeDots, orderChips, pickPipeline, quizChoices, shardNote, shardsPer, winsToToken, wordingAt } from "../../src/notionscore.ts";

// #475 Page Notions : choix des questions, jauge ◆, ordre des puces
const state = (cards) => parseDefis({ cards, counts: {} });
const fresh = (...keys) => keys.map((key) => ({ key, read: false }));
const read = (...keys) => keys.map((key) => ({ key, read: true }));

test("#684 pipeline : les jamais posées (jamais ouvertes d'abord), puis de la plus ancienne à la plus récente", () => {
  const s = state({ a: { seen: [0], tested: true, at: 30, asks: 1 }, b: { seen: [0], waiting: true, at: 10, asks: 2 }, c: { seen: [0], at: 20, asks: 1 } });
  const found = [...read("o1", "a", "b", "c"), ...fresh("n1")];
  assert.deepEqual(pickPipeline(found, s), ["n1", "o1", "b", "c", "a"]);
  assert.deepEqual(pickPipeline([...found, ...fresh("n2", "n3", "n4")], s), ["n1", "n2", "n3", "n4", "o1"]);
  assert.deepEqual(pickPipeline(read("a", "b"), s), ["b", "a"]); // plus court
  assert.deepEqual(pickPipeline([], s), []);
});

test("#684 pipeline : aucune notion ne revient avant les autres, juste ou ratée, même après une fin de grille", () => {
  const found = read(...Array.from({ length: 13 }, (_, i) => `n${i}`));
  let s = emptyDefis();
  const asked = [];
  for (let run = 0; run < 13; run++) {
    for (const [i, k] of pickPipeline(found, s).entries()) {
      asked.push(k);
      s = answer(s, k, (run + i) % 3 > 0, false, 1000).state; // même heure pour toutes : l'ordre tient quand même
    }
    if (run % 2) s = parseDefis(JSON.parse(JSON.stringify(release(s))));
  }
  for (let i = 0; i + 13 <= asked.length; i += 13) assert.equal(new Set(asked.slice(i, i + 13)).size, 13);
});

test("#684 formulation : les deux à tour de rôle ; une seule reste la même", () => {
  assert.deepEqual([0, 1, 2, 3].map((n) => wordingAt(["alt", "indice"], n)), ["alt", "indice", "alt", "indice"]);
  assert.deepEqual([0, 1].map((n) => wordingAt(["indice"], n)), ["indice", "indice"]);
});

test("jauge : 2 points puis 5 bonnes réponses = une ◆ et de nouveau 2 points", () => {
  assert.equal(gaugeDots(2), 2);
  assert.equal(gaugeDots(7, 5), 2); // avant le push, la jauge montre l'ancienne valeur
  assert.equal(gaugeDots(7), 2);
  assert.equal(winsToToken(2, 5), 3);
  assert.equal(winsToToken(1, 3), 0);
  assert.equal(gaugeDots(5), 0);
});

test("fin dorée avec un score de 3/5 : elle suit exactement la ◆ rendue par answer()", () => {
  for (let before = 0; before < 10; before++) {
    let s = Array.from({ length: before }).reduce((acc, _, i) => answer(acc, `x${i}`, true).state, emptyDefis());
    const tokens = [];
    ["a", "b", "c", "d", "e"].forEach((k, i) => {
      const r = answer(s, k, !(i % 2)); // 3 bonnes réponses sur 5
      if (!(i % 2)) tokens.push(r.token);
      s = r.state;
    });
    assert.equal(winsToToken(gaugeDots(s.good, 3), 3), tokens.indexOf(true) + 1);
    assert.equal(tokens.includes(true), before % 5 >= 2);
  }
});

test("puces : pipeline, puis à tester, puis testées ; une réponse pas encore poussée reste éteinte", () => {
  assert.deepEqual(orderChips(["a", "b", "c", "d"], ["d", "b"], (k) => k === "a"), ["d", "b", "c", "a"]);
  const s = state({ a: { seen: [0], tested: true }, b: { seen: [0], waiting: true } });
  assert.equal(chipStatus(s, "a", new Set(["a"])), "todo");
  assert.equal(chipStatus(s, "a", new Set()), "tested");
  assert.equal(chipStatus(s, "b", new Set()), "waiting");
});

test("noms : coupés seulement avant une majuscule ou après un point", () => {
  assert.equal(breakable("NullPointerException"), "Null\u200bPointer\u200bException");
  assert.equal(breakable("application.properties"), "application.\u200bproperties");
  assert.equal(breakable("Encapsulation"), "Encapsulation");
  assert.equal(breakable("ArrayList"), "Array\u200bList");
});

test("QCM : 4 réponses différentes, dont la bonne ; « voir aussi » d'abord, puis le même niveau", () => {
  const cards = ["A", "B", "C", "D", "E", "F"].map((mot, i) => ({ mot, niveau: i < 4 ? 1 : 2 }));
  for (let n = 0; n < 50; n++) {
    const c = quizChoices({ mot: "A", niveau: 1, voirAussi: ["E", "ZZ", "A"] }, cards);
    assert.equal(new Set(c).size, 4);
    assert.ok(c.includes("A") && c.includes("E") && !c.includes("ZZ") && !c.includes("F"));
  }
  // niveau trop petit : complété par le reste de la branche
  assert.equal(new Set(quizChoices({ mot: "E", niveau: 2, voirAussi: [] }, cards)).size, 4);
  assert.equal(BONUS_MS, 10_000);
});
