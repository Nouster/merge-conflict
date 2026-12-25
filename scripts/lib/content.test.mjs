import { test } from "node:test";
import assert from "node:assert/strict";
import { mkdirSync, mkdtempSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { gridId, MAX_APPEARANCES, readContentGrids, repeatErrors, codeOnlyErrors, slotErrors } from "./content.mjs";
import { gridWords, parseFiche, sectionsOf, validateAllFiches, validateFiche } from "./fiches.mjs";

// #260 Plusieurs grilles par niveau : lecture de l'arbre de contenu, identifiants, répétitions

const word = (answer) => ({ answer, clue: `définition de ${answer}`, fact: "fait" });
const grid = (answers, extra = {}) => ({ title: "titre", mystery: { answer: "MYSTERE", clue: "c", fact: "f" }, words: answers.map(word), ...extra });

function tree(files) {
  const root = mkdtempSync(join(tmpdir(), "mc-content-"));
  mkdirSync(join(root, "content", "fiches"), { recursive: true });
  for (const [rel, data] of Object.entries(files)) {
    mkdirSync(join(root, "content", rel, ".."), { recursive: true });
    writeFileSync(join(root, "content", rel), JSON.stringify(data));
  }
  return root;
}

test("identifiants : la grille 1 garde <thème>-<niveau>, les suivantes ajoutent -<K>", () => {
  assert.equal(gridId("poo", 1), "poo-1");
  assert.equal(gridId("poo", 1, 1), "poo-1");
  assert.equal(gridId("poo", 1, 2), "poo-1-2");
  assert.equal(gridId("sql", 3, 5), "sql-3-5");
});

test("lecture : niveau-N.json est la grille 1, niveau-N/grille-K.json les suivantes, dans l'ordre", () => {
  const root = tree({
    "poo/niveau-1.json": grid(["CLASSE"], { theme: "poo", level: 1 }),
    "poo/niveau-1/grille-2.json": grid(["OBJET"]),
    "poo/niveau-1/grille-10.json": grid(["TYPE"]),
    "poo/niveau-1/grille-3.json": grid(["INT"]),
    "poo/niveau-2.json": grid(["HERITAGE"]),
    "sql/niveau-1.json": grid(["SELECT"]),
  });
  const g = readContentGrids(root);
  assert.deepEqual(g.map((x) => x.id), ["poo-1", "poo-1-2", "poo-1-3", "poo-1-10", "poo-2", "sql-1"]);
  assert.deepEqual(g.map((x) => x.grid), [1, 2, 3, 10, 1, 1]);
  assert.ok(g.every((x) => x.errors.length === 0));
  // le thème et le niveau viennent du dossier et du nom de fichier, pas du contenu
  assert.equal(g[1].src.theme, "poo");
  assert.equal(g[1].src.level, 1);
});

test("lecture : les noms ou numéros incohérents sont signalés", () => {
  const root = tree({
    "poo/niveau-1.json": grid(["A"]),
    "poo/niveau-1/grille-1.json": grid(["B"]),
    "poo/niveau-1/grille-x.json": grid(["C"]),
    "poo/niveau-2/grille-2.json": grid(["D"], { level: 3, grid: 4 }),
    "poo/essai.json": grid(["E"]),
  });
  const byRel = Object.fromEntries(readContentGrids(root).map((g) => [g.rel, g.errors.join(" | ")]));
  assert.match(byRel["poo/niveau-1/grille-1.json"], /grille 1 en double/);
  assert.match(byRel["poo/niveau-1/grille-x.json"], /grille-K\.json/);
  assert.match(byRel["poo/niveau-2/grille-2.json"], /level 3 ≠ niveau du fichier \(2\)/);
  assert.match(byRel["poo/niveau-2/grille-2.json"], /grid 4 ≠ numéro du fichier \(2\)/);
  assert.match(byRel["poo/essai.json"], /niveau-N\.json/);
  assert.equal(byRel["poo/niveau-1.json"], "");
});

test("un mot peut figurer dans plusieurs grilles d'une branche, jusqu'à 3 fois", () => {
  const root = tree({
    "poo/niveau-1.json": grid(["CLASSE", "OBJET"]),
    "poo/niveau-1/grille-2.json": grid(["TYPE", "CLASSE"]),
    "poo/niveau-1/grille-3.json": grid(["INT", "OBJET"]),
    "poo/niveau-1/grille-4.json": grid(["CLASSE"]),
  });
  assert.deepEqual(repeatErrors(readContentGrids(root)), []);
  assert.equal(MAX_APPEARANCES, 3);
});

test("répétitions : un mot en double dans une grille, ou plus de 3 fois dans une branche, est refusé", () => {
  const root = tree({
    "poo/niveau-1.json": grid(["CLASSE", "CLASSE"]),
    "poo/niveau-1/grille-2.json": grid(["CLASSE"]),
    "poo/niveau-1/grille-3.json": grid(["CLASSE"]),
    "poo/niveau-1/grille-4.json": grid(["CLASSE"]),
    "sql/niveau-1.json": grid(["CLASSE"]), // une autre branche ne compte pas
  });
  const errs = repeatErrors(readContentGrids(root));
  assert.equal(errs.length, 2);
  assert.match(errs[0], /poo-1 : « CLASSE » deux fois dans la même grille/);
  assert.match(errs[1], /poo : « CLASSE » dans 5 grilles/);
});

test("fiche d'un mot vu dans plusieurs grilles : niveau de sa première apparition", () => {
  const root = tree({});
  mkdirSync(join(root, "src", "grids"), { recursive: true });
  const g = (id, theme, level, answers) => writeFileSync(join(root, "src", "grids", `${id}.json`), JSON.stringify({ id, theme, level, mystery: { answer: "FIN" }, words: answers.map((a) => ({ answer: a })) }));
  g("poo-2", "poo", 2, ["HERITAGE", "CLASSE"]); // CLASSE révisée au niveau 2
  g("poo-1", "poo", 1, ["CLASSE"]);
  g("poo-1-2", "poo", 1, ["OBJET", "CLASSE"]);
  const poo = gridWords(root).get("poo");
  assert.equal(poo.get("CLASSE"), 1);
  assert.equal(poo.get("HERITAGE"), 2);
  assert.equal(poo.get("OBJET"), 1);
});

// #526 Contenu par langue : le français à la racine, les autres langues dans content/<langue>/
test("langues : chaque langue a ses grilles, et une grille anglaise a son emplacement en français", () => {
  const root = tree({
    "git/niveau-1.json": grid(["BRANCHE"]),
    "en/git/niveau-1.json": grid(["BRANCH"], { theme: "git" }),
    "en/git/niveau-1/grille-2.json": grid(["TAG"]),
  });
  const fr = readContentGrids(root), en = readContentGrids(root, "en");
  assert.deepEqual(fr.map((g) => g.id), ["git-1"], "le dossier en/ n'est pas une branche");
  assert.deepEqual(en.map((g) => [g.id, g.theme, g.errors.length]), [["en-git-1", "git", 0], ["en-git-1-2", "git", 0]]);
  assert.deepEqual(slotErrors(en, fr), ["en-git-1-2 : pas de grille française « git-1-2 » à cet emplacement"]);
  assert.deepEqual(readContentGrids(tree({}), "en"), []);
});

const card = (mot, extra = "") => `---
mot: ${mot}
${extra}titre: ${mot}
niveau: 1
voir_aussi: []
docs:
  - { titre: Doc, url: https://example.org/ }
defis:
  - { affirmation: "a", reponse: vrai, explication: "b", phrase: "Text." }
  - { affirmation: "c", reponse: faux, explication: "d", phrase: "Text." }
---

## Definition

Text.

## Analogy

Text.

## In practice

\`\`\`bash
git status
\`\`\`

## Common pitfalls

Text.

## Key takeaways

Text.
`;

test("langues : une fiche anglaise a ses propres titres et l'identifiant de sa notion", () => {
  const base = new Set(["BRANCHE"]);
  const run = (text, lang = "en") => validateFiche(parseFiche(text), { words: new Map([["BRANCH", 1]]), lang, base });
  assert.deepEqual(run(card("BRANCH", "notion: BRANCHE\n")), []);
  assert.deepEqual(run(card("BRANCH", "notion: BRANCH\n")), [], "une notion qui n'existe pas en français");
  assert.match(run(card("BRANCH")).join(), /notion manquante/);
  assert.match(run(card("BRANCH", "notion: DEPOT\n")).join(), /aucune fiche française/);
  assert.match(run(card("BRANCH", "notion: BRANCHE\n"), "fr").join(), /inutile en français/);
  assert.deepEqual(sectionsOf(["En pratique"]), ["Définition", "Analogie", "En pratique", "Pièges courants", "À retenir"]);
});

test("langues : deux fiches ne prennent pas la même notion, et une langue fermée ne bloque pas la CI", () => {
  const root = tree({});
  const put = (path, text) => (mkdirSync(join(root, path, ".."), { recursive: true }), writeFileSync(join(root, path), text));
  put("src/branches.json", JSON.stringify([{ id: "git", available: true }]));
  put("src/grids/en/en-git-1.json", JSON.stringify({ id: "en-git-1", theme: "git", level: 1, mystery: { answer: "MERGE" }, words: [{ answer: "BRANCH" }, { answer: "FORK" }] }));
  put("content/fiches/git/branche.md", "");
  put("content/en/fiches/git/branch.md", card("BRANCH", "notion: BRANCHE\n"));
  put("content/en/fiches/git/fork.md", card("FORK", "notion: BRANCHE\n"));
  const { errors, warnings, count } = validateAllFiches(root, { strict: true, lang: "en" });
  assert.deepEqual(errors, ["content/en/fiches/git/fork.md : notion « BRANCHE » déjà prise par branch.md"]);
  assert.deepEqual(warnings, ["fiche manquante : content/en/fiches/git/merge.md"]);
  assert.equal(count, 2);
});

test("#555 au niveau en code seul : un extrait avec ___, 4 lignes de 38 caractères au plus", () => {
  const grid = (clue, level = 3) => [{ id: "git-3", theme: "git", level, src: { words: [{ answer: "DIFF", clue, alt: ["`git ___`"] }] } }];
  assert.deepEqual(codeOnlyErrors(grid("`git ___ --staged`")), []);
  assert.deepEqual(codeOnlyErrors(grid("Comparer deux états.", 2)), []);
  for (const bad of ["Comparer : `git ___`.", "`git diff`", "`___\n1\n2\n3\n4`", `\`___ ${"x".repeat(36)}\``]) assert.equal(codeOnlyErrors(grid(bad)).length, 1, bad);
});
