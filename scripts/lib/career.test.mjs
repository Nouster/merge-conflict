import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, writeFileSync, mkdtempSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { execFileSync } from "node:child_process";

// careercore.ts est du TypeScript sans import : on le transpile à la volée.
const dir = mkdtempSync(join(tmpdir(), "career-"));
const src = readFileSync("src/careercore.ts", "utf8");
const ts = (await import("typescript")).default;
const js = ts.transpileModule(src, { compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 } }).outputText;
writeFileSync(join(dir, "careercore.mjs"), js);
const c = await import(join(dir, "careercore.mjs"));

const cnt = (found, mastered = found, total = 1400) => ({ found, mastered, total });

test("13 grades, seuils croissants, dernier = toutes les notions", () => {
  assert.equal(c.GRADE_DEFS.length, 13);
  const th = c.thresholds(1400);
  for (let i = 1; i < th.length; i++) assert.ok(th[i] > th[i - 1]);
  assert.equal(th[12], 1400);
  assert.deepEqual(th.slice(0, 5), [5, 25, 60, 110, 180]);
});

test("Core maintainer ne passe jamais avant CTO même si le catalogue est petit", () => {
  assert.equal(c.thresholds(300)[12], 1251);
  assert.equal(c.gradeIndex(cnt(300, 300, 300)), 5);
});

test("grade selon les notions", () => {
  assert.equal(c.gradeIndex(cnt(0)), -1);
  assert.equal(c.gradeIndex(cnt(4)), -1);
  assert.equal(c.gradeIndex(cnt(5)), 0);
  assert.equal(c.gradeIndex(cnt(25)), 1);
  assert.equal(c.gradeIndex(cnt(1400)), 12);
  assert.equal(c.gradeIndex(cnt(1250, 1250)), 11);
});

test("jusqu'à Junior les découvertes comptent, ensuite seulement les maîtrisées", () => {
  assert.equal(c.gradeIndex(cnt(60, 10)), 2);
  assert.equal(c.gradeIndex(cnt(110, 50)), 2);
  assert.equal(c.gradeIndex(cnt(110, 110)), 3);
});

test("semver : majeur = rang, mineur = dizaines depuis le grade, patch = unités", () => {
  assert.equal(c.versionText(c.version(2, cnt(83))), "v3.2.3");
  assert.equal(c.versionText(c.version(2, cnt(92))), "v3.3.2");
  assert.equal(c.versionText(c.version(3, cnt(110))), "v4.0.0");
  assert.equal(c.versionText(c.version(-1, cnt(3))), "v0.0.3");
  assert.equal(c.versionText(c.version(0, cnt(5))), "v1.0.0");
});

test("grade conservé au-dessus de ce que donnent les notions : version sans nombre négatif", () => {
  assert.equal(c.versionText(c.version(5, cnt(40, 40))), "v6.0.0");
});

test("anciens grades : même nom dans l'échelle à 13, personne ne descend", () => {
  assert.equal(c.legacyGrade(-1), -1);
  assert.equal(c.GRADE_DEFS[c.legacyGrade(0)].name, "Stagiaire");
  assert.equal(c.GRADE_DEFS[c.legacyGrade(1)].name, "Junior");
  assert.equal(c.GRADE_DEFS[c.legacyGrade(2)].name, "Développeur·se");
  assert.equal(c.GRADE_DEFS[c.legacyGrade(3)].name, "Confirmé·e");
  assert.equal(c.GRADE_DEFS[c.legacyGrade(4)].name, "Senior");
  assert.equal(c.GRADE_DEFS[c.legacyGrade(5)].name, "Tech lead");
  assert.equal(c.GRADE_DEFS[c.legacyGrade(6)].name, "Architecte");
});

test("maîtrisé : trouvé seul ou résultat inconnu ; pas avec jeton ni révélé", () => {
  assert.equal(c.isMastered("solo"), true);
  assert.equal(c.isMastered(null), true);
  assert.equal(c.isMastered(undefined), true);
  assert.equal(c.isMastered("token"), false);
  assert.equal(c.isMastered("revealed"), false);
});

test("ligne de carrière : le grade plus la part vers le suivant", () => {
  assert.equal(c.linePosition(-1, { done: 2, total: 5 }), 0.4);
  assert.equal(c.linePosition(2, { done: 55, total: 110 }), 2.5);
  assert.equal(c.linePosition(2, { done: 110, total: 110 }), 3); // seuil atteint : la ligne touche le losange suivant
  assert.equal(c.linePosition(c.LAST, null), c.LAST);
});
