import { test } from "node:test";
import assert from "node:assert/strict";
import { QUEUE_MAX, buildRun, dequeue, enqueue, fmtNumber, fmtTime, newClientId, parseQueue, rebaseMessage } from "../../src/runcore.ts";

// #347 Envoi des runs, file hors ligne, historique des essais
const result = { score: 1870, stars: 2, durationMs: 262_400, mysteryMs: 115_000, wordTimesMs: [5000, 12_000, 300_000] };
const run = (id, gridId = "git-1") => buildRun(gridId, 1, result, "1.9.0", id);

test("un run est construit depuis le résultat, borné par la durée", () => {
  const r = buildRun("git-1", 1, result, "1.9.0", "a");
  assert.deepEqual(r, { clientId: "a", gridId: "git-1", version: 1, score: 1870, durationMs: 262_400, mysteryMs: 115_000, checks: 2, wordTimesMs: [5000, 12_000, 262_400], appVersion: "1.9.0" });
  assert.equal(buildRun("git-1", 1, { score: 10, stars: 1 }, "x", "a"), null, "sans durée : rien à envoyer");
  assert.equal(buildRun("git-1", 1, { score: 10, stars: 1, durationMs: 1000 }, "x", "a").mysteryMs, null);
  assert.equal(buildRun("git-1", 1, { score: 10, stars: 9, durationMs: 1000, mysteryMs: 5000 }, "x", "a").mysteryMs, 1000);
  assert.equal(buildRun("git-1", 1, { score: 10, stars: 9, durationMs: 1000 }, "x", "a").checks, 3);
});

test("l'identifiant d'envoi est stable en forme et différent d'un tirage à l'autre", () => {
  assert.match(newClientId(), /^[0-9a-z]+-[0-9a-z]{6}$/);
  assert.notEqual(newClientId(1, () => 0.1), newClientId(1, () => 0.2));
});

test("file hors ligne : ajout sans doublon, retrait, plafond, entrées abîmées ignorées", () => {
  let q = [];
  q = enqueue(q, run("a"));
  q = enqueue(q, run("a"));
  q = enqueue(q, run("b"));
  assert.deepEqual(q.map((r) => r.clientId), ["a", "b"]);
  assert.deepEqual(dequeue(q, "a").map((r) => r.clientId), ["b"]);
  assert.deepEqual(dequeue(q, "zz"), q);
  let big = [];
  for (let i = 0; i < QUEUE_MAX + 5; i++) big = enqueue(big, run(`r${i}`));
  assert.equal(big.length, QUEUE_MAX);
  assert.equal(big[0].clientId, "r5", "les plus anciens partent en premier");
  assert.deepEqual(parseQueue(JSON.parse(JSON.stringify(q))), q);
  assert.deepEqual(parseQueue([{ clientId: "x" }, null, 3, run("ok")]).map((r) => r.clientId), ["ok"]);
  assert.deepEqual(parseQueue("nope"), []);
  assert.deepEqual(parseQueue([{ ...run("bad"), score: -1 }]), []);
});

test("rebase : message seulement si un premier essai double des joueurs", () => {
  assert.equal(rebaseMessage({ attempt: 1, ranked: true, rank: 2, total: 9, beaten: 3, nearest: "null_ptr#4821" }), "rebase +3 ↑ tu doubles null_ptr");
  assert.equal(rebaseMessage({ attempt: 1, ranked: true, beaten: 1, nearest: null }), "rebase +1 ↑");
  assert.equal(rebaseMessage({ attempt: 1, ranked: true, beaten: 0 }), null);
  assert.equal(rebaseMessage({ attempt: 2, ranked: false }), null);
});

test("formats : nombres et temps", () => {
  assert.equal(fmtNumber(2480), "2\u202f480");
  assert.equal(fmtNumber(870), "870");
  assert.equal(fmtTime(65_000), "1:05");
  assert.equal(fmtTime(3_725_000), "1:02:05");
  assert.equal(fmtTime(0), "0:00");
});
