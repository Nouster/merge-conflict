import { test } from "node:test";
import assert from "node:assert/strict";
import { DUEL_PAGE, diffSquares, lastFive, opponentHint, opponentLabel, parseOpponents, relativeDay, shortHash, sortOpponents, sumOpponents, visibleDuels } from "../../src/rankcore.ts";

// #364 #370 Classement face-à-face : adversaires, diffstat, indice, pagination, hash court
const raw = (pseudo, wins, losses, last, duels = []) => ({ pseudo, tag: "0042", wins, losses, gap: 10, last, duels });
test("adversaires : lecture défensive, 5 derniers résultats, entrées abîmées ignorées", () => {
  const list = parseOpponents([raw("kira", 3, 2, ["w", "l", "w", "w", "l", "w"], [{ grid_id: "git-1", res: "w", mine: 5, theirs: 4, at: "2026-12-20T10:00:00Z" }, { grid_id: 1 }]), { pseudo: 3 }, null, raw("lin", 1, 2, ["x", "l"])]);
  assert.equal(list.length, 2);
  assert.deepEqual(list[0].last, ["l", "w", "w", "l", "w"]);
  assert.equal(list[0].duels.length, 1);
  assert.deepEqual(list[1].last, ["l"]);
  assert.deepEqual(parseOpponents("nope"), []);
});

test("adversaires : les plus serrés d'abord, puis les plus récents ; indice et phrase du lecteur d'écran", () => {
  const d = (at) => [{ grid_id: "git-1", res: "w", mine: 1, theirs: 0, at }];
  const a = parseOpponents([raw("far", 5, 0, ["w"], d("2026-12-21T00:00:00Z")), raw("old", 2, 2, ["w"], d("2026-12-01T00:00:00Z")), raw("new", 2, 2, ["w"], d("2026-12-19T00:00:00Z")), raw("kira", 3, 2, ["w"], d("2026-12-10T00:00:00Z"))]);
  assert.deepEqual(sortOpponents(a).map((o) => o.pseudo), ["new", "old", "kira", "far"]);
  assert.equal(opponentHint(a[0]), "");
  assert.equal(opponentHint(parseOpponents([raw("x", 1, 2, [])])[0]), "revanche ?");
  assert.equal(opponentHint(a[1]), "à égalité");
  assert.equal(opponentLabel(a[3]), "kira#0042, 3 victoires, 2 défaites");
  assert.equal(opponentLabel(parseOpponents([raw("z", 1, 1, [])])[0]), "z#0042, 1 victoire, 1 défaite");
});

test("date relative", () => {
  const now = Date.parse("2026-12-21T12:00:00Z");
  assert.equal(relativeDay("2026-12-21T08:00:00Z", now), "aujourd'hui");
  assert.equal(relativeDay("2026-12-20T08:00:00Z", now), "hier");
  assert.equal(relativeDay("2026-12-18T08:00:00Z", now), "il y a 3 j");
  assert.equal(relativeDay("", now), "");
});

test("diffstat : 5 carrés vert / rouge au prorata, au moins un de chaque côté quand les deux existent", () => {
  assert.deepEqual(diffSquares(3, 2), { w: 3, l: 2 });
  assert.deepEqual(diffSquares(1, 0), { w: 5, l: 0 });
  assert.deepEqual(diffSquares(0, 4), { w: 0, l: 5 });
  assert.deepEqual(diffSquares(1, 30), { w: 1, l: 4 });
  assert.deepEqual(diffSquares(30, 1), { w: 4, l: 1 });
  assert.deepEqual(diffSquares(0, 0), { w: 0, l: 0 });
});

test("résumé : somme des victoires et défaites", () => {
  assert.deepEqual(sumOpponents(parseOpponents([raw("a", 3, 2, []), raw("b", 1, 2, [])])), { wins: 4, losses: 4 });
});

test("graphe : 5 derniers duels seulement, même avec 50 duels", () => {
  const o = parseOpponents([raw("a", 30, 20, Array.from({ length: 50 }, (_, i) => (i % 2 ? "w" : "l")))])[0];
  assert.equal(lastFive(o).length, 5);
});

test("détail : 10 duels, puis 10 de plus, jamais plus que le total", () => {
  assert.equal(DUEL_PAGE, 10);
  assert.equal(visibleDuels(25, 1), 10);
  assert.equal(visibleDuels(25, 2), 20);
  assert.equal(visibleDuels(25, 3), 25);
  assert.equal(visibleDuels(4, 1), 4);
});

test("hash court : 7 premiers caractères de l'identifiant, repli stable sans identifiant", () => {
  const [o] = parseOpponents([raw("a", 1, 0, ["w"], [{ id: "5d2a6f1e-aaaa-bbbb-cccc-000000000000", grid_id: "git-1", res: "w", mine: 2, theirs: 1, at: "2026-12-20T10:00:00Z" }, { grid_id: "git-1", res: "w", mine: 2, theirs: 1, at: "2026-12-20T10:00:00Z" }])]);
  assert.equal(shortHash(o.duels[0]), "5d2a6f1");
  assert.match(shortHash(o.duels[1]), /^[0-9a-f]{7}$/);
  assert.equal(shortHash(o.duels[1]), shortHash({ ...o.duels[1] }));
});
