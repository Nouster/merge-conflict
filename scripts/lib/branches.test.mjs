import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";

// #186 #193 #194 Les nouvelles branches : couleur validée sur la maquette, ouvertes aux joueurs depuis v1.5.0 (#297)
const branches = JSON.parse(readFileSync(new URL("../../src/branches.json", import.meta.url), "utf8"));

test("Web/API, Sécurité et IaC : couleurs de la maquette, branche feature/<id>, ouvertes", () => {
  const want = { web: "#f778ba", securite: "#ffa657", iac: "#a2d955" };
  for (const [id, color] of Object.entries(want)) {
    const b = branches.find((t) => t.id === id);
    assert.ok(b, id);
    assert.equal(b.color, color);
    assert.equal(b.branch, `feature/${id}`);
    assert.equal(b.available, true, `${id} ouverte aux joueurs`);
    for (const n of [1, 2, 3]) assert.ok(existsSync(new URL(`../../src/grids/${id}-${n}.json`, import.meta.url)), `${id}-${n}`);
  }
});

test("chaque branche a une couleur à elle et un identifiant unique", () => {
  const colors = branches.map((t) => t.color.toLowerCase());
  assert.equal(new Set(colors).size, colors.length);
  assert.equal(new Set(branches.map((t) => t.id)).size, branches.length);
  for (const t of branches) assert.match(t.color, /^#[0-9a-f]{6}$/i);
});

test("Spring Boot : branche en préparation (develop seulement), couleur verte, grilles du niveau 1", () => {
  const b = branches.find((t) => t.id === "spring");
  assert.ok(b);
  assert.equal(b.color, "#6db33f");
  assert.equal(b.branch, "feature/spring");
  assert.equal(b.available, false);
  assert.equal(b.preview, true);
  for (const g of ["spring-1", "spring-1-2", "spring-1-3", "spring-1-4", "spring-1-5"]) assert.ok(existsSync(new URL(`../../src/grids/${g}.json`, import.meta.url)), g);
});
