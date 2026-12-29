import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";
import { colorAt } from "../../src/branchcolor.ts";

// #186 #193 #194 Les nouvelles branches : couleur validée sur la maquette, ouvertes aux joueurs depuis v1.5.0 (#297)
const branches = JSON.parse(readFileSync(new URL("../../src/branches.json", import.meta.url), "utf8"));

test("Web/API, Sécurité et IaC : couleurs de la maquette, branche feature/<id>, ouvertes", () => {
  const want = { web: "#ff5fae", securite: "#ff4d5e", iac: "#93a4bd" };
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

test("Spring Boot : ouverte aux joueurs, couleur verte, grilles du niveau 1", () => {
  const b = branches.find((t) => t.id === "spring");
  assert.ok(b);
  assert.equal(b.color, "#86c81e");
  assert.equal(b.branch, "feature/spring");
  assert.equal(b.available, true);
  for (const g of ["spring-1", "spring-1-2", "spring-1-3", "spring-1-4", "spring-1-5"]) assert.ok(existsSync(new URL(`../../src/grids/${g}.json`, import.meta.url)), g);
});

test("ML/Data : en préparation, dégradé violet vers menthe", () => {
  const b = branches.find((t) => t.id === "data");
  assert.ok(b);
  assert.deepEqual([b.color, b.color2], ["#9d8cff", "#5ef2d6"]);
  assert.equal(b.branch, "feature/data");
  assert.equal(b.available, false);
  assert.equal(b.preview, true);
});

// #720 Dégradé de deux couleurs : la seconde est optionnelle
const rgb = (hex) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255);
const linear = (c) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4);
const lum = ([r, g, b]) => 0.2126 * r + 0.7152 * g + 0.0722 * b; // composantes linéaires
const contrast = (lin) => (lum(lin) + 0.05) / (lum(rgb("#0d1117").map(linear)) + 0.05);

/** La couleur à `p` comme le navigateur la calcule (color-mix en oklab), en sRGB linéaire. */
function mix(a, b, p) {
  const lab = (hex) => {
    const [r, g, bl] = rgb(hex).map(linear);
    const l = Math.cbrt(0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * bl);
    const m = Math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * bl);
    const s = Math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * bl);
    return [0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s, 1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s, 0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s];
  };
  const x = lab(a), y = lab(b), [L, A, B] = x.map((v, i) => v + (y[i] - v) * p);
  const l = (L + 0.3963377774 * A + 0.2158037573 * B) ** 3, m = (L - 0.1055613458 * A - 0.0638541728 * B) ** 3, s = (L - 0.0894841775 * A - 1.291485548 * B) ** 3;
  return [4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s, -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s, -0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s];
}

function checkPair(t) {
  assert.match(t.color2, /^#[0-9a-f]{6}$/i, t.id);
  assert.notEqual(t.color2.toLowerCase(), t.color.toLowerCase(), t.id);
  for (let i = 0; i <= 10; i++) assert.ok(contrast(mix(t.color, t.color2, i / 10)) >= 4.5, `${t.id} : contraste à ${i * 10} %`);
}

test("deux couleurs : format, contraste de chacune et du mélange, paire à elle", () => {
  checkPair({ id: "data", color: "#9d8cff", color2: "#5ef2d6" });
  assert.throws(() => checkPair({ id: "sombre", color: "#9d8cff", color2: "#30363d" }));
  assert.throws(() => checkPair({ id: "court", color: "#9d8cff", color2: "#fff" }));
  const two = branches.filter((t) => t.color2);
  two.forEach(checkPair);
  const pairs = two.map((t) => [t.color, t.color2].map((c) => c.toLowerCase()).sort().join());
  assert.equal(new Set(pairs).size, pairs.length);
});

test("colorAt : une couleur reste unie, deux se mélangent en oklab", () => {
  assert.equal(colorAt({ color: "#ff7a33" }, 0.5), "#ff7a33");
  assert.equal(colorAt({ color: "#9d8cff", color2: "#5ef2d6" }, 0.5), "color-mix(in oklab, #9d8cff, #5ef2d6 50%)");
});
