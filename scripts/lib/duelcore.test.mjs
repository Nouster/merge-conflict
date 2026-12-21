import { test } from "node:test";
import assert from "node:assert/strict";
import { diffLines, duelValue, fmtSigned, headToHead, myGap, parseSummary, shareText, verdict, duelHash, duelLink, duelMessage, ghostFound, ghostMark, ghostMysteryReached, laneFill, mysteryLine, parseDuel, parseDuelHash, parseDuelResult, shortName } from "../../src/duelcore.ts";
import { buildRun, parseQueue } from "../../src/runcore.ts";

// #349 Duels par lien : lien, run figé (fantôme), messages, course

const open = {
  status: "open", code: "K7Q2M", grid_id: "git-3", version: 1, owner: "rebase_queen#2222",
  score: 2310, duration_ms: 220000, mystery_ms: 65000, word_times_ms: [50000, 20000, 30000, 70000, 80000, 90000, 100000, 110000],
};

test("lien : seulement le code, casse libre", () => {
  assert.equal(duelHash("K7Q2M"), "#/pr/K7Q2M");
  assert.equal(parseDuelHash("#/pr/K7Q2M"), "K7Q2M");
  assert.equal(parseDuelHash("#/pr/k7q2m"), "K7Q2M");
  assert.equal(parseDuelHash("#/pr/K7Q2"), null);
  assert.equal(parseDuelHash("#/pr/K7Q2MX"), null);
  assert.equal(parseDuelHash("#/git/1"), null);
  assert.equal(duelLink("https://x.github.io/merge-conflict/?a=1#/profil", "K7Q2M"), "https://x.github.io/merge-conflict/?a=1#/pr/K7Q2M");
});

test("get_duel : run figé lu, temps triés ; réponse abîmée = inconnu", () => {
  const r = parseDuel(open);
  assert.equal(r.status, "open");
  assert.deepEqual(r.ghost.wordTimesMs.slice(0, 3), [20000, 30000, 50000]);
  assert.equal(r.ghost.mysteryMs, 65000);
  assert.equal(parseDuel({ ...open, mystery_ms: null }).ghost.mysteryMs, null);
  assert.equal(parseDuel({ ...open, score: "x" }).status, "unknown");
  assert.equal(parseDuel({ ...open, word_times_ms: [1, -2] }).status, "unknown");
  assert.equal(parseDuel(null).status, "unknown");
  assert.equal(parseDuel({ status: "expired", owner: "a#1111" }).status, "expired");
  assert.equal(parseDuel({ status: "closed" }).status, "closed");
  assert.equal(parseDuel({ status: "own" }).status, "own");
  assert.equal(parseDuel({ status: "bla" }).status, "unknown");
});

test("messages clairs pour un lien qui n'ouvre rien", () => {
  assert.match(duelMessage("expired", "rebase_queen#2222"), /expiré.*rebase_queen/);
  assert.match(duelMessage("closed"), /déjà été joué/);
  assert.match(duelMessage("unknown"), /aucun duel/);
  assert.match(duelMessage("own"), /propre lien/);
  assert.match(duelMessage("offline"), /serveur/);
  assert.match(duelMessage("outdated"), /grille a changé/);
});

test("course : mots du fantôme à l'heure enregistrée, merge final signalé", () => {
  const { ghost } = parseDuel(open);
  assert.equal(ghostFound(ghost, 0), 0);
  assert.equal(ghostFound(ghost, 20000), 1);
  assert.equal(ghostFound(ghost, 64999), 3);
  assert.equal(ghostFound(ghost, 10 ** 9), 8);
  assert.equal(ghostMysteryReached(ghost, 64999), false);
  assert.equal(ghostMysteryReached(ghost, 65000), true);
  assert.equal(ghostMark(ghost, 8), 3 / 8);
  assert.equal(ghostMark({ ...ghost, mysteryMs: null }, 8), null);
  assert.equal(ghostMysteryReached({ ...ghost, mysteryMs: null }, 10 ** 9), false);
  assert.equal(mysteryLine(ghost, "1:05"), "rebase_queen a trouvé le merge final (1:05)");
  assert.equal(laneFill(4, 8), 0.5);
  assert.equal(laneFill(9, 8), 1);
  assert.equal(laneFill(1, 0), 0);
  assert.equal(shortName("rebase_queen#2222"), "rebase_queen");
});

test("close_duel : écart A − B et vainqueur", () => {
  const r = parseDuelResult({ status: "ok", diff: -170, winner: "guest", owner: "rebase_queen#2222", owner_score: 2310, guest_score: 2480 });
  assert.deepEqual(r, { diff: -170, winner: "guest", owner: "rebase_queen#2222", ownerScore: 2310, guestScore: 2480, ownerDurationMs: 0, guestDurationMs: 0, ownerMysteryMs: null, guestMysteryMs: null });
  assert.equal(parseDuelResult({ status: "ok", diff: 0, winner: null, owner: "a#1", owner_score: 1, guest_score: 1 }).winner, null);
  assert.equal(parseDuelResult({ status: "nope" }), null);
});

test("un run de duel garde son code dans la file ; un code abîmé est ignoré", () => {
  const base = { score: 100, stars: 3, durationMs: 60000, mysteryMs: 30000, wordTimesMs: [1000] };
  const run = buildRun("git-3", 1, base, "dev", "c1", "K7Q2M");
  assert.equal(run.duelCode, "K7Q2M");
  assert.equal(buildRun("git-3", 1, base, "dev", "c2").duelCode, undefined);
  assert.equal(parseQueue([run]).length, 1);
  assert.equal(parseQueue([{ ...run, duelCode: "zz" }]).length, 0);
});

// #350 Écran de fin : diff, verdict, bilans
const done = (o = {}) => parseDuelResult({ status: "ok", diff: -170, winner: "guest", owner: "rebase_queen#2222", owner_score: 2310, owner_duration_ms: 220_000, owner_mystery_ms: 65_000, guest_score: 2480, guest_duration_ms: 238_000, guest_mystery_ms: 51_000, ...o });

test("diff : + quand tu fais mieux, − quand moins bien (temps et merge final : plus bas = mieux)", () => {
  const l = diffLines(done());
  assert.deepEqual(l.map((x) => [x.label, x.a, x.b, x.sign]), [
    ["Score", "2\u202f310", "2\u202f480", "+"],
    ["Temps", "3:40", "3:58", "\u2212"], // plus long = moins bien
    ["Merge final", "1:05", "0:51", "+"],
  ]);
  const worse = diffLines(done({ guest_score: 2000, guest_mystery_ms: null }));
  assert.equal(worse[0].sign, "\u2212");
  assert.equal(worse[2].sign, "="); // pas de merge final : pas de signe
  assert.equal(worse[2].b, "\u2014");
  assert.equal(diffLines(done({ guest_score: 2310 }))[0].sign, "=");
});

test("écart vu de toi = ton score − celui de l'ami·e, signe moins typographique", () => {
  assert.equal(myGap(done()), 170);
  assert.equal(myGap(done({ guest_score: 1910 })), -400);
  assert.equal(fmtSigned(170), "+170");
  assert.equal(fmtSigned(-1300), "\u22121\u202f300");
  assert.equal(fmtSigned(0), "0");
});

test("verdict : victoire au score, défaite, victoire au temps à égalité, égalité parfaite", () => {
  assert.deepEqual(verdict(done()), { win: true, text: "Approved · victoire au score" });
  assert.deepEqual(verdict(done({ winner: "owner", diff: 400, guest_score: 1910 })), { win: false, text: "Changes requested · défaite" });
  assert.deepEqual(verdict(done({ guest_score: 2310, diff: 0 })), { win: true, text: "Approved · victoire au temps" });
  assert.equal(verdict(done({ winner: null })).win, null);
});

test("bilans : face-à-face, classement, partage", () => {
  const s = parseSummary({ wins: 9, losses: 4, gap: 1840, vs: { pseudo: "rebase_queen#2222", wins: 3, losses: 1, gap: 420 } });
  assert.equal(headToHead(s.vs), "3 V \u2013 1 D \u00b7 \u00e9cart +420");
  assert.equal(duelValue(s.wins, s.gap), "9 V \u00b7 +1\u202f840");
  assert.equal(duelValue(6, -210), "6 V \u00b7 \u2212210");
  assert.equal(parseSummary({ wins: 1, losses: 0, gap: 5, vs: null }).vs, null);
  assert.equal(parseSummary({ wins: "x" }), null);
  assert.match(shareText(done()), /J'ai battu rebase_queen en duel.*écart \+170/);
  assert.match(shareText(done({ winner: "owner", guest_score: 1910 })), /rebase_queen m'a battu·e/);
});
