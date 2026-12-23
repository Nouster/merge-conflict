import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { octicon } from "../../src/octicons.ts";

// #254 Menus du profil : des Octicons, jamais de caractères Unicode (☺ ⚙ deviennent des emoji sur iPhone)
const src = (f) => readFileSync(new URL(`../../src/${f}`, import.meta.url), "utf8");

test("chaque entrée de menu (accueil et partie) a une icône Octicons", () => {
  const icons = [...`${src("appbar.ts")}\n${src("game.ts")}`.matchAll(/\bicon: "([^"]+)"/g)].map((m) => m[1]);
  assert.deepEqual(icons, ["question", "cloud", "person", "tag", "graph", "bar-chart", "cards", "gear", "note", "person", "cards", "history", "sign-out"]);
  for (const name of icons) {
    const svg = octicon(name);
    assert.match(svg, /^<svg viewBox="0 0 16 16" aria-hidden="true" focusable="false"><path fill="currentColor" d="[^"]{20,}"\/><\/svg>$/, name);
    assert.doesNotMatch(svg, /undefined/, name);
  }
});

test("plus aucun glyphe Unicode comme icône de menu", () => {
  for (const f of ["appbar.ts", "game.ts"]) assert.doesNotMatch(src(f), /\bicon: "[^\x00-\x7F]+"/, f);
});
