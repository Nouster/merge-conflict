import { test } from "node:test";
import assert from "node:assert/strict";
import { HISTORY_KEPT, addGain, legacyHistory, mergeHistory, newPoints, parseHistory, seenAfterSync, slotRecords, toBaseScale, totalPoints } from "../../src/pointscore.ts";
import { canonical, emptySave, mergeSaves, parseSaveDoc, saveBytes, SAVE_MAX_BYTES } from "../../src/synccore.ts";

// #491 Points gagnés : historique, gains depuis la dernière visite, fusion de deux appareils
const rec = (best) => ({ best, stars: 3, plays: 1 });
/** Joue une suite de parties comme `saveResult` : records et historique. */
function play(games, start = { grids: {}, history: [] }, name = "a") {
  let { grids, history } = start;
  games.forEach(([grid, score, duel], i) => {
    const prev = grids[grid]?.best;
    history = addGain(history, { id: `${name}${i}`, at: 1000 + i, grid, score, prev, duel });
    grids = { ...grids, [grid]: rec(Math.max(prev ?? 0, score)) };
  });
  return { grids, history };
}

test("rejouer ne rapporte que ce qui dépasse le record", () => {
  const { grids, history } = play([["poo-2", 3310], ["poo-2", 4060], ["poo-2", 4060], ["poo-2", 900]]);
  assert.deepEqual(history.map(({ pts, from }) => ({ pts, from })), [{ pts: 750, from: 3310 }, { pts: 3310, from: undefined }]);
  assert.equal(totalPoints(grids), 4060);
});

test("le total est la somme des records, même quand l'historique a perdu ses vieilles lignes", () => {
  const games = Array.from({ length: 260 }, (_, i) => [`g${i % 50}`, 100 + i]);
  const { grids, history } = play(games);
  assert.equal(history.length, HISTORY_KEPT);
  assert.equal(history[0].id, "a259");
  assert.equal(history.at(-1).id, "a60");
  assert.equal(totalPoints(grids), Object.values(grids).reduce((n, g) => n + g.best, 0));
  assert.ok(history.reduce((n, l) => n + l.pts, 0) < totalPoints(grids));
});

test("duel : l'adversaire est gardé seulement si le record est battu", () => {
  const { history } = play([["git-1", 500], ["git-1", 400, "Lina#4821"], ["git-1", 650, "Lina#4821"]]);
  assert.deepEqual(history.map((l) => l.duel), ["Lina#4821", undefined]);
});

test("une partie à 0 point ne laisse pas de ligne, et une horloge en retard ne change pas l'ordre", () => {
  assert.deepEqual(play([["git-1", 0]]).history, []);
  const h = addGain([{ id: "x", at: 5000, grid: "a", pts: 1 }], { id: "y", at: 10, grid: "b", score: 5 });
  assert.deepEqual(h.map((l) => l.id), ["y", "x"]);
});

test("ancien joueur : une ligne par grille jouée, identique à chaque passage", () => {
  const grids = { "git-1": rec(900), "poo-1": rec(1200), "sql-1": rec(0) };
  const h = legacyHistory(grids);
  assert.deepEqual(h.map(({ grid, pts, at }) => ({ grid, pts, at })), [{ grid: "git-1", pts: 900, at: 0 }, { grid: "poo-1", pts: 1200, at: 0 }]);
  assert.deepEqual(mergeHistory(h, legacyHistory(grids)), h);
});

test("sauvegarde au format 1 : ses records deviennent des lignes ; au format 2, l'historique est relu tel quel", () => {
  const { history: _, ...old } = { ...emptySave(), schema: 1, grids: { "git-1": rec(900) } };
  assert.deepEqual(parseSaveDoc(old).save.history, legacyHistory(old.grids));
  assert.deepEqual(parseSaveDoc({ ...old, schema: 2, history: [] }).save.history, []);
});

test("deux appareils : ni doublon, ni perte", () => {
  const start = { grids: { "git-1": rec(900) }, history: legacyHistory({ "git-1": rec(900) }) };
  const a = play([["git-1", 1000], ["sql-1", 300]], start, "a"), b = play([["git-1", 1200], ["poo-1", 400]], start, "b");
  const doc = (s) => ({ ...emptySave(), ...s });
  const m = mergeSaves(doc(a), doc(b));
  assert.equal(canonical(m), canonical(mergeSaves(doc(b), doc(a))));
  assert.equal(canonical(mergeSaves(m, doc(a))), canonical(m));
  assert.deepEqual(m.history.map((l) => l.id).sort(), ["a0", "a1", "b0", "b1", "old:git-1"]);
  assert.equal(totalPoints(m.grids), 1200 + 300 + 400);
});

test("git reset --hard sur un appareil : l'historique de l'autre ne revient pas", () => {
  const old = { ...emptySave(), ...play([["git-1", 900]]) };
  assert.deepEqual(mergeSaves(old, { ...emptySave(), resets: 1 }).history, []);
});

test("fusion plafonnée : l'ordre des synchros ne change rien, et 200 lignes restent petites", () => {
  const many = (n, k) => Array.from({ length: k }, (_, i) => ({ id: `${n}${i}`, at: 1 + ((i * 7) % 90), grid: "git-1-2", pts: 1234, from: 3000, duel: "UnPseudoTresLong#4821" }));
  const [a, b, c] = [many("a", 150), many("b", 150), many("c", 150)];
  assert.deepEqual(mergeHistory(mergeHistory(a, b), c), mergeHistory(a, mergeHistory(c, b)));
  assert.equal(mergeHistory(a, b).length, HISTORY_KEPT);
  assert.ok(saveBytes(mergeHistory(a, b)) < SAVE_MAX_BYTES / 20);
});

test("relecture : les lignes abîmées sont ignorées", () => {
  assert.deepEqual(parseHistory("x"), []);
  assert.deepEqual(parseHistory([null, 3, { id: "a" }, { id: "b", grid: "git-1", pts: -4 }, { id: "c", at: "x", grid: "git-1", pts: 5, duel: 3 }]), [{ id: "c", at: 0, grid: "git-1", pts: 5 }]);
});

test("depuis la dernière visite : les gains d'ici, pas ceux arrivés d'un autre appareil", () => {
  const seen = { "git-1": 900 };
  const before = { "git-1": rec(1000), "poo-1": rec(400) };
  assert.deepEqual(newPoints(before, seen), { "git-1": 100, "poo-1": 400 });
  const after = { ...before, "sql-1": rec(700) };
  assert.deepEqual(newPoints(after, seenAfterSync(before, after, seen)), { "git-1": 100, "poo-1": 400 });
  assert.deepEqual(newPoints({ "git-1": rec(1500) }, seenAfterSync(before, { "git-1": rec(1500) }, seen)), {});
});

// #526 Deux langues, mêmes emplacements : chaque grille compte une fois, à l'échelle française
const MAX = { "git-1": 10_000, "en-git-1": 8000, "git-2": 12_000 };
const maxOf = (id) => MAX[id];

test("points : une progression française n'est pas modifiée par les langues", () => {
  const grids = { "git-1": rec(3000), "poo-1-2": rec(2000), "retiree-9": rec(10) };
  assert.deepEqual(slotRecords(grids, () => assert.fail("aucun maximum à lire")), grids);
  assert.equal(totalPoints(slotRecords(grids, maxOf)), totalPoints(grids));
});

test("points : le meilleur des deux langues, en part du maximum de sa grille", () => {
  assert.equal(toBaseScale("en-git-1", 4000, maxOf), 5000);
  const both = (fr, en) => slotRecords({ "git-1": { best: fr, stars: 1, plays: 2 }, "en-git-1": { best: en, stars: 3, plays: 1 } }, maxOf);
  assert.deepEqual(both(3000, 4000), { "git-1": { best: 5000, stars: 3, plays: 3 } });
  assert.deepEqual(both(6000, 4000), { "git-1": { best: 6000, stars: 3, plays: 3 } });
  assert.deepEqual(slotRecords({ "en-git-1": rec(8000) }, maxOf), { "git-1": rec(10_000) }, "jouée seulement en anglais");
  assert.equal(toBaseScale("en-sql-1", 700, maxOf), 700, "grille inconnue de ce jeu : le score tel quel");
});

test("sauvegarde : même format qu'avant, un jeu d'avant les langues garde les grilles anglaises", () => {
  const doc = { ...emptySave(), grids: { "git-1": rec(3000), "en-git-1": rec(4000) }, unlocked: { git: ["BRANCHE"] } };
  assert.equal(doc.schema, 3);
  const back = parseSaveDoc(JSON.parse(JSON.stringify(doc)));
  assert.equal(back.status, "ok");
  assert.deepEqual(back.save.grids, doc.grids);
  assert.equal(canonical(mergeSaves(back.save, doc)), canonical(doc));
});
