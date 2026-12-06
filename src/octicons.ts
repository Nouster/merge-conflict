// Icônes Octicons de GitHub (https://github.com/primer/octicons, @primer/octicons 19.43.0, licence MIT) :
// voir THIRD_PARTY_NOTICES.md. Chemins des icônes 16 px, recopiés tels quels.
const PATHS = {
  "git-merge":
    "M5.45 5.154A4.25 4.25 0 0 0 9.25 7.5h1.378a2.251 2.251 0 1 1 0 1.5H9.25A5.734 5.734 0 0 1 5 7.123v3.505a2.25 2.25 0 1 1-1.5 0V5.372a2.25 2.25 0 1 1 1.95-.218ZM4.25 13.5a.75.75 0 1 0 0-1.5.75.75 0 0 0 0 1.5Zm8.5-4.5a.75.75 0 1 0 0-1.5.75.75 0 0 0 0 1.5ZM5 3.25a.75.75 0 1 0 0 .005V3.25Z",
} as const;

export type Octicon = keyof typeof PATHS;

/** Le SVG d'une icône (16 × 16), à poser avec `html:` ; sa couleur suit `fill` (currentColor par défaut). */
export const octicon = (name: Octicon) =>
  `<svg viewBox="0 0 16 16" aria-hidden="true" focusable="false"><path fill="currentColor" d="${PATHS[name]}"/></svg>`;
