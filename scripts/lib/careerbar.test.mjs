import assert from "node:assert/strict";
import { test } from "node:test";
import { lineState, lineText, wakeDue } from "../../src/careerbarcore.ts";

const names = ["Stagiaire", "Alternant·e", "Junior"];
const base = { last: 12, next: { done: 30, total: 120 }, exam: 0, wait: 0 };

test("sous Stagiaire : la part va vers Stagiaire, sans examen", () => {
  assert.deepEqual(lineState({ ...base, index: -1, next: { done: 3, total: 5 } }), { index: -1, next: 0, part: 0.6, boss: null });
});

test("en chemin, puis examen prêt, puis en attente après un refus", () => {
  assert.deepEqual(lineState({ ...base, index: 1 }), { index: 1, next: 2, part: 0.25, boss: "far" });
  const full = { ...base, index: 1, next: { done: 120, total: 120 }, exam: 2 };
  assert.equal(lineState(full).boss, "ready");
  assert.equal(lineState({ ...full, wait: 2 }).boss, "wait");
});

test("au dernier grade : ligne entière, sans hexagone", () => {
  assert.deepEqual(lineState({ ...base, index: 12, next: null }), { index: 12, next: null, part: 1, boss: null });
});

test("texte de remplacement", () => {
  assert.equal(lineText(names, -1, { done: 3, total: 5 }), "Sans grade, 3 sur 5 notions vers Stagiaire");
  assert.equal(lineText(names, 0, { done: 27, total: 50 }), "Stagiaire, 27 sur 50 notions vers Alternant·e");
  assert.equal(lineText(names, 2, null), "Junior, grade maximal");
});

test("le réveil se joue une fois ; un examen déjà tenté ne le rejoue pas", () => {
  assert.equal(wakeDue({ ready: true, woken: false, attempted: false }), "play");
  assert.equal(wakeDue({ ready: true, woken: true, attempted: false }), "no");
  assert.equal(wakeDue({ ready: true, woken: false, attempted: true }), "skip");
  assert.equal(wakeDue({ ready: false, woken: false, attempted: false }), "no");
});
