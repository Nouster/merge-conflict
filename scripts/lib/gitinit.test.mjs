import { test } from "node:test";
import assert from "node:assert/strict";
import { INIT_GRID } from "../../src/initgrid.ts";
import { linksOf } from "../../src/scorecore.ts";
import { placedWords } from "./cascade.mjs";

// #487 git init : HEAD tient dans la grille, et MERGE, joué en dernier, relie 3 mots
test("HEAD tient dans la grille et chaque croisement donne la même lettre", () => {
  const letters = new Map();
  for (const w of INIT_GRID.words)
    for (let i = 0; i < w.answer.length; i++) {
      const r = w.row + (w.dir === "down" ? i : 0), c = w.col + (w.dir === "across" ? i : 0);
      assert.ok(r < INIT_GRID.height && c < INIT_GRID.width, w.answer);
      assert.equal(letters.get(`${r},${c}`) ?? w.answer[i], w.answer[i], `${w.answer} en ${r},${c}`);
      letters.set(`${r},${c}`, w.answer[i]);
    }
  assert.equal(INIT_GRID.mystery.cells.map(([r, c]) => letters.get(`${r},${c}`)).join(""), "INIT");
});

test("dans l'ordre du tutoriel, MERGE relie 3 mots trouvés", () => {
  assert.deepEqual(INIT_GRID.words.map((w) => w.answer), ["COMMIT", "GIT", "BRANCH", "HEAD", "MERGE"]);
  const words = placedWords(INIT_GRID);
  assert.equal(linksOf(words.at(-1), words, () => true).length, 3);
});
