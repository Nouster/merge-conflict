import { test } from "node:test";
import assert from "node:assert/strict";
import { CROSSFADE, DIP, MOODS, NOTIONS_BELLS, STING, TEMPO, TRACKS, discover, gainOf, glide, parseKnown, targetTempo, BURST, tempoOf, toneOf, trackFor } from "../../src/musiccore.ts";
import { ECHO, TRACK_FNS } from "../../src/tracks.ts";

// #221 Musique par branche : une piste par branche, tempo par palier de combo, découverte une seule fois

test("une piste par branche, plus l'accueil", () => {
  assert.deepEqual([...TRACKS], ["home", "git", "sql", "poo", "patterns", "tests", "devops", "web", "securite", "iac", "spring", "data"]);
  for (const t of ["git", "sql", "poo", "patterns", "tests", "devops", "web", "securite", "iac", "spring", "data"]) assert.equal(trackFor(t), t);
  for (const id of TRACKS) assert.equal(typeof TRACK_FNS[id], "function", id);
  // git init joue la piste de git ; une branche sans piste à elle aussi
  assert.equal(trackFor("init"), "git");
  assert.equal(trackFor("algo"), "git");
  assert.equal(trackFor("home"), "git");
});

test("tempo par palier de combo, comme dans le ticket", () => {
  assert.deepEqual(TEMPO.git, [72, 84, 98, 112, 128]);
  assert.deepEqual(TEMPO.sql, [84, 92, 102, 112, 124]);
  assert.deepEqual(TEMPO.poo, [70, 78, 88, 98, 110]);
  assert.deepEqual(TEMPO.patterns, [76, 84, 94, 104, 116]);
  assert.deepEqual(TEMPO.tests, [88, 98, 110, 120, 132]);
  assert.deepEqual(TEMPO.devops, [84, 92, 100, 110, 122]);
  // #186 #193 #194 les trois nouvelles branches (maquette « Nouvelles branches · musique et couleur », option A)
  assert.deepEqual(TEMPO.web, [86, 96, 106, 116, 124]);
  assert.deepEqual(TEMPO.securite, [84, 94, 104, 114, 124]);
  assert.deepEqual(TEMPO.iac, [80, 90, 100, 110, 122]);
  assert.deepEqual(TEMPO.spring, [96, 104, 112, 120, 130]);
  assert.deepEqual(TEMPO.data, TEMPO.git); // en attendant la musique de ML/Data
  for (const id of TRACKS) if (id !== "home") for (let l = 1; l < 5; l++) assert.ok(tempoOf(id, l) > tempoOf(id, l - 1), `${id} ${l}`);
  assert.equal(tempoOf("tests", 9), 132);
  assert.equal(tempoOf("tests", -1), 88);
});

test("l'accueil n'a pas de paliers : 62 bpm, filtre fixe, la piste la plus calme", () => {
  for (let l = 0; l < 5; l++) {
    assert.equal(tempoOf("home", l), 62);
    assert.equal(toneOf("home", l), 1600);
  }
  for (const id of TRACKS) if (id !== "home") assert.ok(gainOf("home") < gainOf(id));
});

test("le filtre s'ouvre avec le palier ; le tempo glisse vers sa cible", () => {
  assert.equal(toneOf("git", 0), 2200);
  assert.equal(toneOf("git", 4), 8200);
  assert.equal(glide(72, 84), 76);
  assert.equal(glide(82, 84), 84);
  assert.equal(glide(84, 72), 82.5);
  assert.equal(glide(83.4, 84), 84);
  assert.equal(CROSSFADE, 1.2);
  assert.deepEqual(Object.keys(ECHO).sort(), ["home", "iac", "patterns", "spring"]);
});

test("montée brève : le tempo du palier pendant 3,5 s, puis le tempo normal", () => {
  assert.equal(BURST, 3.5);
  assert.equal(targetTempo("git", 2, 10, 13.5), 98);
  assert.equal(targetTempo("git", 2, 13.5, 13.5), 72);
  assert.equal(targetTempo("git", 4, 100, 0), 72);
});

test("première ouverture d'une branche : la piste est découverte une seule fois", () => {
  let r = discover([], "sql");
  assert.deepEqual(r, { known: ["sql"], found: "sql" });
  r = discover(r.known, "sql");
  assert.equal(r.found, null);
  assert.deepEqual(r.known, ["sql"]);
  assert.equal(discover(r.known, "init").found, null);
  assert.equal(discover(r.known, "home").found, null);
  assert.deepEqual(discover(r.known, "devops").known, ["sql", "devops"]);
  assert.deepEqual(parseKnown(["git", "git", "nope", 3]), ["git"]);
  assert.deepEqual(parseKnown(null), []);
});

test("chaque piste joue sans erreur, à chaque palier", () => {
  const calls = [];
  const y = { mf: (m) => 440 * 2 ** ((m - 69) / 12), note: (...a) => calls.push(a), hit: (...a) => calls.push(a), kick: (...a) => calls.push(a) };
  for (const id of TRACKS) for (let L = 0; L < 5; L++) for (let s = 0; s < 64; s++) TRACK_FNS[id](y, {}, s, s * 0.1, 0.1, L);
  assert.ok(calls.length > 1000);
  assert.ok(calls.every((a) => a.slice(1).every((x) => typeof x !== "number" || Number.isFinite(x))));
});

test("#247 sting d'ouverture : do5, mi5, la5 à 0, 0,15 et 0,3 s, puis la piste de l'accueil à 0,45 s", () => {
  assert.deepEqual(STING.bells.map(([m]) => m), [72, 76, 81]);
  assert.deepEqual(STING.bells.map(([, t]) => t), [0, 0.15, 0.3]);
  assert.equal(STING.trackAt, 0.45);
  // même tonalité et même tempo que l'accueil, qui garde son écho
  assert.equal(tempoOf("home", 0), 62);
  assert.equal(ECHO.home, 0.48);
});

// #482 Son de la page Notions : valeurs validées sur la maquette
test("page Notions : réglages de la musique selon le moment", () => {
  const values = Object.fromEntries(Object.entries(MOODS).map(([k, m]) => [k, [m.cut, m.vol, m.low, m.air]]));
  assert.deepEqual(values, {
    home: [1600, 1, 0, 0], page: [900, 0.5, -9, 0.55], read: [650, 0.36, -12, 0.55], quiz: [1200, 0.6, -6, 0.4],
    hold: [600, 0.35, -12, 0.55], open: [2600, 0.9, 0, 0.4], duck: [900, 0.3, -9, 0.4],
  });
  assert.equal(MOODS.home.cut, toneOf("home", 0), "à l'accueil, rien ne change");
  assert.deepEqual(DIP, { cut: 600, sec: 0.7 });
});

test("page Notions : notes des clochettes", () => {
  assert.deepEqual([0, 1, 2].map((l) => NOTIONS_BELLS.tab(l)[0][0]), [72, 76, 79]);
  assert.deepEqual(NOTIONS_BELLS.branch(), [[76, 0, 0.034], [79, 0.08, 0.034]]);
  assert.deepEqual(NOTIONS_BELLS.launch(), [[72, 0, 0.045], [76, 0.15, 0.045], [81, 0.3, 0.05]]);
  assert.deepEqual(NOTIONS_BELLS.gem().map(([m, , g]) => [m, g]), [[79, 0.08], [84, 0.08], [88, 0.08], [91, 0.08]]);
});
