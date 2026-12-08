// Génère les icônes de l'app dans public/icons à partir de scripts/lib/icon.mjs : npm run icons
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { Resvg } from "@resvg/resvg-js";
import { ICON_FILES, SPLASH_SCREENS, iconSvg, splashSvg } from "./lib/icon.mjs";

const dir = join(import.meta.dirname, "..", "public", "icons");
mkdirSync(dir, { recursive: true });
writeFileSync(join(dir, "icon.svg"), iconSvg("any") + "\n");
for (const { file, size, kind } of ICON_FILES) {
  const png = new Resvg(iconSvg(kind), { fitTo: { mode: "width", value: size } }).render().asPng();
  writeFileSync(join(dir, file), png);
  console.log(`✓ ${file} (${size} px, ${(png.length / 1024).toFixed(1)} Ko)`);
}

const splash = join(dir, "..", "splash");
mkdirSync(splash, { recursive: true });
for (const s of SPLASH_SCREENS) {
  const w = s.width * s.ratio, h = s.height * s.ratio;
  const png = new Resvg(splashSvg(w, h), { fitTo: { mode: "width", value: w } }).render().asPng();
  writeFileSync(join(splash, s.file), png);
  console.log(`✓ splash/${s.file} (${(png.length / 1024).toFixed(1)} Ko)`);
}
