import test from "node:test";
import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";
import { FRENCH_ANSWERS, langBadge } from "../../src/lang.ts";

const root = new URL("../../content/", import.meta.url);
const answers = new Set(
  readdirSync(root, { recursive: true })
    .filter((f) => /niveau-\d.*\.json$/.test(f))
    .flatMap((f) => {
      const g = JSON.parse(readFileSync(new URL(f, root)));
      return g.words ? [...g.words, g.mystery].map((w) => w?.answer) : [];
    }),
);

test("chaque réponse française listée existe dans les grilles", () => {
  assert.deepEqual([...FRENCH_ANSWERS].filter((w) => !answers.has(w)), []);
});

test("badge FR pour le français seulement", () => {
  assert.match(langBadge("HOTE"), />FR</);
  assert.equal(langBadge("HOST"), "");
});
