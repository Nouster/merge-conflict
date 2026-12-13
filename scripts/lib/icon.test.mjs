import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { Resvg } from "@resvg/resvg-js";
import { ICON_FILES, SPLASH_SCREENS, iconSvg, pngSize, splashSvg } from "./icon.mjs";

// #115 Icône de l'app
const dir = join(import.meta.dirname, "..", "..", "public", "icons");

test("chaque icône existe, à la bonne taille", () => {
  for (const { file, size } of ICON_FILES) assert.deepEqual(pngSize(readFileSync(join(dir, file))), { width: size, height: size }, file);
});

test("les icônes livrées correspondent au dessin (npm run icons après un changement)", () => {
  for (const { file, size, kind } of ICON_FILES) {
    const fresh = new Resvg(iconSvg(kind), { fitTo: { mode: "width", value: size } }).render().asPng();
    assert.ok(fresh.equals(readFileSync(join(dir, file))), `${file} n'est pas à jour : lance npm run icons`);
  }
  assert.equal(readFileSync(join(dir, "icon.svg"), "utf8").trim(), iconSvg("any"));
});

test("les trois variantes : coins arrondis, carré plein, version maskable réduite", () => {
  assert.match(iconSvg("any"), /<rect width="512" height="512" rx="112"/);
  assert.doesNotMatch(iconSvg("full"), /<rect width="512" height="512" rx=/);
  assert.match(iconSvg("maskable"), /scale\(0\.7\)/);
});

test("écran de lancement : fond du jeu, icône centrée", () => {
  const svg = splashSvg(1170, 2532);
  assert.match(svg, /viewBox="0 0 1170 2532"/);
  assert.match(svg, /fill="#0d1117"/);
});

// #116 Écrans de lancement iPhone
test("un écran de lancement par taille d'iPhone, à la taille de l'écran", () => {
  const splash = join(dir, "..", "splash");
  assert.equal(new Set(SPLASH_SCREENS.map((s) => s.file)).size, SPLASH_SCREENS.length);
  for (const s of SPLASH_SCREENS) assert.deepEqual(pngSize(readFileSync(join(splash, s.file))), { width: s.width * s.ratio, height: s.height * s.ratio }, s.file);
});
