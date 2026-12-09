import { test } from "node:test";
import assert from "node:assert/strict";
import { cursorOn, decodeText, parseSeen, takeOpening, titleDuration, titleKind, typedCount, typePer } from "../../src/titlecore.ts";

// #257 Titres animés par niveau

test("niveau → animation : 1 machine à écrire, 2 diff, 3 décodage", () => {
  assert.equal(titleKind(1), "typewriter");
  assert.equal(titleKind(2), "diff");
  assert.equal(titleKind(3), "decode");
});

test("machine à écrire : 55 ms par caractère en version longue, min(35, 560/len) en version courte", () => {
  assert.equal(typePer(10, true), 55);
  assert.equal(typePer(10, false), 35);
  assert.equal(typePer(40, false), 14);
  assert.equal(typedCount(6, 0, false), 1);
  assert.equal(typedCount(6, 5000, false), 6);
  assert.equal(cursorOn(899), true);
  assert.equal(cursorOn(900), false);
});

test("version courte : jamais plus de 600 ms, quelle que soit la longueur du titre", () => {
  for (const len of [3, 12, 30, 60]) for (const k of ["typewriter", "diff", "decode"]) assert.ok(titleDuration(k, len, false) <= 600, `${k} ${len}`);
});

test("décodage : de gauche à droite, tout résolu à 500 ms (court), espaces conservés", () => {
  const txt = "git revert";
  assert.equal(decodeText(txt, 500, false), txt);
  assert.equal(decodeText(txt, 20, false)[3], " ");
  assert.notEqual(decodeText(txt, 20, false), txt);
  assert.equal(decodeText(txt, 20000, true), txt);
  assert.ok(decodeText(txt, 300, true).startsWith("g"), "le premier caractère est fixé en premier");
});

test("première ouverture : version longue, puis courte", () => {
  const a = takeOpening([], "git/COMMIT");
  assert.equal(a.long, true);
  assert.deepEqual(a.seen, ["git/COMMIT"]);
  const b = takeOpening(a.seen, "git/COMMIT");
  assert.equal(b.long, false);
  assert.equal(takeOpening(a.seen, "git/LOG").long, true);
  assert.deepEqual(parseSeen(["a", "a", 3, null, "b"]), ["a", "b"]);
});
