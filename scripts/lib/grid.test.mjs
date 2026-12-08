import { test } from "node:test";
import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";
import { altErrors } from "./grid.mjs";

// #177 Définitions alternatives : « alt » est facultatif, mais jamais vide et jamais avec la réponse dedans
test("#177 altErrors accepte un mot sans alt et une liste correcte", () => {
  assert.deepEqual(altErrors({ answer: "COMMIT", clue: "x" }), []);
  assert.deepEqual(altErrors({ answer: "COMMIT", alt: ["`git ___ -m \"fix\"`"] }), []);
});

test("#177 altErrors refuse une liste vide, une chaîne vide ou un autre type", () => {
  assert.equal(altErrors({ answer: "COMMIT", alt: [] }).length, 1);
  assert.equal(altErrors({ answer: "COMMIT", alt: "texte" }).length, 1);
  assert.equal(altErrors({ answer: "COMMIT", alt: ["  "] }).length, 1);
});

test("#177 altErrors refuse une alternative qui contient la réponse, accents et casse ignorés", () => {
  assert.equal(altErrors({ answer: "DEPOT", alt: ["Le dépôt distant."] }).length, 1);
  assert.equal(altErrors({ answer: "COMMIT", alt: ["`git commit -m`"] }).length, 1);
  // Un mot plus long qui commence par la réponse n'est pas la réponse
  assert.deepEqual(altErrors({ answer: "INIT", alt: ["On initialise le projet."] }), []);
});

test("#177 chaque mot de grille a sa définition alternative", () => {
  const dir = new URL("../../src/grids/", import.meta.url);
  for (const f of readdirSync(dir).filter((x) => x.endsWith(".json"))) {
    const g = JSON.parse(readFileSync(new URL(f, dir), "utf8"));
    for (const w of g.words) {
      assert.ok(w.alt?.length, `${g.id} ${w.answer} : pas d'alternative`);
      assert.deepEqual(altErrors(w), [], `${g.id} ${w.answer}`);
    }
  }
});

// #182 Grilles denses : 14 / 16 / 18 mots, 13 colonnes au plus, 45 % de cases remplies au moins
import { DENSE, denseLayout, densityErrors, fillRate, number, pickMysteryCells, validateGrid } from "./grid.mjs";

const list = (answers) => answers.map((answer) => ({ answer, clue: `déf ${answer}`, fact: "f" }));
const LISTS = {
  14: ["SUBMODULE", "CHERRYPICK", "RESET", "TAG", "CLONE", "DIFF", "REMOTE", "CONFLIT", "STASH", "FORK", "BISECT", "PUSH", "BLAME", "AMEND"],
  16: ["REVERT", "HEAD", "REMOTE", "DIFF", "CONFLIT", "COMMIT", "CHECKOUT", "STASH", "BRANCHE", "SQUASH", "ORIGIN", "PUSH", "REFLOG", "BLAME", "STATUS", "BISECT"],
  18: ["COMMIT", "STATUS", "ORIGIN", "SUBMODULE", "ADD", "BISECT", "SQUASH", "BLAME", "DIFF", "BRANCHE", "RESET", "REBASE", "CONFLIT", "FORK", "DEPOT", "HEAD", "FETCH", "CHERRYPICK"],
};

for (const [n, answers] of Object.entries(LISTS)) {
  test(`#182 denseLayout place ${n} mots en 13 colonnes au plus, 45 % rempli, croisements valides`, () => {
    const r = denseLayout(list(answers), 1, { name: `test-${n}` });
    assert.equal(r.placed.length, Number(n));
    assert.ok(r.width <= DENSE.maxCols, `${r.width} colonnes`);
    assert.ok(r.height <= DENSE.maxRows, `${r.height} lignes`);
    const words = number(r.placed).map(({ answer, clue, fact, row, col, dir, number }) => ({ number, dir, row, col, answer, clue, fact }));
    const fill = fillRate(r.width, r.height, words);
    assert.ok(fill >= DENSE.minFill, `${Math.round(fill * 100)} %`);
    assert.equal(Math.round(fill * 1000), Math.round(r.fill * 1000));
    const grid = { id: `t-${n}`, theme: "git", level: { 14: 1, 16: 2, 18: 3 }[n], title: "t", dense: true, width: r.width, height: r.height, mystery: { answer: "GIT", clue: "c", fact: "f", cells: pickMysteryCells(r.width, r.height, words, "GIT", 1) }, words };
    assert.deepEqual(validateGrid(grid), []);
    assert.deepEqual(densityErrors(grid), []);
  });
}

test("#182 denseLayout échoue avec un message qui nomme la grille", () => {
  // Aucune lettre en commun : impossible à croiser
  assert.throws(() => denseLayout(list(["ABC", "DEF", "GHI"]), 1, { name: "git-9" }), /git-9 : impossible de placer les 3 mots/);
  // Placés, mais trop peu remplis pour un seuil impossible
  assert.throws(() => denseLayout(list(LISTS[14]), 1, { name: "git-8", minFill: 0.95, seeds: 1 }), /git-8 : \d+ % des cases remplies au mieux, il en faut 95 %/);
});

test("#182 densityErrors : colonnes, remplissage et nombre de mots du niveau", () => {
  const words = [
    { answer: "ABC", dir: "across", row: 0, col: 0 },
    { answer: "AXY", dir: "down", row: 0, col: 0 },
  ];
  const g = { level: 1, width: 14, height: 10, words };
  const e = densityErrors(g);
  assert.ok(e.some((x) => /14 colonnes, 13 au plus/.test(x)));
  assert.ok(e.some((x) => /% des cases remplies, il en faut 45 %/.test(x)));
  assert.ok(e.some((x) => /2 mots, 14 attendus au niveau 1/.test(x)));
  assert.deepEqual(densityErrors({ level: 9, width: 3, height: 3, words }), []); // 5 cases sur 9, niveau sans cible
});

test("#232 longueur : un seul mot de plus de 10 lettres par grille, 13 au plus", () => {
  const w = (answer, row) => ({ number: row + 1, dir: "across", row, col: 0, answer, clue: "c", fact: "f" });
  const base = { width: 15, height: 9, mystery: { answer: "AB", clue: "c", fact: "f", cells: [[0, 0], [0, 1]] } };
  const errs = (words, mystery = "AB") => validateGrid({ ...base, words, mystery: { ...base.mystery, answer: mystery } }).filter((e) => /lettres/.test(e));
  assert.deepEqual(errs([w("ABSTRACTION", 0), w("ABC", 2), w("ABCD", 4)]), []);
  assert.match(errs([w("ABSTRACTION", 0), w("COMPOSITION", 2), w("ABCD", 4)]).join(), /un seul mot de plus de 10 lettres/);
  assert.match(errs([w("ABCDEFGHIJKLMN", 0), w("ABC", 2), w("ABCD", 4)]).join(), /13 lettres au plus/);
  assert.match(errs([w("ABC", 0), w("ABCD", 2), w("ABCDE", 4)], "ABCDEFGHIJKLMN").join(), /ABCDEFGHIJKLMN : 13 lettres au plus/);
});
