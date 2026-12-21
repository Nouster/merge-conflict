import { test } from "node:test";
import assert from "node:assert/strict";
import { QUEUE_MAX, buildRun, dequeue, enqueue, fmtMetric, fmtNumber, fmtTime, newClientId, parseQueue, rebaseMessage, reflog, scopeSub, withPending } from "../../src/runcore.ts";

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

test("numérotation des essais : ceux en attente prennent les numéros suivants du serveur", () => {
  const server = [
    { attempt: 1, score: 1870, durationMs: 262_000, mysteryMs: 115_000, isDuel: false },
    { attempt: 2, score: 2120, durationMs: 241_000, mysteryMs: 80_000, isDuel: false },
  ];
  const all = withPending(server, [run("a"), run("b"), run("c", "git-2")], "git-1");
  assert.deepEqual(all.map((a) => [a.attempt, Boolean(a.pending)]), [[1, false], [2, false], [3, true], [4, true]]);
  assert.deepEqual(withPending([], [run("a")], "git-1").map((a) => a.attempt), [1], "premier essai joué hors ligne");
});

test("reflog : plus récent d'abord, étiquettes classé, record et duel", () => {
  const a = (attempt, score, isDuel = false) => ({ attempt, score, durationMs: 1000, mysteryMs: null, isDuel });
  const rows = reflog([a(1, 1870), a(2, 2120), a(3, 2480, true), a(4, 2610)]);
  assert.deepEqual(rows.map((r) => r.attempt.attempt), [4, 3, 2, 1]);
  assert.deepEqual(rows.map((r) => r.tags), [["record"], ["duel"], [], ["classé"]]);
  assert.deepEqual(rows.map((r) => r.index), [0, 1, 2, 3], "HEAD@{n}");
  // premier essai = meilleur : classé et record ensemble ; égalité : le premier atteint
  assert.deepEqual(reflog([a(1, 900)])[0].tags, ["classé", "record"]);
  assert.deepEqual(reflog([a(1, 500), a(2, 900), a(3, 900)]).map((r) => r.tags), [[], ["record"], ["classé"]]);
  assert.deepEqual(reflog([]), []);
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
  assert.equal(fmtMetric("score", 1870), "1\u202f870");
  assert.equal(fmtMetric("time", 262_400), "4:22");
});

// #348 Classements Branche et Général : sous-titres
test("sous-titre du classement selon le périmètre", () => {
  const p = { where: "Git · grille 3", branch: "Git", grids: 5, players: 1306, metric: "score" };
  assert.equal(scopeSub("grid", p), "Git · grille 3 · 1\u202f306 joueur·se·s · premier essai");
  assert.equal(scopeSub("branch", p), "Branche Git · 5 grilles · 1\u202f306 joueur·se·s · somme des premiers essais");
  assert.equal(scopeSub("overall", { ...p, players: 1 }), "Toutes les branches · 1 joueur·se · somme des premiers essais");
  assert.match(scopeSub("branch", { ...p, grids: 1, metric: "time" }), /1 grille · .*plus de grilles jouées d'abord/);
});
