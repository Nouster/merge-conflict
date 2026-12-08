// Icône de l'app (#115) : les marqueurs de conflit, M du côté HEAD, C du côté theirs.
//   <<< M
//   ===
//   >>> C
// Dessinée en formes géométriques (pas de police) : le rendu est le même partout.

const BG = "#0d1117";
const OURS = "#3fb950";
const SEP = "#8b949e";
const THEIRS = "#f85149";
const TEXT = "#e6edf3";
const GOLD = "#f0b429";

const ROWS = [150, 256, 362]; // centres des trois lignes
const line = (d, color, w) => `<path d="${d}" fill="none" stroke="${color}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;

/** Trois chevrons « < » ou « > » à partir de x, centrés sur y. */
function chevrons(x, y, dir, color) {
  const w = 44, h = 66, gap = 14;
  return [0, 1, 2]
    .map((i) => {
      const x0 = x + i * (w + gap);
      return dir === "<"
        ? line(`M${x0 + w} ${y - h / 2} L${x0} ${y} L${x0 + w} ${y + h / 2}`, color, 17)
        : line(`M${x0} ${y - h / 2} L${x0 + w} ${y} L${x0} ${y + h / 2}`, color, 17);
    })
    .join("");
}

/** « === » : trois signes égal. */
function equals(x, y) {
  const pitch = 58, w = 30; // traits courts : les bouts arrondis ne se touchent pas
  return [0, 1, 2].map((i) => line(`M${x + 7 + i * pitch} ${y - 13} h${w} M${x + 7 + i * pitch} ${y + 13} h${w}`, SEP, 14)).join("");
}

/** Le dessin, dans un carré de 512. */
export function artwork() {
  const x = 70;
  const m = `M300 ${ROWS[0] + 56} V${ROWS[0] - 56} L356 ${ROWS[0] + 10} L412 ${ROWS[0] - 56} V${ROWS[0] + 56}`;
  const cy = ROWS[2];
  const c = `M${426} ${cy - 34} A56 58 0 1 0 ${426} ${cy + 34}`;
  return [chevrons(x, ROWS[0], "<", OURS), line(m, TEXT, 26), equals(x, ROWS[1]), chevrons(x, ROWS[2], ">", THEIRS), line(c, GOLD, 26)].join("");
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
