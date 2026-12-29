import { test } from "node:test";
import assert from "node:assert/strict";
import { ZONES, litZones, shapeOf, zonePath } from "../../src/circuitcore.ts";

test("zones allumées selon les mots trouvés", () => {
  assert.equal(litZones(0, 20), 0);
  assert.equal(litZones(1, 20), 1);
  assert.equal(litZones(10, 20), 4);
  assert.equal(litZones(19, 20), ZONES - 1); // les 8 seulement grille finie
  assert.equal(litZones(20, 20), ZONES);
  assert.equal(litZones(3, 3), ZONES);
});

test("une forme par famille de branche, des tracés stables", () => {
  assert.equal(shapeOf("git"), "curves");
  assert.equal(shapeOf("tests"), "tables");
  assert.equal(shapeOf("spring"), "chips");
  assert.equal(shapeOf("data"), "contours");
  assert.doesNotMatch(zonePath("contours", 3), /NaN/);
  assert.equal(zonePath("curves", 2), zonePath("curves", 2));
  assert.doesNotMatch(zonePath("tables", 7), /NaN/);
});
