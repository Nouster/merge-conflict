import { test } from "node:test";
import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { confusionErrors } from "./confusions.mjs";

// #206 « Ne pas confondre » : les paires du contenu sont complètes et dans les deux sens

const root = new URL("../..", import.meta.url).pathname;
const pair = { theme: "tests", words: ["STUB", "MOCK"], def: { STUB: "a", MOCK: "b" }, code: { label: "en Java", STUB: ["x"], MOCK: ["y"] }, memo: "m" };
const w = (answer, withW, hint = "h") => ({ theme: "tests", level: 2, answer, confusion: withW ? { with: withW, hint } : undefined });

test("une paire complète, dans les deux sens : aucune erreur", () => {
  assert.deepEqual(confusionErrors([w("STUB", "MOCK"), w("MOCK", "STUB")], [pair]), []);
});

test("partenaire absent des grilles, sens inverse manquant, bulle vide", () => {
  assert.match(confusionErrors([w("STUB", "MOCK")], [pair]).join("\n"), /MOCK n'est dans aucune grille/);
  assert.match(confusionErrors([w("STUB", "MOCK"), w("MOCK")], [pair]).join("\n"), /n'a pas la confusion inverse/);
  assert.match(confusionErrors([w("STUB", "MOCK", " "), w("MOCK", "STUB")], [pair]).join("\n"), /bulle hint: est vide/);
});

test("#185 un partenaire qui n'est qu'un mot mystère est accepté", () => {
  assert.deepEqual(confusionErrors([w("STUB", "MOCK")], [pair], ["MOCK"]), []);
  assert.match(confusionErrors([w("STUB", "MOCK")], [pair]).join("\n"), /MOCK n'est dans aucune grille/);
});

test("homonyme : la paire reste dans sa branche", () => {
  const errs = confusionErrors([w("STUB", "MOCK"), w("MOCK", "STUB")], [{ ...pair, theme: "poo" }]);
  assert.match(errs.join("\n"), /rattachée à la branche « poo »/);
});

test("paire absente de confusions.json ou incomplète", () => {
  assert.match(confusionErrors([w("STUB", "MOCK"), w("MOCK", "STUB")], []).join("\n"), /absente de content\/confusions.json/);
  const bad = { ...pair, def: { STUB: "a" }, memo: "" };
  const e = confusionErrors([w("STUB", "MOCK"), w("MOCK", "STUB")], [bad]).join("\n");
  assert.match(e, /définition de MOCK manquante/);
  assert.match(e, /pour s'en souvenir/);
});

test("le contenu du jeu : 6 paires au moins, sans erreur", () => {
  const dir = join(root, "src", "grids");
  const grids = readdirSync(dir).map((f) => JSON.parse(readFileSync(join(dir, f), "utf8")));
  const words = grids.flatMap((g) => {
    return g.words.map((x) => ({ ...x, theme: g.theme, level: g.level }));
  });
  const { pairs } = JSON.parse(readFileSync(join(root, "content", "confusions.json"), "utf8"));
  assert.ok(pairs.length >= 12);
  assert.deepEqual(confusionErrors(words, pairs, grids.map((g) => g.mystery.answer)), []);
});
