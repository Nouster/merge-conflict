import { test } from "node:test";
import assert from "node:assert/strict";
import { firstNews, markLabel, openResult, parseDuelNews, raceTimeline, senders, unseenResults } from "../../src/duelresultcore.ts";
import { verdictOf } from "../../src/duelcore.ts";
import { parseOpponents } from "../../src/rankcore.ts";

// #384 Résultat de défi, vu par celui ou celle qui l'a envoyé
const duel = (id, res, day, o = {}) => ({
  id, grid_id: "poo-1", res, mine: 2480, theirs: 2310, at: `2026-12-${String(day).padStart(2, "0")}T10:00:00Z`, created: true,
  mine_ms: 90_000, theirs_ms: 102_000, mine_mystery_ms: 20_000, theirs_mystery_ms: null, mine_words_ms: [9000, 3000], theirs_words_ms: [5000, 102_000], mine_client_id: "run-1", ...o,
});
const opp = (pseudo, wins, losses, duels) => ({ pseudo, tag: "4242", wins, losses, gap: 0, last: [], duels });
const read = (...o) => parseOpponents(o);

test("lecture : détail du duel, temps triés ; un ancien serveur n'en donne pas", () => {
  const [{ duels }] = read(opp("kira", 1, 0, [duel("a", "w", 20), duel("b", "w", 19, { created: undefined }), duel("c", "w", 18, { mine_words_ms: null })]));
  assert.deepEqual(duels[0].detail, { created: true, mineMs: 90_000, theirsMs: 102_000, mineMysteryMs: 20_000, theirsMysteryMs: null, mineWordsMs: [3000, 9000], theirsWordsMs: [5000, 102_000], clientId: "run-1" });
  assert.equal(duels[1].detail, undefined);
  assert.deepEqual(duels[2].detail.mineWordsMs, []);
});

test("à ouvrir : mes défis finis et pas vus, du plus ancien au plus récent", () => {
  const list = read(opp("kira", 2, 1, [duel("a", "w", 20), duel("b", "l", 18), duel("c", "w", 10)]), opp("lin", 0, 2, [duel("d", "l", 19), duel("e", "l", 21, { created: false })]));
  assert.deepEqual(unseenResults(list, ["c"]).map((r) => r.id), ["b", "d", "a"]);
  assert.deepEqual(unseenResults(list, ["a", "b", "c", "d"]), []);
  // serveur sans la migration : rien à montrer
  assert.deepEqual(unseenResults(read(opp("kira", 1, 0, [duel("a", "w", 20, { created: undefined })])), []), []);
});

test("bilan au moment du duel : un résultat plus récent encore scellé ne se devine pas", () => {
  const list = read(opp("kira", 3, 1, [duel("f", "l", 22), duel("e", "w", 21), duel("d", "w", 20), duel("c", "w", 19)]));
  const [d, , f] = unseenResults(list, ["c"]);
  assert.deepEqual([d.wins, d.losses, d.last], [2, 0, ["w", "w"]]);
  assert.deepEqual([f.wins, f.losses, f.last], [3, 1, ["w", "w", "w", "l"]]);
});

test("premier passage : seuls les duels finis avant la mise en ligne sont vus", () => {
  const list = read(opp("kira", 2, 1, [duel("c", "w", 23), duel("b", "l", 22, { at: "2026-12-22T08:44:12Z" }), duel("a", "w", 21)]));
  assert.deepEqual(firstNews(list), { seen: ["a"], marks: {} });
  assert.deepEqual(unseenResults(list, firstNews(list).seen).map((r) => r.id), ["b", "c"]);
});

test("ouvrir garde la marque du duel le plus récent de la grille", () => {
  const list = read(opp("kira", 1, 1, [duel("b", "l", 20), duel("a", "w", 18)]));
  const [a, b] = unseenResults(list, []);
  let news = openResult({ seen: [], marks: {} }, b);
  assert.equal(news.marks["poo-1"].res, "l");
  news = openResult(news, a);
  assert.deepEqual(news.seen, ["b", "a"]);
  assert.equal(news.marks["poo-1"].res, "l");
  assert.equal(markLabel(news.marks["poo-1"]), "Défi contre kira : défaite");
  assert.deepEqual(parseDuelNews(JSON.parse(JSON.stringify(news))), news);
  assert.equal(parseDuelNews(null), null);
  assert.deepEqual(parseDuelNews({ seen: ["a", 3], marks: { x: { res: "z" } } }), { seen: ["a"], marks: {} });
});

test("verdict : victoire au score ou au temps, défaite, défaite au temps, égalité", () => {
  assert.equal(verdictOf(true, false).text, "Approved · victoire au score");
  assert.equal(verdictOf(true, true).text, "Approved · victoire au temps");
  assert.equal(verdictOf(false, false).text, "Changes requested · défaite");
  assert.equal(verdictOf(false, true).text, "Changes requested · défaite au temps");
  assert.equal(verdictOf(null, true).text, "Égalité parfaite");
});

test("titre de la carte : un nom complet, puis les prénoms courts", () => {
  const from = (...names) => senders(unseenResults(read(...names.map((n, i) => opp(n, 1, 0, [duel(n, "w", 10 + i)]))), []));
  assert.equal(from("kira"), "kira#4242");
  assert.equal(from("kira", "lin"), "kira et lin");
  assert.equal(from("kira", "lin", "bob"), "kira, lin et bob");
  assert.equal(from("kira", "lin", "bob", "zoe"), "kira, lin et 2 autres");
});

test("course : même échelle pour les deux, le plus long finit à la fin ; rien sans les temps par mot", () => {
  const [{ duels }] = read(opp("kira", 1, 0, [duel("a", "w", 20), duel("b", "w", 19, { theirs_words_ms: null })]));
  const race = raceTimeline(duels[0].detail, 1020);
  assert.deepEqual(race.theirs, { dots: [50, 1020], gem: null });
  assert.deepEqual(race.mine, { dots: [30, 90], gem: 200 });
  assert.equal(raceTimeline(duels[1].detail, 1000), null);
});
