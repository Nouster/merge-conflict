import { test } from "node:test";
import assert from "node:assert/strict";
import { CHERRY_MAX, cherryPick } from "../../src/depcore.ts";

const word = (answer, row, solved = false) => ({ answer, solved, cells: [...answer].map((_, i) => `${row},${i}`) });
const source = word("UPCAST", 0, true);
const run = (words, o = {}) => {
  const answers = new Map(words.flatMap((w) => w.cells.map((c, i) => [c, w.answer[i]])));
  return cherryPick(source, words, ["DOWNCAST", "TYPE"], {
    combo: 3,
    given: 0,
    open: () => true,
    answerAt: (c) => answers.get(c),
    valueAt: () => "",
    ...o,
  });
};

test("une lettre commune d'abord, dans le premier mot lié", () => {
  const r = run([word("TYPE", 4), word("DOWNCAST", 2)]);
  assert.equal(r.word.answer, "DOWNCAST");
  assert.equal(r.letter, "C"); // D, O, W et N ne sont pas dans UPCAST
});
test("sans lettre commune, une lettre quand même", () => {
  assert.equal(run([word("DOWNCAST", 2)], { open: (c) => c === "2,1" }).letter, "O");
});
test("rien sous ×3, ni au-delà du plafond", () => {
  const words = [word("DOWNCAST", 2)];
  assert.equal(run(words, { combo: 2.5 }), null);
  assert.equal(run(words, { given: CHERRY_MAX }), null);
});
test("jamais un mot trouvé, croisé ou sans case libre", () => {
  assert.equal(run([word("DOWNCAST", 2, true)]), null);
  assert.equal(run([word("DOWNCAST", 0)]), null);
  assert.equal(run([word("DOWNCAST", 2)], { open: () => false }), null);
});
