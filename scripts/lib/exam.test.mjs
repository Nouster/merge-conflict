import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import { LAST, thresholds } from "../../src/careercore.ts";
import { EXAMS, buildExam, codeSpans, countGrid, gradeHeld, nextAttempt, openExamFor, parseExamSave, parseRefusals, refuse, retryLeft, retryNeed, startTime } from "../../src/examcore.ts";
import { checkCrossword } from "../../src/gridgen.ts";
import { crossings } from "../../src/crossings.ts";
import { canonical, capPaused, emptySave, mergeSaves, parseSaveDoc } from "../../src/synccore.ts";

// #550 Examens de promotion
const read = (path) => JSON.parse(readFileSync(new URL(`../../${path}`, import.meta.url), "utf8"));
const GRIDS = readdirSync(new URL("../../src/grids", import.meta.url)).map((f) => read(`src/grids/${f}`));
const CODE = read("content/examens.json");

test("un examen par grade après Stagiaire, avec les mots, les erreurs et le temps décidés", () => {
  assert.equal(EXAMS.length, LAST + 1);
  assert.equal(EXAMS[0], null);
  assert.deepEqual(EXAMS.slice(1).map((e) => e.words), [16, 18, 18, 20, 24, 24, 26, 28, 32, 32, 32, 40]);
  assert.deepEqual(EXAMS.slice(1).map((e) => e.errors), [4, 4, 4, 4, 5, 5, 1, 5, 6, 6, 3, 4]);
  assert.deepEqual(EXAMS.slice(1).map((e) => startTime(e, e.words)), [0, 0, 216, 0, 0, 0, 0, 12, 0, 0, 320, 600]);
  assert.equal(EXAMS[3].say(18), "18 mots en 3 min 36.");
  assert.equal(EXAMS[6].say(24), "12 mots sur 24 n'ont pas de définition. Sers-toi des croisements.");
  assert.equal(EXAMS[11].say(32), "32 mots en 5 min 20. Deux erreurs permises.");
  assert.equal(EXAMS[12].say(40), "40 trous dans du code, en 10 minutes. Trois erreurs permises.");
});

test("les notions ouvrent l'examen suivant, un seul à la fois, et ne donnent que Stagiaire", () => {
  assert.equal(gradeHeld(-1, -1), -1);
  assert.equal(gradeHeld(-1, 4), 0, "plusieurs seuils passés sans grade : Stagiaire seulement");
  assert.equal(gradeHeld(3, 1), 3, "un grade obtenu ne se perd pas");
  assert.equal(openExamFor(0, 0), 0);
  assert.equal(openExamFor(0, 1), 1);
  assert.equal(openExamFor(0, 5), 1, "le prochain grade seulement");
  assert.equal(openExamFor(3, 3), 0, "joueur d'avant les examens : rien à repasser");
  assert.equal(openExamFor(-1, 2), 0);
  assert.equal(openExamFor(LAST, LAST), 0);
});

test("nouvel essai : 2 grilles pour les examens 1 à 4, 3 ensuite, une grille compte une fois", () => {
  assert.deepEqual(EXAMS.map((_, i) => retryNeed(i)).slice(1), [2, 2, 2, 2, 3, 3, 3, 3, 3, 3, 3, 3]);
  let r = refuse({}, 2, 1);
  assert.equal(nextAttempt(r, 2), 2);
  assert.equal(retryLeft(r, 2), 2);
  assert.equal(retryLeft(refuse({}, 5, 1), 5), 3);
  assert.equal(retryLeft(r, 3), 0, "un autre examen n'attend pas");
  for (const g of ["git-1", "git-1"]) r = countGrid(r, 2, g);
  assert.equal(retryLeft(r, 2), 1);
  for (const g of ["poo-1", "sql-1"]) r = countGrid(r, 2, g);
  assert.equal(retryLeft(r, 2), 0, "un refus d'avant #781 peut avoir plus de grilles que l'attente");
  assert.equal(refuse(r, 2, 1), r, "refuser la même tentative ne remet pas l'attente à zéro");
  assert.deepEqual(refuse(r, 2, 2)[2], { attempt: 2, done: [] });
  assert.deepEqual(parseRefusals({ 2: { attempt: 1, done: ["a", "a", 3] }, 99: { attempt: 1 }, 3: { attempt: 0 }, 4: null }), { 2: { attempt: 1, done: ["a"] } });
});

// ── fabrication des grilles

const notions = new Map();
for (const g of GRIDS)
  for (const w of [...g.words, g.mystery]) {
    const key = `${g.theme}/${w.answer}`;
    const n = notions.get(key) ?? { answer: w.answer, theme: g.theme, clues: [], others: [], code: [] };
    n.clues.push(w.clue);
    n.others.push(...(w.alt ?? []));
    n.code.push(...[w.clue, ...(w.alt ?? [])].flatMap(codeSpans));
    notions.set(key, n);
  }
for (const c of CODE) notions.get(`${c.branche}/${c.mot}`)?.code.unshift(c.code);
const vocabulary = [...new Set([...notions.values()].map((n) => n.answer))];
/** Les notions qu'il faut pour chaque grade (GIT, du tutoriel, en plus). */
const AT = thresholds(notions.size + 1);
const themes = [...new Set(GRIDS.map((g) => g.theme))].sort();
/** Un joueur qui avance branche par branche, en commençant par la branche `from`. */
const player = (count, from) => {
  const out = new Set();
  for (const t of [...themes.slice(from), ...themes.slice(0, from)])
    for (const g of GRIDS.filter((x) => x.theme === t).sort((a, b) => a.level - b.level || (a.grid ?? 1) - (b.grid ?? 1)))
      for (const w of [...g.words, g.mystery]) if (out.size < count) out.add(`${t}/${w.answer}`);
  return [...out].map((k) => notions.get(k));
};

for (let i = 1; i <= LAST; i++)
  test(`examen ${i} « ${EXAMS[i].name} » : grille valide, faite de notions découvertes`, () => {
    const rule = EXAMS[i];
    for (const from of [0, 4, themes.indexOf("web")]) { // Web & API : la branche qui a le moins d'extraits de code
      const pool = player(AT[i], from);
      const g = buildExam(rule, pool, i * 100 + from, vocabulary);
      assert.ok(g, "aucune grille");
      assert.equal(g.words.length, rule.words);
      assert.deepEqual(checkCrossword({ ...g, words: g.words.map((w) => ({ ...w, fact: "" })) }), []);
      assert.ok(g.width <= 13 && g.height <= rule.rows, `${g.width}×${g.height}`);
      const held = crossings(g.words).filter((own) => own.length < 2).length;
      assert.ok(held <= rule.words * 0.15, `${held} mots tenus par une seule case`);
      for (const w of g.words) {
        const n = pool.find((x) => x.theme === w.theme && x.answer === w.answer);
        assert.ok(n, `${w.answer} n'est pas découvert`);
        if (rule.code) assert.match(w.clue, /^`[^`]*___[^`]*`$/, "du code seulement");
        else assert.ok((n.others.length ? n.others : n.clues).includes(w.clue), "une autre définition quand il y en a une");
      }
      assert.equal(g.words.filter((w) => w.blank).length, rule.kind === "half" ? 12 : 0);
      const bad = g.words.filter((w) => w.bad);
      assert.equal(bad.length, rule.kind === "bug" ? 8 : 0);
      for (const w of bad) assert.ok(w.bad !== w.answer && w.bad.length === w.answer.length && vocabulary.includes(w.bad));
      if (bad.length) sameCrossings(g);
    }
  });

/** Les mots faux s'écrivent dans la grille sans contredire les autres mots. */
function sameCrossings(g) {
  const cells = {};
  for (const w of g.words)
    [...(w.bad ?? w.answer)].forEach((ch, k) => {
      const key = w.dir === "across" ? `${w.row},${w.col + k}` : `${w.row + k},${w.col}`;
      assert.equal(cells[key] ?? ch, ch, `${w.answer} en ${key}`);
      cells[key] = ch;
    });
}

test("chaque essai a sa grille ; trop peu d'extraits de code : moins de mots, jamais une phrase", () => {
  const pool = player(60, 0);
  assert.notDeepEqual(buildExam(EXAMS[1], pool, 1), buildExam(EXAMS[1], pool, 2));
  const few = [...notions.values()].filter((n) => n.code.length).slice(0, 9);
  const g = buildExam(EXAMS[5], [...few, ...player(60, 3).filter((n) => !n.code.length)], 3);
  assert.ok(g.words.length >= 4 && g.words.length <= 9);
  assert.equal(buildExam(EXAMS[5], [], 1), null);
});

test("un examen mêle les branches connues", () => {
  const g = buildExam(EXAMS[12], [...notions.values()], 4);
  const by = Object.groupBy(g.words, (w) => w.theme);
  assert.ok(Object.keys(by).length >= 7 && Object.values(by).every((l) => l.length <= 8), Object.entries(by).map(([t, l]) => `${t} ${l.length}`).join());
});

test("content/examens.json : un mot du jeu par extrait, un trou, aucune phrase ni réponse visible", () => {
  assert.equal(new Set(CODE.map((c) => `${c.branche}/${c.mot}`)).size, CODE.length, "un seul extrait par mot");
  for (const c of CODE) {
    assert.ok(notions.has(`${c.branche}/${c.mot}`), `${c.branche}/${c.mot} n'est dans aucune grille`);
    assert.ok(c.code.includes("___") && !c.code.includes("`"), c.mot);
    assert.doesNotMatch(c.code, new RegExp(`(?<![\\w-])${c.mot}(?![\\w-])`, "i"), `${c.mot} : la réponse est écrite dans l'extrait`);
  }
});

// ── pause et appareils

const GRID = { width: 5, height: 1, words: [{ answer: "MERGE", clue: "x", theme: "git", number: 1, dir: "across", row: 0, col: 0 }] };
const pause = (attempt, patch = {}) => ({ v: 1, attempt, grid: GRID, game: {}, found: 0, errors: 0, left: 12.5, elapsedMs: 10, ...patch });

test("pause : relue si elle est entière, ignorée si elle est abîmée", () => {
  assert.ok(parseExamSave(pause(1)));
  for (const bad of [null, {}, pause(1, { v: 2 }), pause(1, { left: -1 }), pause(1, { grid: { ...GRID, words: [] } }), pause(1, { game: null }), pause(1, { grid: { ...GRID, words: [{ ...GRID.words[0], dir: "x" }] } })])
    assert.equal(parseExamSave(bad), null);
});

const doc = (patch) => {
  const r = parseSaveDoc(JSON.parse(JSON.stringify({ ...emptySave(), ...patch })));
  assert.equal(r.status, "ok");
  return r.save;
};
const merge = (a, b) => {
  const x = mergeSaves(doc(a), doc(b));
  assert.equal(canonical(x), canonical(mergeSaves(doc(b), doc(a))), "l'ordre de la synchro change le résultat");
  assert.equal(canonical(x), canonical(mergeSaves(x, doc(b))), "refusionner change le résultat");
  return x;
};
const paused = (attempt, at) => ({ "exam:2": { at, save: pause(attempt) } });

test("deux appareils : un refus l'emporte sur la pause de la même tentative, même plus récente", () => {
  const m = merge({ grade: 1, pending: paused(1, 9000) }, { grade: 1, exams: { 2: { attempt: 1, done: [] } } });
  assert.deepEqual(m.pending, {});
  assert.deepEqual(m.exams, { 2: { attempt: 1, done: [] } });
});

test("deux appareils : la tentative suivante reste en pause, même face à une pause périmée plus récente", () => {
  const m = merge({ grade: 1, pending: paused(1, 9000) }, { grade: 1, pending: paused(2, 10), exams: { 2: { attempt: 1, done: ["git-1"] } } });
  assert.equal(m.pending["exam:2"].save.attempt, 2);
});

test("deux appareils : même tentative en pause, la plus récente ; grilles terminées réunies", () => {
  assert.equal(merge({ grade: 1, pending: paused(1, 10) }, { grade: 1, pending: paused(1, 20) }).pending["exam:2"].at, 20);
  const m = merge({ grade: 1, exams: { 2: { attempt: 1, done: ["git-1", "poo-1"] } } }, { grade: 1, exams: { 2: { attempt: 1, done: ["poo-1", "sql-1"] } } });
  assert.deepEqual(m.exams[2].done, ["git-1", "poo-1", "sql-1"]);
  assert.deepEqual(merge({ grade: 1, exams: { 2: { attempt: 2, done: [] } } }, { grade: 1, exams: { 2: { attempt: 1, done: ["poo-1"] } } }).exams[2], { attempt: 2, done: [] });
});

test("deux appareils : un examen réussi l'emporte sur la pause et sur le refus", () => {
  const m = merge({ grade: 2 }, { grade: 1, pending: paused(3, 9000), exams: { 2: { attempt: 2, done: ["git-1"] } } });
  assert.equal(m.grade, 2);
  assert.deepEqual(m.pending, {});
  assert.deepEqual(m.exams, {});
});

test("fusion associative avec des examens, et un examen en pause n'est jamais écarté", () => {
  const docs = [
    { grade: 1, pending: paused(1, 90) },
    { grade: 1, exams: { 2: { attempt: 1, done: ["git-1"] } } },
    { grade: 1, pending: paused(2, 5), exams: { 2: { attempt: 1, done: [] } } },
    { grade: 2 },
  ].map(doc);
  for (const a of docs) for (const b of docs) for (const c of docs) assert.equal(canonical(mergeSaves(mergeSaves(a, b), c)), canonical(mergeSaves(a, mergeSaves(b, c))));
  const many = Object.fromEntries(Array.from({ length: 40 }, (_, k) => [`git-${k}`, { at: 1000 + k, save: { x: 1 } }]));
  assert.ok(capPaused({ ...many, ...paused(1, 1) })["exam:2"]);
});

test("une sauvegarde au format 4 se relit : grade gardé, aucun refus", () => {
  const r = parseSaveDoc({ ...emptySave(), schema: 4, grade: 5, exams: undefined });
  assert.equal(r.status, "ok");
  assert.equal(r.save.grade, 5);
  assert.deepEqual(r.save.exams, {});
});
