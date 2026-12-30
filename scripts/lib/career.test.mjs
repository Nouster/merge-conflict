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

const cnt = (found, total = 3628) => ({ found, total });

const AT = [5, 50, 120, 210, 330, 500, 730, 1010, 1350, 1740, 2180, 2660, 3140];

test("#659 13 grades, seuils validés pour le catalogue actuel", () => {
  assert.equal(c.GRADE_DEFS.length, 13);
  assert.deepEqual(c.thresholds(c.SCALED_FOR), AT);
});

test("#633 les seuils suivent la taille du catalogue, jamais sous le minimum", () => {
  assert.deepEqual(c.thresholds(1400), AT);
  assert.deepEqual(c.thresholds(c.SCALED_FOR * 2), [5, 100, 240, 420, 660, 1000, 1460, 2020, 2700, 3480, 4360, 5320, 6280]);
  for (let total = 0; total <= 8000; total += 10) {
    const th = c.thresholds(total);
    for (let i = 1; i < th.length; i++) assert.ok(th[i] > th[i - 1], `${total} notions : ${th}`);
    th.forEach((t, i) => assert.ok(t >= AT[i]));
    if (total >= c.SCALED_FOR) assert.ok(th[12] < total, `Core maintainer ne demande pas tout le catalogue de ${total}`);
  }
});

test("grade selon les notions débloquées", () => {
  assert.equal(c.gradeIndex(cnt(0)), -1);
  assert.equal(c.gradeIndex(cnt(4)), -1);
  AT.forEach((t, i) => {
    assert.equal(c.gradeIndex(cnt(t)), i);
    assert.equal(c.gradeIndex(cnt(t - 1)), i - 1);
  });
  assert.equal(c.gradeIndex(cnt(5, 0)), -1);
});

test("semver : majeur = rang, mineur = dizaines depuis le grade, patch = unités", () => {
  assert.equal(c.versionText(c.version(2, cnt(143))), "v3.2.3");
  assert.equal(c.versionText(c.version(2, cnt(152))), "v3.3.2");
  assert.equal(c.versionText(c.version(3, cnt(210))), "v4.0.0");
  assert.equal(c.versionText(c.version(-1, cnt(3))), "v0.0.3");
  assert.equal(c.versionText(c.version(0, cnt(5))), "v1.0.0");
});

test("grade conservé au-dessus de ce que donnent les notions : version sans nombre négatif", () => {
  assert.equal(c.versionText(c.version(5, cnt(40))), "v6.0.0");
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

test("ligne de carrière : le grade plus la part vers le suivant", () => {
  assert.equal(c.linePosition(-1, { done: 2, total: 5 }), 0.4);
  assert.equal(c.linePosition(2, { done: 55, total: 110 }), 2.5);
  assert.equal(c.linePosition(2, { done: 110, total: 110 }), 3); // seuil atteint : la ligne touche le losange suivant
  assert.equal(c.linePosition(c.LAST, null), c.LAST);
});
