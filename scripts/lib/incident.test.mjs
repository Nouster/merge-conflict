import { test } from "node:test";
import assert from "node:assert/strict";
import {
  clickChance, eighth, incidentBpm, incidentCutoff, incidentStep, pingEvery, plan,
} from "../../src/incidentcore.ts";

// #204 Musique sous chrono des examens : tout suit le temps restant

test("tempo : 112 bpm, monte de 30 s à 10 s, 140 bpm sous 10 s", () => {
  assert.equal(incidentBpm(90), 112);
  assert.equal(incidentBpm(31), 112);
  assert.equal(incidentBpm(30), 112);
  assert.equal(incidentBpm(20), 126);
  assert.equal(incidentBpm(10), 140);
  assert.equal(incidentBpm(3), 140);
  for (let r = 40; r > 0; r -= 0.5) assert.ok(incidentBpm(r - 0.5) >= incidentBpm(r), "le tempo ne redescend jamais");
});

test("filtre passe-bas : de 300 Hz à 4,8 kHz", () => {
  assert.equal(incidentCutoff(60), 300);
  assert.equal(incidentCutoff(120), 300);
  assert.equal(incidentCutoff(30), 1200);
  assert.equal(incidentCutoff(0), 4800);
});

test("ping de monitoring 1/16 → 1/8 → 1/4, disques de plus en plus denses puis muets", () => {
  assert.deepEqual([pingEvery(50), pingEvery(30), pingEvery(20)], [16, 8, 4]);
  assert.ok(clickChance(20) > clickChance(50));
  assert.equal(clickChance(9), 0);
});

const voices = (rem, n = 64) => {
  const seen = [];
  for (let s = 0; s < n; s++) seen.push(incidentStep(s, rem, () => 0));
  return seen;
};

test("au-dessus de 30 s : basse sur chaque croche, pas d'alarme ni de cœur", () => {
  const v = voices(45);
  assert.ok(v.every((x) => x.includes("bass")));
  assert.ok(!v.flat().includes("alarm"));
  assert.ok(!v.flat().includes("heart"));
});

test("de 30 s à 10 s : alarme à deux tons une mesure sur deux", () => {
  const v = voices(20);
  const bars = v.map((x, s) => (x.includes("alarm") ? s : -1)).filter((s) => s >= 0);
  assert.deepEqual(bars, [0, 32]);
});

test("sous 10 s : cœur sur chaque temps, basse sur les temps forts seulement, plus de disques", () => {
  const v = voices(5);
  v.forEach((x, s) => assert.equal(x.includes("heart"), s % 2 === 0));
  v.forEach((x, s) => assert.equal(x.includes("bass"), s % 8 === 0));
  assert.ok(!v.flat().includes("click"));
  assert.ok(!v.flat().includes("alarm"));
});

test("horloge injectée : le tempo suit le chrono pendant la planification", () => {
  // 10 s d'horloge audio en partant de 32 s restantes : on traverse 30 s puis 10 s n'est pas atteint
  const p = plan(0, 0, 10, (t) => 32 - t);
  const gaps = p.steps.slice(1).map((s, i) => s.t - p.steps[i].t);
  assert.ok(Math.abs(gaps[0] - eighth(32)) < 1e-9);
  assert.ok(gaps.at(-1) < gaps[0], "les croches se resserrent quand le temps file");
  assert.ok(p.next >= 10);
  assert.equal(p.step, p.steps.length);
});
