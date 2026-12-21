import { test } from "node:test";
import assert from "node:assert/strict";
import { initFolds, parseFolds } from "../../src/foldcore.ts";

// #374 Branches pliables
test("première visite : seule la branche de HEAD est dépliée", () => {
  assert.deepEqual(initFolds({}, ["poo", "git", "sql"], "git"), { poo: true, git: false, sql: true });
});

test("l'état enregistré est gardé, une nouvelle branche arrive pliée", () => {
  assert.deepEqual(initFolds({ poo: false, git: true }, ["poo", "git", "web"], "git"), { poo: false, git: true, web: true });
});

test("un stockage abîmé est ignoré", () => {
  assert.deepEqual(parseFolds(["poo"]), {});
  assert.deepEqual(parseFolds(null), {});
  assert.deepEqual(parseFolds({ poo: true, git: "x" }), { poo: true });
});
