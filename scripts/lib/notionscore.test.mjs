import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { answer, emptyDefis } from "../../src/defiscore.ts";
import { BRANCH_LOGOS } from "../../src/branchlogos.ts";
import { breakable, chipStatus, gaugeDots, gradeFill, orderChips, pickPipeline, shardNote, shardsPer, winsToToken } from "../../src/notionscore.ts";

// #475 Page Notions : choix des questions, jauge ◆, ordre des puces
const D = [{ reponse: "vrai" }, { reponse: "faux" }];
const state = (cards) => ({ ...emptyDefis(), cards, tested: Object.values(cards).filter((c) => c.tested).length });
const fresh = (...keys) => keys.map((key) => ({ key, read: false }));
const read = (...keys) => keys.map((key) => ({ key, read: true }));

test("pipeline : 3 jamais ouvertes, 2 à revoir, dans cet ordre", () => {
  const s = state({ r1: { seen: [0] }, r2: { seen: [1] }, r3: { seen: [0] } });
  assert.deepEqual(pickPipeline([...read("o1", "r1", "r2", "r3"), ...fresh("n1", "n2", "n3", "n4")], s), ["n1", "n2", "n3", "r1", "r2"]);
});

test("pipeline : complété par les fiches ouvertes, puis par le reste des nouvelles et des ratées", () => {
  assert.deepEqual(pickPipeline([...fresh("n1"), ...read("o1", "o2", "o3", "o4", "o5")], emptyDefis()), ["n1", "o1", "o2", "o3", "o4"]);
  assert.deepEqual(pickPipeline([...fresh("n1", "n2", "n3", "n4", "n5", "n6"), ...read("o1")], emptyDefis()), ["n1", "n2", "n3", "o1", "n4"]);
  const s = state(Object.fromEntries(["r1", "r2", "r3", "r4"].map((k) => [k, { seen: [0] }])));
  assert.deepEqual(pickPipeline(read("r1", "r2", "r3", "r4"), s), ["r1", "r2", "r3", "r4"]);
});

test("pipeline : jamais une notion testée ni en attente ; plus court, ou vide", () => {
  const s = state({ t: { seen: [0], tested: true }, w: { seen: [0], waiting: true } });
  assert.deepEqual(pickPipeline(read("t", "w", "o"), s), ["o"]);
  assert.deepEqual(pickPipeline(read("t", "w"), s), []);
  assert.deepEqual(pickPipeline([], s), []);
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
    let s = state(Object.fromEntries(Array.from({ length: before }, (_, i) => [`x${i}`, { seen: [0], tested: true }])));
    const tokens = [];
    ["a", "b", "c", "d", "e"].forEach((k, i) => {
      const r = answer(s, k, 0, i % 2 ? "faux" : "vrai", D); // 3 bonnes réponses sur 5
      if (r.ok) tokens.push(r.token);
      s = r.state;
    });
    assert.equal(winsToToken(gaugeDots(s.tested, 3), 3), tokens.indexOf(true) + 1);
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

test("grade : la barre va du grade actuel au suivant", () => {
  assert.equal(gradeFill(40, 25, 60), 43);
  assert.equal(gradeFill(0, 0, 5), 0);
  assert.equal(gradeFill(60, 25, 60), 100);
});

test("cascade : 10, 8 ou 6 éclats par notion, des notes qui montent toujours et finissent en haut", () => {
  assert.deepEqual([1, 2, 3, 5].map(shardsPer), [10, 8, 6, 6]);
  for (const per of [6, 8, 10])
    for (let dot = 0; dot < 5; dot++) {
      const notes = Array.from({ length: per }, (_, k) => shardNote(dot, k, per));
      assert.ok(notes.every((n, i) => n && (!i || n >= notes[i - 1])), `${per}/${dot}`);
    }
  assert.equal(shardNote(4, 5, 6), 93);
});

test("chaque branche a son logo", () => {
  for (const b of JSON.parse(readFileSync(new URL("../../src/branches.json", import.meta.url), "utf8"))) assert.ok(BRANCH_LOGOS[b.id], b.id);
});
