// #561 Cliquet des boutons : compte, fichier par fichier, les boutons créés sans le composant (src/button.ts).
import { readFileSync, readdirSync } from "node:fs";
import { join, relative, sep } from "node:path";

const COMPONENT = "src/button.ts";
// Élément bouton (h, createElement, HTML), rôle bouton, ou lien habillé avec l'ancienne classe « btn »
const PATTERNS = [
  /\bh\(\s*["'`]button["'`]/g,
  /\bcreateElement\(\s*["'`]button["'`]/g,
  /<button\b/g,
  /\brole["']?\s*[:=,]\s*["'`]button["'`]/g,
  /\bh\(\s*["'`]a["'`]\s*,\s*\{[^{}]*?\bclass:\s*["'`]btn\b/g,
];
/** Exception prévue par docs/boutons.md (onglet, puce, icône seule, interrupteur…) : raison obligatoire, même ligne ou ligne du dessus. */
const EXEMPT = /(?:\/\/|\/\*|<!--)\s*hors-modele\s*:\s*[^\s*>-]/;

/** Lignes (à partir de 1) des boutons créés hors du composant. */
export function buttonLines(source) {
  const lines = source.split("\n");
  // Une ligne de commentaire ne crée pas de bouton (vidée, pour garder les numéros de ligne)
  const code = lines.map((l) => (/^\s*(\/\/|\*|\/\*)/.test(l) ? "" : l)).join("\n");
  const found = [];
  for (const re of PATTERNS)
    for (const m of code.matchAll(re)) {
      const n = code.slice(0, m.index).split("\n").length;
      if (!EXEMPT.test(lines[n - 1]) && !EXEMPT.test(lines[n - 2] ?? "")) found.push(n);
    }
  return found.sort((a, b) => a - b);
}

/** { "src/duel.ts": [285, 291], … } pour tout le code du jeu. */
export function scanButtons(root) {
  const files = readdirSync(join(root, "src"), { recursive: true })
    .map((f) => relative(root, join(root, "src", String(f))).split(sep).join("/"))
    .filter((f) => f.endsWith(".ts") && f !== COMPONENT);
  const out = {};
  for (const f of [...files, "index.html"].sort()) {
    const l = buttonLines(readFileSync(join(root, f), "utf8"));
    if (l.length) out[f] = l;
  }
  return out;
}

export const countsOf = (sites) => Object.fromEntries(Object.entries(sites).map(([f, l]) => [f, l.length]));
export const total = (counts) => Object.values(counts).reduce((a, b) => a + b, 0);

/** Écarts entre le code et la référence : `added` (interdit) et `removed` (référence à baisser). */
export function compareButtons(counts, baseline) {
  const added = [], removed = [];
  for (const f of new Set([...Object.keys(counts), ...Object.keys(baseline)])) {
    const now = counts[f] ?? 0, before = baseline[f] ?? 0;
    if (now > before) added.push({ file: f, now, before });
    if (now < before) removed.push({ file: f, now, before });
  }
  return { added, removed };
}
