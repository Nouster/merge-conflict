// #173 Mode Hotfix : planning, compteurs, SLA, chrono par niveau, jetons et générateur de grille.
// Node 22 retire les types TypeScript : on teste directement le module sans dépendance de src/.
import { test } from "node:test";
import assert from "node:assert/strict";
import {
  HOTFIX_BONUS, HOTFIX_PENALTY, HOTFIX_WORDS, WINDOW,
  advance, buildCrossword, checkCrossword, clockFor, dayOf, drawIncident, dueSlots, emptyState, endOfDay,
  fmtClock, fmtMmss, hotfixTokens, hotfixUnlocked, incidentMinutes, incidentTimes, isPlayable, patchTag, rng, slaFor, visibleIncidents,
} from "../../src/hotfixcore.ts";

const at = (day, h, m = 0) => {
  const [y, mo, d] = day.split("-").map(Number);
  return new Date(y, mo - 1, d, h, m).getTime();
};

const WORDS = [
  ["STASH", "git"], ["SCHEMA", "sql"], ["PRIVE", "poo"], ["PROXY", "patterns"], ["COMMIT", "git"], ["INDEX", "sql"],
  ["MOCK", "tests"], ["DOCKER", "devops"], ["CLASSE", "poo"], ["BRANCHE", "git"], ["JOINTURE", "sql"], ["OBJET", "poo"],
].map(([answer, theme]) => ({ answer, theme, clue: `Définition de ${answer}`, fact: `Anecdote ${answer}` }));

const fakeIncident = () => ({ level: 2, theme: "poo", width: 1, height: 1, words: [] });

test("deux incidents par jour, dans la fenêtre 8 h – 21 h, à au moins 2 h d'écart", () => {
  for (let i = 0; i < 400; i++) {
    const day = dayOf(at("2026-01-01", 12) + i * 864e5);
    const [a, b] = incidentMinutes(day, `device-${i % 7}`);
    assert.ok(a >= WINDOW.from && b <= WINDOW.to, `${day} ${a} ${b}`);
    assert.ok(b - a >= WINDOW.gap);
  }
});

test("les heures changent selon le jour et l'appareil (pas de créneau fixe), mais restent stables", () => {
  const days = new Set(Array.from({ length: 30 }, (_, i) => incidentMinutes(dayOf(at("2026-03-01", 12) + i * 864e5), "abc").join("-")));
  assert.ok(days.size > 20);
  assert.notDeepEqual(incidentMinutes("2026-03-01", "abc"), incidentMinutes("2026-03-01", "xyz"));
  assert.deepEqual(incidentMinutes("2026-03-01", "abc"), incidentMinutes("2026-03-01", "abc"));
  const [t0, t1] = incidentTimes("2026-03-01", "abc");
  assert.equal(dayOf(t0), "2026-03-01");
  assert.ok(t1 > t0);
});

test("planning : rien avant Junior, puis un incident par créneau tombé", () => {
  const s = emptyState("dev1");
  const [t0, t1] = incidentTimes("2026-12-07", "dev1");
  assert.deepEqual(advance(s, t1 + 1000, false, fakeIncident), []);
  assert.equal(s.count, 0);
  assert.deepEqual(dueSlots(t0 - 1, "dev1"), []);
  const first = advance(s, t0 + 1000, true, fakeIncident);
  assert.equal(first.length, 1);
  assert.equal(first[0].n, 1);
  assert.equal(advance(s, t0 + 2000, true, fakeIncident).length, 0, "un créneau ne donne qu'un incident");
  const second = advance(s, t1, true, fakeIncident);
  assert.equal(second.length, 1);
  assert.equal(second[0].n, 2);
  assert.equal(advance(s, at("2026-12-07", 23, 59), true, fakeIncident).length, 0, "pas de troisième incident");
});

test("expiration à minuit : un incident non joué devient « manqué », sans changer le compteur de patchs", () => {
  const s = emptyState("dev2");
  const [t0] = incidentTimes("2026-12-07", "dev2");
  advance(s, t0, true, fakeIncident);
  const inc = s.incidents[0];
  assert.ok(isPlayable(inc, endOfDay("2026-12-07") - 1));
  advance(s, endOfDay("2026-12-07") - 1, true, fakeIncident);
  const count = s.count;
  assert.ok(!isPlayable(inc, endOfDay("2026-12-07")));
  assert.equal(inc.status, "pending");
  advance(s, endOfDay("2026-12-07") + 60_000, true, fakeIncident);
  assert.equal(inc.status, "missed");
  assert.equal(s.patch, 0);
  assert.equal(s.count, count, "l'incident manqué garde son numéro, aucun nouveau numéro");
});

test("un incident lancé dont le chrono est fini est perdu", () => {
  const s = emptyState("dev3");
  const [t0] = incidentTimes("2026-12-07", "dev3");
  advance(s, t0, true, fakeIncident);
  const inc = s.incidents[0];
  inc.startedAt = t0 + 10;
  inc.deadline = t0 + 120_000;
  advance(s, t0 + 60_000, true, fakeIncident);
  assert.equal(inc.status, "pending");
  advance(s, t0 + 120_000, true, fakeIncident);
  assert.equal(inc.status, "lost");
});

test("pas de niveau jouable : le créneau est retenté plus tard, le compteur ne bouge pas", () => {
  const s = emptyState("dev4");
  const [t0] = incidentTimes("2026-12-07", "dev4");
  assert.equal(advance(s, t0, true, () => null).length, 0);
  assert.equal(s.count, 0);
  assert.equal(advance(s, t0 + 1000, true, fakeIncident).length, 1);
});

test("le graph montre les deux derniers incidents", () => {
  const s = emptyState("dev5");
  for (let d = 1; d <= 3; d++) advance(s, at(`2026-12-0${d}`, 23), true, fakeIncident);
  assert.equal(s.count, 6);
  assert.deepEqual(visibleIncidents(s).map((i) => i.n), [5, 6]);
  assert.deepEqual(s.incidents.filter((i) => i.status === "missed").map((i) => i.n), [1, 2, 3, 4]);
});

test("SLA : P1 jusqu'à 60 s, P2 jusqu'à 90 s, P3 au-delà", () => {
  assert.equal(slaFor(12), "P1");
  assert.equal(slaFor(60), "P1");
  assert.equal(slaFor(61), "P2");
  assert.equal(slaFor(90), "P2");
  assert.equal(slaFor(91), "P3");
});

test("chrono par niveau et bonus/pénalité", () => {
  assert.equal(clockFor(1), 120);
  assert.equal(clockFor(2), 105);
  assert.equal(clockFor(3), 90);
  assert.equal(fmtClock(105), "1:45");
  assert.equal(fmtMmss(104), "01:44");
  assert.equal(HOTFIX_BONUS, 10);
  assert.equal(HOTFIX_PENALTY, 5);
  assert.equal(patchTag(9), "v1.0.9");
});

test("jetons et ouverture du mode selon le grade", () => {
  assert.deepEqual([-1, 0, 1, 2, 3, 4, 5, 6].map(hotfixTokens), [0, 0, 1, 2, 3, 3, 3, 3]);
  assert.equal(hotfixUnlocked(0), false);
  assert.equal(hotfixUnlocked(1), true);
});

test("générateur : 6 mots, croisements valides, aucun contact", () => {
  for (let s = 1; s <= 60; s++) {
    const rand = rng(s);
    const pick = [...WORDS].sort(() => rand() - 0.5).slice(0, HOTFIX_WORDS);
    const g = buildCrossword(pick, rand);
    if (!g) continue;
    assert.equal(g.words.length, HOTFIX_WORDS);
    assert.deepEqual(checkCrossword(g), [], `graine ${s}`);
  }
});

test("tirage : niveau joué avec au moins 6 mots vus, le même tirage pour la même graine", () => {
  const pools = [
    { level: 1, played: ["poo"], seen: WORDS.slice(0, 5) },
    { level: 2, played: [], seen: WORDS },
    { level: 3, played: ["git", "sql"], seen: WORDS },
  ];
  const a = drawIncident(pools, 42);
  assert.ok(a);
  assert.equal(a.level, 3);
  assert.ok(["git", "sql"].includes(a.theme));
  assert.equal(a.words.length, 6);
  assert.deepEqual(checkCrossword(a), []);
  assert.deepEqual(drawIncident(pools, 42), a);
  for (let s = 1; s <= 30; s++) {
    const g = drawIncident(pools, s);
    assert.ok(g.width <= 10 && g.height <= 10, `grille compacte : ${g.width}×${g.height}`);
  }
  assert.equal(drawIncident(pools.slice(0, 2), 1), null);
});

test("#177 hotfixClue : l'alternative si elle existe, sinon la définition d'origine", async () => {
  const { hotfixClue } = await import("../../src/hotfixcore.ts");
  assert.deepEqual(hotfixClue({ clue: "Origine", alt: ["Autre"] }), { clue: "Autre", orig: "Origine" });
  assert.deepEqual(hotfixClue({ clue: "Origine" }), { clue: "Origine" });
  assert.deepEqual(hotfixClue({ clue: "Origine", alt: ["  "] }), { clue: "Origine" });
});

test("#177 buildCrossword garde la définition d'origine à côté de l'alternative", async () => {
  const { buildCrossword, rng } = await import("../../src/hotfixcore.ts");
  const words = ["COMMIT", "MERGE", "BRANCHE", "REBASE"].map((answer) => ({ answer, clue: `def ${answer}`, fact: "f", theme: "git", alt: [`alt ${answer}`] }));
  const g = buildCrossword(words, rng(7));
  assert.ok(g);
  for (const w of g.words) {
    assert.equal(w.clue, `alt ${w.answer}`);
    assert.equal(w.orig, `def ${w.answer}`);
  }
});
