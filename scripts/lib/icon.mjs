// Icône de l'app (#115) : logo « cellule fusion », rendu en trois variantes.

const BG = "#0d1117";

// Logo « cellule fusion » validé (project-files/logo/logo-icone.svg), sans son fond.
const ARTWORK = "<rect x=\"60\" y=\"60\" width=\"120\" height=\"120\" rx=\"24\" fill=\"#161b22\" stroke=\"#30363d\" stroke-width=\"6\"/><rect x=\"60\" y=\"196\" width=\"120\" height=\"120\" rx=\"24\" fill=\"#161b22\" stroke=\"#30363d\" stroke-width=\"6\"/><rect x=\"60\" y=\"332\" width=\"120\" height=\"120\" rx=\"24\" fill=\"#161b22\" stroke=\"#30363d\" stroke-width=\"6\"/><rect x=\"196\" y=\"60\" width=\"120\" height=\"120\" rx=\"24\" fill=\"#161b22\" stroke=\"#30363d\" stroke-width=\"6\"/><rect x=\"196\" y=\"196\" width=\"120\" height=\"120\" rx=\"24\" fill=\"#161b22\" stroke=\"#30363d\" stroke-width=\"6\"/><rect x=\"196\" y=\"332\" width=\"120\" height=\"120\" rx=\"24\" fill=\"#161b22\" stroke=\"#30363d\" stroke-width=\"6\"/><rect x=\"332\" y=\"60\" width=\"120\" height=\"120\" rx=\"24\" fill=\"#161b22\" stroke=\"#30363d\" stroke-width=\"6\"/><rect x=\"332\" y=\"196\" width=\"120\" height=\"120\" rx=\"24\" fill=\"#161b22\" stroke=\"#30363d\" stroke-width=\"6\"/><rect x=\"332\" y=\"332\" width=\"120\" height=\"120\" rx=\"24\" fill=\"#161b22\" stroke=\"#30363d\" stroke-width=\"6\"/><g fill=\"none\" stroke-width=\"20\" stroke-linecap=\"round\"><path d=\"M120 120 C120 210 256 170 256 256\" stroke=\"#3fb950\"/><path d=\"M392 120 C392 210 256 170 256 256\" stroke=\"#f85149\"/><path d=\"M256 256 V392\" stroke=\"#f0b429\"/></g><circle cx=\"120\" cy=\"120\" r=\"24\" fill=\"#3fb950\"/><circle cx=\"392\" cy=\"120\" r=\"24\" fill=\"#f85149\"/><circle cx=\"256\" cy=\"256\" r=\"30\" fill=\"#f0b429\" stroke=\"#0d1117\" stroke-width=\"8\"/><circle cx=\"256\" cy=\"392\" r=\"24\" fill=\"#f0b429\"/>";

/** Le dessin, dans un carré de 512. */
export function artwork() {
  return ARTWORK;
}

/**
 * SVG de l'icône.
 * - "any" : coins arrondis, fond transparent autour (navigateurs, ordinateur)
 * - "full" : carré plein (Apple, qui arrondit lui-même)
 * - "maskable" : carré plein, dessin réduit dans la zone sûre (Android découpe en cercle ou en goutte)
 */
export function iconSvg(kind = "any") {
  const bg = kind === "any" ? `<rect width="512" height="512" rx="112" fill="${BG}"/>` : `<rect width="512" height="512" fill="${BG}"/>`;
  const art = kind === "maskable" ? `<g transform="translate(256 256) scale(0.7) translate(-256 -256)">${artwork()}</g>` : artwork();
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">${bg}${art}</svg>`;
}

/** Écran de lancement (iPhone) : l'icône centrée sur le fond du jeu. */
export function splashSvg(width, height) {
  const size = Math.round(Math.min(width, height) * 0.32);
  const s = size / 512;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}"><rect width="${width}" height="${height}" fill="${BG}"/><g transform="translate(${(width - size) / 2} ${(height - size) / 2}) scale(${s})">${artwork()}</g></svg>`;
}

export const ICON_FILES = [
  { file: "icon-192.png", size: 192, kind: "any" },
  { file: "icon-512.png", size: 512, kind: "any" },
  { file: "maskable-512.png", size: 512, kind: "maskable" },
  { file: "apple-touch-icon.png", size: 180, kind: "full" },
];

/** Taille d'un PNG, lue dans son en-tête. */
export function pngSize(buf) {
  if (buf.toString("ascii", 1, 4) !== "PNG") throw new Error("pas un PNG");
  return { width: buf.readUInt32BE(16), height: buf.readUInt32BE(20) };
}

/**
 * Écrans de lancement iPhone (portrait) : iOS ne les fabrique pas tout seul, il faut une image par taille d'écran.
 * width × height en points CSS, ratio = densité de pixels.
 */
export const SPLASH_SCREENS = [
  { width: 440, height: 956, ratio: 3 }, // 16 Pro Max
  { width: 430, height: 932, ratio: 3 }, // 14 Pro Max, 15 Plus/Pro Max, 16 Plus
  { width: 402, height: 874, ratio: 3 }, // 16 Pro
  { width: 393, height: 852, ratio: 3 }, // 14 Pro, 15, 15 Pro, 16
  { width: 428, height: 926, ratio: 3 }, // 12/13 Pro Max, 14 Plus
  { width: 390, height: 844, ratio: 3 }, // 12, 13, 14
  { width: 414, height: 896, ratio: 3 }, // XS Max, 11 Pro Max
  { width: 375, height: 812, ratio: 3 }, // X, XS, 11 Pro, 12/13 mini
  { width: 414, height: 896, ratio: 2 }, // XR, 11
  { width: 375, height: 667, ratio: 2 }, // SE, 8
].map((s) => ({ ...s, file: `splash-${s.width * s.ratio}x${s.height * s.ratio}.png` }));

export const splashMedia = (s) =>
  `(device-width: ${s.width}px) and (device-height: ${s.height}px) and (-webkit-device-pixel-ratio: ${s.ratio}) and (orientation: portrait)`;
