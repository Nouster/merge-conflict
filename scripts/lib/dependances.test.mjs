import { test } from "node:test";
import assert from "node:assert/strict";
import { BURST_STREAK, almostDone, arrivalPitch, cherryPick, giftsFor } from "../../src/depcore.ts";
import { SCORE } from "../../src/scorecore.ts";

const word = (answer, row, { solved = false, col = 0, down = false } = {}) => ({ answer, solved, cells: [...answer].map((_, i) => (down ? `${row + i},${col}` : `${row},${col + i}`)) });
const source = word("UPCAST", 0, { solved: true });
/** Une grille : `filled` les cases déjà remplies, `gifts` les lettres offertes, `given` celles du départ. */
const run = (words, { related = [], filled = [], golden = [], gifts = [], given = [], hidden = [], barred } = {}) => {
  const all = [source, ...words], full = new Set([...filled, ...gifts, ...given, ...all.filter((w) => w.solved).flatMap((w) => w.cells)]);
  const answerAt = (c) => all.map((w) => w.answer[w.cells.indexOf(c)]).find(Boolean);
  return cherryPick(source, all, related, {
    answerAt, valueAt: (c) => (full.has(c) ? answerAt(c) : ""), golden: (c) => golden.includes(c), gift: (c) => gifts.includes(c), given: (c) => given.includes(c), visible: (c) => !hidden.includes(c),
  }, barred);
};

test("la première lettre, sinon la suivante encore libre", () => {
  assert.deepEqual(run([word("MERGE", 2)]), { word: word("MERGE", 2), cell: "2,0", letter: "M" });
  assert.equal(run([word("MERGE", 2)], { filled: ["2,0", "2,1"] }).letter, "R");
});
test("une case dorée est sautée", () => assert.equal(run([word("MERGE", 2)], { golden: ["2,0"] }).cell, "2,1"));
test("un mot à l'écran passe devant un mot lié, puis le moins aidé, puis le plus proche", () => {
  const near = word("MERGE", 2), far = word("REBASE", 9);
  assert.equal(run([far, near]).word.answer, "MERGE");
  assert.equal(run([far, near], { given: ["2,0"] }).word.answer, "REBASE");
  assert.equal(run([far, near], { related: ["REBASE"] }).word.answer, "REBASE");
  assert.equal(run([far, near], { related: ["REBASE"], hidden: ["9,0"] }).word.answer, "MERGE");
});
test("deux lettres offertes au plus par mot, et jamais la dernière", () => {
  assert.equal(run([word("MERGE", 2)], { gifts: ["2,0", "2,1"] }), null);
  assert.equal(run([word("MERGE", 2)], { filled: ["2,0", "2,1", "2,2", "2,3"] }), null);
  // la lettre finirait le mot qui croise : on donne la suivante
  assert.equal(run([word("MERGE", 2), word("MR", 2, { down: true })], { filled: ["3,0"] }).cell, "2,1");
});
test("ni mot trouvé, ni mot croisé, ni mot fermé ou ses cases", () => {
  assert.equal(run([word("MERGE", 2, { solved: true })]), null);
  assert.equal(run([word("PULL", 0, { col: 1, down: true })]), null);
  assert.equal(run([word("MERGE", 2)], { barred: (w) => w.answer === "MERGE" }), null);
  assert.equal(run([word("MERGE", 2), word("MAIN", 2, { down: true })], { barred: (w) => w.answer === "MAIN" }).cell, "2,1");
});
test("trois lettres au passage à ×3, une sinon", () => {
  assert.equal(SCORE.combo[BURST_STREAK], 3);
  assert.deepEqual([1, 4, 5, 6, 12].map(giftsFor), [1, 1, 3, 1, 1]);
});
test("la note monte à chaque palier, et à chaque lettre de la rafale", () => {
  const notes = [1, 2, 3, 4, 5].map((s) => arrivalPitch(s));
  assert.deepEqual([...notes].sort((a, b) => a - b), notes);
  assert.equal(new Set(notes).size, 5);
  assert.equal(arrivalPitch(9), arrivalPitch(5));
  assert.ok(arrivalPitch(5, 1) > arrivalPitch(5) && arrivalPitch(5, 2) > arrivalPitch(5, 1));
});
test("« plus qu'une lettre » : les mots de cette case qui n'ont plus qu'une case vide, croisement compris", () => {
  const a = word("MERGE", 2), b = word("MR", 2, { down: true }), full = ["2,0", "2,1", "2,2", "2,3"];
  const at = (cells) => almostDone([a, b], "2,0", { valueAt: (c) => (cells.includes(c) ? "x" : "") }).map((w) => w.answer);
  assert.deepEqual(at(full), ["MERGE", "MR"]);
  assert.deepEqual(at(["2,0", "2,1"]), ["MR"]);
  assert.deepEqual(at([...full, "2,4", "3,0"]), []);
});
