#!/usr/bin/env node
// #561 Cliquet des boutons : aucun nouveau bouton hors du composant src/button.ts (docs/boutons.md).
// Usage : node scripts/check-buttons.mjs [ref de base]   (ex. origin/develop : la référence n'a pas le droit de monter)
//         node scripts/check-buttons.mjs --update        (après une migration : baisse la référence)
import { execFileSync } from "node:child_process";
import { readFileSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { compareButtons, countsOf, scanButtons, total } from "./lib/buttons.mjs";

const BASELINE = "scripts/buttons-baseline.json";
const root = fileURLToPath(new URL("..", import.meta.url));
const file = new URL(`../${BASELINE}`, import.meta.url);
const arg = process.argv[2];
const sites = scanButtons(root);
const counts = countsOf(sites);
const baseline = JSON.parse(readFileSync(file, "utf8"));
const fail = (...lines) => {
  for (const l of lines) console.error(l);
  process.exit(1);
};

if (arg === "--update") {
  // Un bouton peut changer de fichier, mais le total ne monte jamais
  if (total(counts) > total(baseline)) fail(`✗ ${total(counts)} boutons hors du composant, ${total(baseline)} dans la référence : elle ne peut que baisser.`);
  writeFileSync(file, JSON.stringify(counts, null, 2) + "\n");
  console.log(`✓ Référence : ${total(baseline)} → ${total(counts)} boutons hors du composant.`);
  process.exit(0);
}

const { added, removed } = compareButtons(counts, baseline);
if (added.length)
  fail(
    ...added.map((a) => `✗ ${a.file} : ${a.now} boutons hors du composant, ${a.before} autorisés (lignes ${(sites[a.file] ?? []).join(", ")}).`),
    "  Utilise button() de src/button.ts. Cas hors modèles de docs/boutons.md : commentaire « // hors-modele: raison » sur la ligne ou juste au-dessus.",
  );
if (removed.length)
  fail(...removed.map((r) => `✗ ${r.file} : ${r.now} boutons hors du composant, la référence en compte encore ${r.before}.`), "  Baisse la référence : npm run check:buttons -- --update");

if (arg) {
  let before = null;
  execFileSync("git", ["rev-parse", "--verify", `${arg}^{commit}`], { stdio: "ignore" }); // une base introuvable est une erreur
  try {
    before = JSON.parse(execFileSync("git", ["show", `${arg}:${BASELINE}`], { encoding: "utf8", stdio: ["ignore", "pipe", "ignore"] }));
  } catch {
    console.log(`Pas encore de référence sur ${arg}.`);
  }
  if (before && total(baseline) > total(before)) fail(`✗ ${BASELINE} : ${total(baseline)} boutons, ${total(before)} sur ${arg}. La référence ne peut que baisser.`);
}
console.log(`✓ ${total(counts)} boutons hors du composant, aucun nouveau.`);
