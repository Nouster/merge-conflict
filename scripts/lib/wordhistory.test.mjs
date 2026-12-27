import { test } from "node:test";
import assert from "node:assert/strict";
import { bestHow, migrate, record, wordKey } from "../../src/wordhistorycore.ts";

// #176 Historique par mot : solo > token > revealed, rencontres et erreurs cumulées, reprise des mots débloqués
const T = Date.UTC(2026, 11, 7, 20, 0);

test("#176 une rencontre crée l'entrée theme:MOT", () => {
  const h = record({}, "poo", "SINGLETON", "solo", 0, T);
  assert.deepEqual(h[wordKey("poo", "SINGLETON")], { last: new Date(T).toISOString(), first: new Date(T).toISOString(), how: "solo", seen: 1, errors: 0 });
  assert.ok("poo:SINGLETON" in h);
});

test("#176 le meilleur résultat est gardé, seen et errors s'ajoutent", () => {
  let h = record({}, "git", "COMMIT", "revealed", 2, T);
  assert.equal(h["git:COMMIT"].how, "revealed");
  h = record(h, "git", "COMMIT", "token", 1, T + 1000);
  assert.equal(h["git:COMMIT"].how, "token");
  h = record(h, "git", "COMMIT", "solo", 0, T + 2000);
  assert.equal(h["git:COMMIT"].how, "solo");
  h = record(h, "git", "COMMIT", "revealed", 0, T + 3000);
  assert.deepEqual(h["git:COMMIT"], { last: new Date(T + 3000).toISOString(), first: new Date(T).toISOString(), how: "solo", seen: 4, errors: 3 });
});

test("#176 bestHow : solo > token > revealed, un résultat inconnu cède la place", () => {
  assert.equal(bestHow("token", "solo"), "solo");
  assert.equal(bestHow("solo", "revealed"), "solo");
  assert.equal(bestHow("revealed", "token"), "token");
  assert.equal(bestHow(null, "revealed"), "revealed");
  assert.equal(bestHow(null, null), null);
});

test("#176 record ne modifie pas l'historique reçu", () => {
  const h = {};
  record(h, "sql", "JOIN", "solo", 0, T);
  assert.deepEqual(h, {});
});

test("#176 reprise : les mots débloqués entrent au résultat inconnu, sans écraser l'existant", () => {
  const before = record({}, "poo", "CLASSE", "token", 1, T);
  const h = migrate(before, { poo: ["CLASSE", "OBJET"], sql: ["JOIN"] });
  assert.deepEqual(h["poo:OBJET"], { last: null, how: null, seen: 0, errors: 0 });
  assert.deepEqual(h["sql:JOIN"], { last: null, how: null, seen: 0, errors: 0 });
  assert.equal(h["poo:CLASSE"].how, "token");
  // Après reprise, une rencontre donne le résultat connu
  assert.equal(record(h, "sql", "JOIN", "revealed", 0, T)["sql:JOIN"].how, "revealed");
});
