import { test } from "node:test";
import assert from "node:assert/strict";
import { buttonLines, compareButtons } from "./buttons.mjs";

test("#561 repère les boutons créés hors du composant", () => {
  const src = [
    'h("button", {}, "a");',
    "h(",
    '  "button",',
    "  {},",
    ");",
    'document.createElement("button");',
    "el.innerHTML = `<button type=button>x</button>`;",
    'h("div", { role: "button" });',
    'h("a", {',
    '  class: "btn primary", href: "#/" });',
  ].join("\n");
  assert.deepEqual(buttonLines(src), [1, 2, 6, 7, 8, 9]);
});

test("#561 ignore le composant, les commentaires, les liens simples et les exceptions justifiées", () => {
  assert.deepEqual(buttonLines('button({ model: "quiet", text: "Plus tard" });'), []);
  assert.deepEqual(buttonLines('// h("button") : avant\nh("a", { class: "lien" }); h("i", { class: "btn" });'), []);
  assert.deepEqual(buttonLines('// hors-modele: onglet\nh("button", {});\nh("button", {}); // hors-modele: puce'), []);
  assert.deepEqual(buttonLines('// hors-modele:\nh("button", {});'), [2], "sans raison, pas d'exception");
});

test("#561 le cliquet voit les ajouts et les retraits", () => {
  assert.deepEqual(compareButtons({ a: 2, c: 1 }, { a: 1, b: 1, c: 1 }), {
    added: [{ file: "a", now: 2, before: 1 }],
    removed: [{ file: "b", now: 0, before: 1 }],
  });
});
