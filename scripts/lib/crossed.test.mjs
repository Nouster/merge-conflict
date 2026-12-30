import { test } from "node:test";
import assert from "node:assert/strict";
import { lockErrors, pickLock } from "../../src/lockcore.ts";
import { CROSSED, composeGrid, composeGrids, crossedErrors, crossedStats, hasLetters, layoutLines, readLayout, savedLayout, specialWords } from "./crossed.mjs";
import { letterMap, number, pickMysteryCells, rng, validateGrid } from "./grid.mjs";
import { gridNotions, planBranch, shortages } from "./plan.mjs";

// #615 Grilles croisées. Tous les mots sont inventés : aucun vrai mot du jeu dans ces tests.
/** `n` mots inventés différents, de 3 à 9 lettres, consonne et voyelle en alternance. */
function fakeWords(n, seed = 1) {
  const rand = rng(seed), pick = (s) => s[Math.floor(rand() * s.length)], out = new Set();
  while (out.size < n) out.add(Array.from({ length: 3 + Math.floor(rand() * 7) }, (_, i) => pick(i % 2 ? "AEIOU" : "BCDLMNPRST")).join(""));
  return [...out];
}
const POOL = fakeWords(160);
const list = (answers) => answers.map((answer) => ({ answer }));
const w = (answer, row, col, dir) => ({ answer, row, col, dir });
const asGrid = (res, level, grid) => ({ level, grid, width: res.width, height: res.height, words: res.placed });

for (const count of [30, 32, 34])
  test(`${count} mots choisis et placés dans la cible, cases spéciales comprises`, () => {
    const res = composeGrid(list(POOL), { count, level: 1, grid: 5, mystery: "BATEAU" }, 1, { steps: 1500, tries: 6 });
    assert.deepEqual(res.errors, []);
    assert.equal(new Set(res.placed.map((p) => p.answer)).size, count);
    const words = number(res.placed.map((p) => ({ ...p, clue: "c", fact: "f" })));
    const grid = { ...asGrid(res, 1, 5), words, mystery: { answer: "BATEAU", cells: pickMysteryCells(res.width, res.height, words, "BATEAU", 1) } };
    assert.deepEqual(validateGrid(grid), [], "croisements, mots collés, grille d'un seul tenant, merge final");
    assert.deepEqual(crossedErrors(grid), []);
    assert.deepEqual(lockErrors({ ...grid, lock: pickLock(grid) }), [], "mot verrouillé");
  });

test("même graine, même grille ; autre graine, autre grille", () => {
  const run = (seed) => layoutLines(composeGrid(list(POOL), { count: 20 }, seed, { steps: 60 }).placed).join();
  assert.equal(run(3), run(3));
  assert.notEqual(run(3), run(4));
});

test("jamais plus d'un mot de plus de 10 lettres, jamais plus de 6 croisements", () => {
  const long = ["BADECOLUMARI", "CODIMENARUTA", "DALUPERIMOTE", "MOLITANERUPA"];
  const res = composeGrid([...list(POOL.slice(0, 40)), ...list(long)], { count: 20, wants: new Map(long.map((a) => [a, 40])) }, 1, { steps: 150 });
  assert.equal(res.placed.filter((p) => p.answer.length > 10).length, 1);
  assert.ok(crossedStats(asGrid(res, 2, 1)).maxCross <= CROSSED.maxCross);
});

test("un mot voulu est choisi, un mot interdit ne l'est jamais, une grille impossible dit ce qui manque", () => {
  const wanted = POOL.slice(0, 5), banned = POOL.slice(5, 60);
  const answers = composeGrid(list(POOL), { count: 20, banned, wants: new Map(wanted.map((a) => [a, 60])) }, 2, { steps: 200 }).placed.map((p) => p.answer);
  for (const a of wanted) assert.ok(answers.includes(a));
  for (const a of banned) assert.ok(!answers.includes(a));
  assert.match(composeGrid(list(["ABA", "CDC", "EFE"]), {}, 1, { steps: 5 }).errors[0], /1 mots placés sur 3/);
});

test("plusieurs grilles composées ensemble se partagent les mots sans dépasser les apparitions permises", () => {
  const words = POOL.slice(0, 60).map((answer, i) => ({ answer, level: i < 40 ? 1 : 2, used: i === 0 ? 2 : 0 }));
  const found = composeGrids(words, [{ count: 20, level: 1 }, { count: 20, level: 1 }, { count: 20, level: 2 }], 1, { maxUses: 2, steps: 200 });
  const uses = new Map();
  found.forEach((g, i) => g.placed.forEach(({ answer }) => {
    uses.set(answer, (uses.get(answer) ?? 0) + 1);
    if (i < 2) assert.ok(words.find((x) => x.answer === answer).level === 1, "jamais avant son niveau");
  }));
  assert.ok(Math.max(...uses.values()) <= 2);
  assert.ok(!uses.has(POOL[0]), "déjà vu 2 fois ailleurs");
});

test("un mot à ne pas perdre (`must`) passe avant les autres mots jamais vus", () => {
  const words = POOL.map((answer, i) => ({ answer, must: i < 30 }));
  const used = new Set(composeGrids(words, [{ count: 20 }, { count: 20 }], 1, { maxUses: 2, steps: 400 }).flatMap((g) => g.placed.map((p) => p.answer)));
  assert.ok(POOL.slice(0, 30).filter((a) => used.has(a)).length >= 26);
});

test("mots des cases spéciales : 2 ou 3 croisements, sans se croiser, loin des mots reliés à 4 mots ou plus", () => {
  // 0-1-2-3 en anneau : chacun croise 2 mots, les opposés ne se croisent pas
  const ring = [[1, 3], [0, 2], [1, 3], [0, 2]];
  assert.deepEqual(specialWords(ring), [0, 2]);
  // 0 et 1 se croisent, 2 et 3 n'ont qu'un croisement : un seul mot possible
  assert.equal(specialWords([[1, 2], [0, 3], [0], [1]]).length, 1);
  // Le mot 1 est relié à 4 mots : ses voisins sont exclus, lui aussi
  assert.deepEqual(specialWords([[1, 5], [0, 2, 3, 4], [1, 5], [1], [1], [0, 2]]), [5]);
});

test("crossedErrors nomme ce qui manque", () => {
  const cross = { level: 2, grid: 3, width: 14, height: 21, words: [w("ABA", 0, 0, "across"), w("ACA", 0, 0, "down")] };
  const e = crossedErrors(cross).join("\n");
  for (const about of [/2 mots, il en faut 30 à 34/, /14 colonnes, 13 au plus/, /21 lignes, 19 au plus/, /cases remplies, il en faut 45 %/, /1 croisements, il en faut 42/, /0 mots à 3 ou 4 croisements, il en faut 16/, /0 mot\(s\) à 5 croisements ou plus, il en faut 1 ou 2/, /0 mot\(s\) pour les cases spéciales, il en faut 2/])
    assert.match(e, about);
  const lone = { ...cross, words: [...cross.words, w("ADA", 0, 2, "down")] };
  assert.match(crossedErrors({ ...lone, words: [...lone.words, w("AEA", 2, 0, "across"), w("LUL", 9, 0, "across"), w("LUL", 12, 0, "across"), w("LUL", 15, 0, "across")] }).join(), /3 mots à un seul croisement, 2 au plus/);
  assert.doesNotMatch(crossedErrors({ ...cross, grid: 2 }).join(), /cases spéciales/, "grilles 1 et 2 : pas de case spéciale");
});

test("le placement enregistré redonne la même grille, et refuse des mots qui ont changé", () => {
  const { placed, width, height } = composeGrid(list(POOL), { count: 20 }, 1, { steps: 40 });
  const src = { words: placed.map((p) => ({ answer: p.answer, clue: `déf ${p.answer}` })), layout: layoutLines(placed) };
  const saved = savedLayout(src);
  assert.deepEqual([saved.width, saved.height], [width, height]);
  assert.deepEqual(letterMap(width, height, saved.placed), letterMap(width, height, placed));
  assert.ok(saved.placed.every((p) => p.clue === `déf ${p.answer}`), "les définitions suivent leur mot");
  assert.throws(() => savedLayout({ ...src, words: [...src.words.slice(1), { answer: "NOUVEAU" }] }, "x-1"), /x-1 : « layout » ne place plus/);
  assert.throws(() => savedLayout({ ...src, words: src.words.slice(1) }), /ne place plus/);
  assert.throws(() => readLayout(["0 0 diagonal ABA"]), /illisible/);
});

test("repartir d'un placement garde presque toute la grille quand un mot change", () => {
  const { placed } = composeGrid(list(POOL), { count: 20 }, 1, { steps: 300 });
  const res = composeGrid(list(placed.map((p) => p.answer)), { from: placed }, 1, { steps: 0 });
  assert.deepEqual(layoutLines(res.placed).sort(), layoutLines(placed).sort());
});

test("hasLetters compte une case par lettre du merge final", () => {
  const g = { width: 3, height: 1, words: [w("ABA", 0, 0, "across")] };
  assert.ok(hasLetters(g, "ABA"));
  assert.ok(!hasLetters(g, "ABBA"));
});

// ── Répartition d'une branche
/** Branche inventée : `per` notions nouvelles par grille, 3 grilles par niveau. */
function fakeBranch(per) {
  const words = fakeWords(per * 9, 7);
  return [1, 2, 3].flatMap((level) => [1, 2, 3].map((grid, k) => {
    const at = ((level - 1) * 3 + k) * per;
    return { id: `x-${level}-${grid}`, level, grid, src: { branch: `feat/x${level}${grid}`, mystery: { answer: "BATEAU" }, words: list(words.slice(at, at + per)) } };
  }));
}

test("planBranch : une notion paraît 3 fois au plus, jamais avant son niveau", () => {
  const grids = fakeBranch(14), levels = new Map(gridNotions(grids).map((n) => [n.mot, n.niveau]));
  const { plan, unused } = planBranch(grids, { count: 20, steps: 150, tries: 1 });
  const uses = new Map();
  for (const g of plan) {
    const answers = readLayout(g.layout).map((p) => p.answer);
    assert.equal(answers.length, 20, g.id);
    assert.deepEqual(g.fresh, answers.filter((a) => !uses.has(a)), "première apparition dans la branche");
    for (const a of answers) {
      assert.ok(levels.get(a) <= g.level, `${g.id} : notion d'un niveau suivant`);
      uses.set(a, (uses.get(a) ?? 0) + 1);
    }
  }
  assert.ok(Math.max(...uses.values()) <= 3);
  assert.deepEqual(unused, [...levels.keys()].filter((a) => !uses.has(a)));
});

test("planBranch : un niveau à la fois, avec une liste de notions et les grilles déjà croisées", () => {
  const grids = fakeBranch(14), extra = fakeWords(20, 99).map((mot) => ({ mot, niveau: 2, grappe: "x", confusables: [] }));
  const notions = [...gridNotions(grids), ...extra];
  const first = planBranch(grids, { count: 20, notions, only: 1, steps: 100, tries: 1, maxUses: 2 });
  assert.deepEqual(first.plan.map((g) => g.level), [1, 1, 1]);
  first.plan.forEach((g, i) => { grids[i].src.layout = g.layout; });
  const second = planBranch(grids, { count: 20, notions, only: 2, steps: 100, tries: 1, maxUses: 2 });
  const uses = new Map();
  for (const g of [...first.plan, ...second.plan]) for (const { answer } of readLayout(g.layout)) uses.set(answer, (uses.get(answer) ?? 0) + 1);
  assert.ok(Math.max(...uses.values()) <= 2, "les apparitions du niveau 1 comptent");
  assert.ok(extra.some((n) => uses.has(n.mot)), "les notions ajoutées servent");
  const before = new Set(first.plan.flatMap((g) => readLayout(g.layout).map((p) => p.answer)));
  assert.ok(second.plan.every((g) => g.fresh.every((a) => !before.has(a))));
});

test("planBranch n'utilise ni le merge final ni le sujet du nom de branche d'une grille", () => {
  const grids = fakeBranch(14);
  const [final, topic] = grids[0].src.words.map((x) => x.answer);
  Object.assign(grids[0].src, { mystery: { answer: final }, branch: `feat/${topic.toLowerCase()}` });
  const answers = readLayout(planBranch(grids, { count: 20, steps: 40, tries: 1 }).plan[0].layout).map((p) => p.answer);
  assert.ok(!answers.includes(final) && !answers.includes(topic));
});

test("trop peu de notions : refusé avant tout calcul, avec les nombres du niveau", () => {
  const grids = fakeBranch(5), notions = gridNotions(grids);
  assert.deepEqual(shortages(grids, notions, 14), []);
  assert.match(shortages(grids, notions, 16).join(), /niveau 1 : 15 notions vues 3 fois au plus donnent 45 placements, il en faut 48/);
  assert.throws(() => planBranch(grids, { count: 16 }), /il en faut 48/);
});
