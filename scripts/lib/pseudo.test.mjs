import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { handle, isPseudoAllowed, normalisePseudo, pseudoFor, pseudoRefusal, toPseudo } from "../../src/pseudocore.ts";

// #346 Pseudo en ligne : normalisation, liste noire, mots réservés
const LIST = JSON.parse(readFileSync(new URL("../../src/pseudo-blocklist.json", import.meta.url), "utf8"));

test("normalisation : minuscules, accents, leetspeak", () => {
  assert.equal(normalisePseudo("4DM1N"), "admin");
  assert.equal(normalisePseudo("Zoé"), "zoe");
  assert.equal(normalisePseudo("0@7"), "oat");
});

test("nom du profil → pseudo : accents retirés, espaces en _, caractères permis seulement", () => {
  assert.equal(toPseudo("Zoé Martin"), "Zoe_Martin");
  assert.equal(toPseudo("tabs>spaces"), "tabs>spaces");
  assert.equal(toPseudo("🚀 rocket!"), "_rocket");
  assert.equal(toPseudo("ab"), null);
  assert.equal(toPseudo("a".repeat(30)), "a".repeat(20));
});

test("pseudos acceptés", () => {
  for (const p of ["segfault", "rebase_queen", "null_ptr", "tabs>spaces", "404_brain", "console", "Constance", "computer", "orbite", "technique"])
    assert.ok(isPseudoAllowed(p, LIST), p);
});

test("pseudos refusés : longueur, caractères, mots réservés, liste noire avec leetspeak", () => {
  for (const p of ["ab", "a".repeat(21), "zoé", "a b c", "admin", "4dm1n", "Admin42", "merge-conflict", "merge_conflict", "momo", "m0d0", "MODO", "c0n", "le.con", "sh1t_happens", "FUCK"])
    assert.ok(!isPseudoAllowed(p, LIST), p);
});

test("pseudo envoyé : ghost si le nom est refusé ou trop court", () => {
  assert.equal(pseudoFor("Zoé Martin", LIST), "Zoe_Martin");
  assert.equal(pseudoFor("admin", LIST), "ghost");
  assert.equal(pseudoFor("", LIST), "ghost");
  assert.equal(handle("ghost", "4821"), "ghost#4821");
});

test("la liste noire du client est celle de la migration SQL", () => {
  const sql = readFileSync(new URL("../../supabase/migrations/20261220000000_multiplayer_base.sql", import.meta.url), "utf8");
  const pairs = [...sql.matchAll(/\('([a-z]+)', (true|false)\)/g)].map((m) => [m[1], m[2] === "true"]);
  assert.deepEqual(pairs.filter(([, e]) => !e).map(([w]) => w).sort(), [...LIST.contains].sort());
  assert.deepEqual(pairs.filter(([, e]) => e).map(([w]) => w).sort(), [...LIST.exact].sort());
});

test("#356 raison du refus d'un nom de profil", () => {
  assert.equal(pseudoRefusal("Momo", LIST), "refused");
  assert.equal(pseudoRefusal("Mo", LIST), "short");
  assert.equal(pseudoRefusal("🚀", LIST), "short");
  assert.equal(pseudoRefusal("Zoé Martin", LIST), null);
});
