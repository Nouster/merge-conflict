import { test } from "node:test";
import assert from "node:assert/strict";
import { chaseOf, gapSeconds, opponentHint, opponentLabel, parseOpponents, relativeDay, shortList, sortOpponents, topPercent } from "../../src/rankcore.ts";

// #364 Refonte du classement : écart, rang 1, Top %, adversaires de duel
const line = (rank, value, isMe = false, pseudo = `p${rank}`) => ({ rank, pseudo, tag: "0001", value, isMe, total: 248 });

test("Top % : arrondi vers le haut, jamais 0 ni plus de 100", () => {
  assert.equal(topPercent(12, 248), 5);
  assert.equal(topPercent(1, 248), 1);
  assert.equal(topPercent(1, 100_000), 1);
  assert.equal(topPercent(248, 248), 100);
  assert.equal(topPercent(1, 0), 100);
});

test("écart au joueur à doubler : points au score, millisecondes au temps", () => {
  const rows = [line(1, 5200), line(10, 5100), line(11, 5000, false, "kira"), line(12, 4820, true), line(13, 4790)];
  const c = chaseOf(rows, "score");
  assert.equal(c.rival.pseudo, "kira");
  assert.equal(c.gap, 180);
  assert.ok(Math.abs(c.ratio - 4820 / 5000) < 1e-9);
  const t = chaseOf([line(1, 60_000), line(4, 90_000, false, "lin"), line(5, 97_400, true)], "time");
  assert.equal(t.gap, 7400);
  assert.equal(gapSeconds(t.gap), 8);
  assert.ok(t.ratio < 1 && t.ratio > 0.9);
  assert.equal(gapSeconds(0), 1);
});

test("premier du classement, ou absent : rien à doubler", () => {
  assert.equal(chaseOf([line(1, 5000, true), line(2, 4000)], "score"), null);
  assert.equal(chaseOf([line(1, 5000), line(2, 4000)], "score"), null);
  assert.equal(chaseOf([line(3, 5000, true)], "score"), null, "aucun voisin devant dans la liste");
});

test("à égalité de rang, le rival est le plus proche avec un meilleur rang", () => {
  const rows = [line(3, 900, false, "a"), line(4, 800, false, "b"), line(4, 800, false, "c"), line(4, 800, true, "me")];
  assert.equal(chaseOf(rows, "score").rival.pseudo, "a");
  assert.equal(chaseOf(rows, "score").gap, 100);
});

test("liste courte : une coupure là où les rangs ne se suivent pas", () => {
  const rows = [line(1, 9), line(10, 8), line(11, 7), line(12, 6, true), line(13, 5)];
  assert.deepEqual(shortList(rows).map((r) => (r ? r.rank : "⋮")), [1, "⋮", 10, 11, 12, 13]);
  assert.deepEqual(shortList([line(1, 9, true), line(2, 8)]).map((r) => r.rank), [1, 2]);
});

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
  assert.equal(opponentHint(a[1]), "à doubler");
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
