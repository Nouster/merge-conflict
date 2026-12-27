import { test } from "node:test";
import assert from "node:assert/strict";
import { SAVE_VERSION, parseSave, withSave, withoutSave, worthSaving } from "../../src/savecore.ts";

// #273 Sauvegarde d'une grille quittée avant la fin
const keys = ["0,0", "0,1", "1,0"];
const base = () => ({
  v: SAVE_VERSION,
  score: 120,
  streak: 1,
  bestStreak: 1,
  errors: 2,
  tokens: 3,
  topRun: 0,
  tokenEarned: false,
  comboToken: false,
  mysteryFound: false,
  mysteryBonus: 0,
  mysteryEarly: false,
  current: { word: 1, cell: "0,1" },
  cells: { "0,0": ["A", "correct", 0], "0,1": ["B", "filled", 0], "1,0": ["", "empty", 0] },
  words: [
    { solved: true, pts: 100, lastAttempt: "", wordErrors: 0, tokenUsed: false },
    { solved: false, pts: 0, lastAttempt: "BX", wordErrors: 1, tokenUsed: true },
  ],
});

test("une sauvegarde valide est relue telle quelle (aller-retour JSON)", () => {
  const s = parseSave(JSON.parse(JSON.stringify(base())), keys, 2);
  assert.deepEqual(s, base());
  assert.equal(worthSaving(s), true);
});

test("#655 les mots entourés « plus qu'une lettre » sont relus ; un numéro impossible est écarté", () => {
  assert.deepEqual(parseSave({ ...base(), almost: [1] }, keys, 2).almost, [1]);
  assert.deepEqual(parseSave({ ...base(), almost: [1, 2, -1, "0"] }, keys, 2).almost, [1]);
  assert.equal("almost" in parseSave({ ...base(), almost: "tous" }, keys, 2), false);
});

test("sauvegarde abîmée, d'un autre format ou d'une autre grille : ignorée, sans erreur", () => {
  assert.equal(parseSave(undefined, keys, 2), null);
  assert.equal(parseSave("n'importe quoi", keys, 2), null);
  assert.equal(parseSave(null, keys, 2), null);
  assert.equal(parseSave({ ...base(), v: 99 }, keys, 2), null); // format inconnu
  assert.equal(parseSave({ ...base(), score: "beaucoup" }, keys, 2), null);
  assert.equal(parseSave({ ...base(), tokens: -1 }, keys, 2), null);
  assert.equal(parseSave({ ...base(), cells: { "0,0": ["A", "correct", 0] } }, keys, 2), null); // autres cases
  assert.equal(parseSave({ ...base(), cells: { ...base().cells, "1,0": ["AB", "empty", 0] } }, keys, 2), null);
  assert.equal(parseSave({ ...base(), cells: { ...base().cells, "1,0": ["", "inconnu", 0] } }, keys, 2), null);
  assert.equal(parseSave(base(), keys, 3), null); // autre nombre de mots
  assert.equal(parseSave({ ...base(), current: { word: 7, cell: "0,0" } }, keys, 2), null);
  assert.equal(parseSave({ ...base(), words: [null, null] }, keys, 2), null);
});

test("une grille où rien n'a été fait n'est pas gardée", () => {
  const empty = { ...base(), score: 0, errors: 0, cells: { "0,0": ["", "empty", 0], "0,1": ["", "empty", 0], "1,0": ["", "empty", 0] }, words: base().words.map((w) => ({ ...w, solved: false })) };
  assert.equal(worthSaving(parseSave(empty, keys, 2)), false);
  assert.equal(worthSaving({ ...parseSave(empty, keys, 2), errors: 1 }), true);
});

test("un état par grille : en garder un ne touche pas les autres, l'effacer non plus", () => {
  let saves = withSave({}, "poo-1", base());
  saves = withSave(saves, "poo-1-2", { ...base(), score: 5 });
  assert.deepEqual(Object.keys(saves), ["poo-1", "poo-1-2"]);
  saves = withoutSave(saves, "poo-1");
  assert.deepEqual(Object.keys(saves), ["poo-1-2"]);
  assert.equal(saves["poo-1-2"].score, 5);
  assert.deepEqual(withoutSave({}, "x"), {});
});

// #347 Le chronomètre et les heures de mots survivent à une reprise (durée du run envoyé au classement)
test("temps de jeu, heure du merge final et heures des mots sont gardés ; valeurs abîmées ignorées", () => {
  const timed = { ...base(), elapsedMs: 91_000, mysteryMs: 80_000, wordTimesMs: [5000, 12_000] };
  assert.deepEqual(parseSave(JSON.parse(JSON.stringify(timed)), keys, 2), timed);
  const bad = parseSave({ ...base(), elapsedMs: -5, mysteryMs: "tôt", wordTimesMs: [1, "x"] }, keys, 2);
  assert.deepEqual(bad, base(), "ancienne sauvegarde sans chrono : toujours reprise");
});

test("#555 une sauvegarde dont les lettres acquises ne correspondent plus à la grille est ignorée", () => {
  const answers = new Map(keys.map((k) => [k, { answer: "A" }]));
  assert.ok(parseSave(base(), keys, 2, answers));
  answers.set("0,0", { answer: "Z" });
  assert.equal(parseSave(base(), keys, 2, answers), null);
});
