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
