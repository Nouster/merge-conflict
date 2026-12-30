// Tests du validateur de fiches : node --test scripts/
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { parseFiche, validateFiche } from "./fiches.mjs";

const words = new Map([["INHERITANCE", 1], ["SUPER", 3], ["COMPOSITION", 2]]);
const ok = readFileSync(new URL("../../content/fiches/poo/inheritance.md", import.meta.url), "utf8")
  .replace(/voir_aussi: \[.*\]/, "voir_aussi: [SUPER, COMPOSITION]");
const check = (text, file = "inheritance.md") => validateFiche(parseFiche(text), { file, words });
const has = (errors, part) => assert.ok(errors.some((e) => e.includes(part)), `attendu : « ${part} » dans ${JSON.stringify(errors)}`);

test("la fiche d'exemple est valide", () => {
  assert.deepEqual(check(ok), []);
});

test("en-tête manquant", () => has(check("## Définition\n\ntexte"), "en-tête YAML manquant"));
test("mot inconnu", () => has(check(ok.replace("mot: INHERITANCE", "mot: CLASSE"), "classe.md"), "absent des grilles"));
test("mauvais niveau", () => has(check(ok.replace("niveau: 1", "niveau: 2")), "niveau 2"));
test("nom de fichier incohérent", () => has(check(ok, "autre.md"), "inheritance.md"));
test("voir aussi inconnu", () => has(check(ok.replace("[SUPER, COMPOSITION]", "[SUPER, FOO]")), "« FOO »"));
test("voir aussi vers soi-même", () => has(check(ok.replace("[SUPER, COMPOSITION]", "[INHERITANCE]")), "elle-même"));
test("lien de doc non https", () => has(check(ok.replace("https://docs.oracle.com/javase/tutorial/java/IandI/subclasses.html", "http://exemple.com")), "https://"));
test("section manquante", () => has(check(ok.replace("## Analogie", "## Autre")), "sections attendues"));
test("section vide", () => has(check(ok.replace(/## À retenir[\s\S]*$/, "## À retenir\n\n")), "« À retenir » vide"));
test("exemple Java obligatoire", () => has(check(ok.replace("```java", "```js")), "```java"));

// #31 Branches pas encore ouvertes : contenu mergé sans bloquer la CI ni être exigé
// #260 NULL, NO, ON, OFF non guillemetés dans voir_aussi : YAML les lit comme null ou booléen
test("#260 voir_aussi : NULL non guillemeté donne un message clair, entre guillemets il est accepté", () => {
  const words2 = new Map([...words, ["NULL", 1]]);
  const run = (v) => validateFiche(parseFiche(ok.replace("voir_aussi: [SUPER, COMPOSITION]", `voir_aussi: [${v}]`)), { file: "inheritance.md", words: words2 });
  has(run("SUPER, NULL"), "entre guillemets");
  has(run("SUPER, NO"), "n'est pas un mot");
  assert.deepEqual(run('SUPER, "NULL"'), []);
});

import { mkdtempSync, mkdirSync, writeFileSync as write } from "node:fs";
import { tmpdir } from "node:os";
import { join as j } from "node:path";
import { openThemes, validateAllFiches } from "./fiches.mjs";

function fakeRoot() {
  const root = mkdtempSync(j(tmpdir(), "mc-"));
  mkdirSync(j(root, "src", "grids"), { recursive: true });
  write(j(root, "src", "branches.json"), JSON.stringify([{ id: "poo", available: true }, { id: "git", available: false }]));
  for (const theme of ["poo", "git"])
    write(j(root, "src", "grids", `${theme}-1.json`), JSON.stringify({ theme, level: 1, words: [{ answer: "MOT" }], mystery: { answer: "MYSTERE" } }));
  return root;
}

test("seules les branches « available » sont ouvertes", () => {
  assert.deepEqual([...openThemes(fakeRoot())], ["poo"]);
});

test("mode strict : fiche manquante = erreur pour une branche ouverte, avertissement sinon", () => {
  const { errors, warnings } = validateAllFiches(fakeRoot(), { strict: true });
  assert.ok(errors.some((e) => e.includes("content/fiches/poo/mot.md")));
  assert.ok(!errors.some((e) => e.includes("/git/")));
  assert.ok(warnings.some((e) => e.includes("content/fiches/git/mot.md")));
});

import { codeBlocks } from "./fiches.mjs";
const pratique = (code) => `---
mot: MOT
titre: Mot
niveau: 1
voir_aussi: []
docs:
  - titre: Doc
    url: https://example.org/
defis:
  - { affirmation: "Oui ?", reponse: vrai, explication: "Oui.", phrase: "Texte." }
  - { affirmation: "Non ?", reponse: faux, explication: "Non.", phrase: "Texte." }
---

## Définition

Texte.

## Analogie

Texte.

## En pratique

${code}

## Pièges courants

- Piège.

## À retenir

- Point.
`;
test("#30 « En pratique » accepte un exemple SQL, shell, YAML ou Dockerfile", () => {
  const words = new Map([["MOT", 1]]);
  for (const lang of ["sql", "bash", "yaml", "dockerfile", "http", "json", "html", "javascript", "ini", "hcl"]) {
    const f = parseFiche(pratique("```" + lang + "\nx\n```"));
    assert.deepEqual(validateFiche(f, { file: "mot.md", words }), []);
    assert.equal(codeBlocks(f.sections)[0].lang, lang);
  }
});
test("#30 « En pratique » sans bloc de code, ou dans un langage inconnu, est refusé", () => {
  const words = new Map([["MOT", 1]]);
  assert.ok(validateFiche(parseFiche(pratique("Rien.")), { file: "mot.md", words }).some((e) => e.includes("au moins un bloc")));
  assert.ok(validateFiche(parseFiche(pratique("```cobol\nx\n```")), { file: "mot.md", words }).some((e) => e.includes("cobol")));
});

// #214 Vrai ou faux : 2 défis par fiche, un vrai et un faux, phrase copiée de la fiche
test("#214 défis : la fiche d'exemple a ses deux affirmations", () => assert.deepEqual(check(ok), []));
test("#214 défis manquants ou en trop", () => {
  has(check(ok.replace(/defis:[\s\S]*?\n---/, "---")), "exactement 2");
  const one = ok.replace(/(defis:\n  - [\s\S]*?)\n  - [\s\S]*?\n---/, "$1\n---");
  has(check(one), "exactement 2");
});
test("#214 défis : un vrai et un faux, champs remplis", () => {
  has(check(ok.replace("reponse: faux", "reponse: vrai")), "une affirmation vraie et une fausse");
  has(check(ok.replace("reponse: faux", "reponse: peut-être")), "vrai ou faux");
  has(check(ok.replace('explication: "Même sans `extends`."', 'explication: ""')), "« explication » manquant");
});
test("#214 défis : la phrase doit être copiée telle quelle de la fiche", () => {
  has(check(ok.replace('phrase: "Toutes les classes héritent', 'phrase: "Toutes les classes Java héritent')), "phrase introuvable");
});

test("#719 un bloc ```python est un exemple accepté", () => {
  const card = ok.replace("## En Java", "## En pratique").replace(/```java\n[\s\S]*?\n```/, "```python\nfrom sklearn.tree import DecisionTreeClassifier\n```");
  assert.deepEqual(check(card), []);
});
