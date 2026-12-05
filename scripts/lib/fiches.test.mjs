// Tests du validateur de fiches : node --test scripts/
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { parseFiche, validateFiche } from "./fiches.mjs";

const words = new Map([["HERITAGE", 1], ["SUPER", 3], ["COMPOSITION", 2]]);
const ok = readFileSync(new URL("../../content/fiches/poo/heritage.md", import.meta.url), "utf8")
  .replace(/voir_aussi: \[.*\]/, "voir_aussi: [SUPER, COMPOSITION]");
const check = (text, file = "heritage.md") => validateFiche(parseFiche(text), { file, words });
const has = (errors, part) => assert.ok(errors.some((e) => e.includes(part)), `attendu : « ${part} » dans ${JSON.stringify(errors)}`);

test("la fiche d'exemple est valide", () => {
  assert.deepEqual(check(ok), []);
});

test("en-tête manquant", () => has(check("## Définition\n\ntexte"), "en-tête YAML manquant"));
test("mot inconnu", () => has(check(ok.replace("mot: HERITAGE", "mot: CLASSE"), "classe.md"), "absent des grilles"));
test("mauvais niveau", () => has(check(ok.replace("niveau: 1", "niveau: 2")), "niveau 2"));
test("nom de fichier incohérent", () => has(check(ok, "autre.md"), "heritage.md"));
test("voir aussi inconnu", () => has(check(ok.replace("[SUPER, COMPOSITION]", "[SUPER, FOO]")), "« FOO »"));
test("voir aussi vers soi-même", () => has(check(ok.replace("[SUPER, COMPOSITION]", "[HERITAGE]")), "elle-même"));
test("lien de doc non https", () => has(check(ok.replace("https://docs.oracle.com/javase/tutorial/java/IandI/subclasses.html", "http://exemple.com")), "https://"));
test("section manquante", () => has(check(ok.replace("## Analogie", "## Autre")), "sections attendues"));
test("section vide", () => has(check(ok.replace(/## À retenir[\s\S]*$/, "## À retenir\n\n")), "« À retenir » vide"));
test("exemple Java obligatoire", () => has(check(ok.replace("```java", "```js")), "```java"));
