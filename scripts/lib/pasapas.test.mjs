import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";
import { parseFiche, pasAPasErrors } from "./fiches.mjs";
import { layout, nextStep, parseRef, prevStep, stepView } from "../../src/pasapascore.ts";

// #214 Pas à pas : modèle graphe git nourri par la fiche

const P = {
  commits: [
    { id: "a1", msg: "init" },
    { id: "b2", msg: "panier" },
    { id: "c3", msg: "TTC", voie: 1, parents: ["b2"] },
    { id: "d4", msg: "Merge", type: "fusion", parents: ["b2", "c3"] },
  ],
  modes: [
    { nom: "un", etapes: [{ legende: "1", caches: ["c3", "d4"], refs: ["main@b2"] }, { legende: "2", fantomes: ["c3"], refs: ["main@d4", "origin/main@b2", "!refusé@b2"] }, { legende: "3" }] },
    { nom: "deux", etapes: [{ legende: "x" }, { legende: "y" }, { legende: "z" }] },
  ],
};

test("validateur : données correctes, et pas d'erreur sans pas à pas", () => {
  assert.deepEqual(pasAPasErrors(P), []);
  assert.deepEqual(pasAPasErrors(undefined), []);
});

test("validateur : 3 étapes, ids connus, refs nom@commit, nom des modes en bascule", () => {
  const bad = structuredClone(P);
  bad.modes[0].etapes.pop();
  bad.modes[1].nom = "";
  bad.modes[0].etapes[0].refs = ["main", "main@zz"];
  bad.commits[2].parents = ["zz"];
  bad.commits[3].msg = "un message bien trop long";
  const e = pasAPasErrors(bad).join("\n");
  assert.match(e, /exactement 3 étapes/);
  assert.match(e, /nom de la bascule/);
  assert.match(e, /ref « main » au format/);
  assert.match(e, /ref « main@zz », commit inconnu/);
  assert.match(e, /parent « zz » inconnu/);
  assert.match(e, /msg de 1 à 12/);
  assert.match(pasAPasErrors({ commits: P.commits, modes: [] }).join(), /1 ou 2 modes/);
  const crowded = structuredClone(P);
  crowded.modes[0].etapes[2].refs = ["a@b2", "b@b2", "c@b2"];
  assert.match(pasAPasErrors(crowded).join(), /2 étiquettes au plus sur b2/);
});

test("disposition : colonnes dans l'ordre, parent par défaut sur la même voie, 2 voies", () => {
  const { nodes, edges, voies } = layout(P);
  assert.equal(voies, 2);
  assert.deepEqual(nodes.map((n) => [n.id, n.col, n.voie]), [["a1", 0, 0], ["b2", 1, 0], ["c3", 2, 1], ["d4", 3, 0]]);
  assert.deepEqual(edges, [{ from: "a1", to: "b2" }, { from: "b2", to: "c3" }, { from: "b2", to: "d4" }, { from: "c3", to: "d4" }]);
});

test("étiquettes : locale, distante, alerte", () => {
  assert.deepEqual(parseRef("main@c3"), { nom: "main", on: "c3", kind: "local" });
  assert.deepEqual(parseRef("origin/main@c3"), { nom: "origin/main", on: "c3", kind: "remote" });
  assert.deepEqual(parseRef("!push refusé@b2"), { nom: "push refusé", on: "b2", kind: "ko" });
});

test("étape : commits cachés ou fantômes, liens qui suivent, étiquettes par commit", () => {
  const v0 = stepView(P, 0, 0);
  assert.equal(v0.nodes.c3, "hide");
  assert.equal(v0.edges.find((e) => e.to === "c3").state, "hide");
  assert.deepEqual(v0.refs, { b2: [{ nom: "main", kind: "local" }] });
  const v1 = stepView(P, 0, 1);
  assert.equal(v1.nodes.c3, "ghost");
  assert.equal(v1.edges.find((e) => e.from === "c3").state, "ghost");
  assert.equal(v1.refs.b2.length, 2);
  assert.equal(stepView(P, 1, 2).legende, "z");
});

test("navigation : ▶ puis rejouer, ◀ s'arrête au début", () => {
  assert.equal(nextStep(0, 3), 1);
  assert.equal(nextStep(2, 3), 0);
  assert.equal(prevStep(0), 0);
  assert.equal(prevStep(2), 1);
});

test("contenu : revert et reset ont la bascule revert ⇄ reset --hard", () => {
  const dir = join(import.meta.dirname, "..", "..", "content", "fiches", "git");
  for (const f of ["revert.md", "reset.md"]) {
    const { meta } = parseFiche(readFileSync(join(dir, f), "utf8"));
    assert.deepEqual(meta.pas_a_pas.modes.map((m) => m.nom).sort(), ["reset --hard", "revert"]);
  }
  const withPap = readdirSync(dir).filter((f) => parseFiche(readFileSync(join(dir, f), "utf8")).meta.pas_a_pas);
  assert.ok(withPap.length >= 8);
});
