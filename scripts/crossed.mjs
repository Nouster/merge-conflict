#!/usr/bin/env node
// #615 Grilles croisées : mode d'emploi dans docs/grilles-croisees.md.
//   npm run grids:plan -- <branche> [--level 1] [--notions <fichier>] : répartit les notions d'une branche entre ses grilles
//     (ou celles d'un niveau), compose ces grilles ensemble et écrit la proposition dans .cache/plan-<branche>.json. Ne change aucune grille.
//   npm run grids:place -- <identifiant de grille> : place les mots d'une grille et écrit « layout » dans son fichier de contenu.
// Ni l'un ni l'autre n'affiche de mot : le propriétaire du jeu y joue.
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { parseArgs } from "node:util";
import { MAX_APPEARANCES, readContentGrids } from "./lib/content.mjs";
import { composeGrid, crossedStats, layoutLines, readLayout } from "./lib/crossed.mjs";
import { parseFiche } from "./lib/fiches.mjs";
import { gridNotions, planBranch } from "./lib/plan.mjs";

const root = new URL("..", import.meta.url).pathname;
const { values, positionals } = parseArgs({
  allowPositionals: true,
  options: {
    words: { type: "string", default: "32" },
    level: { type: "string" },
    notions: { type: "string" },
    seed: { type: "string", default: "1" },
    steps: { type: "string", default: "40000" },
    uses: { type: "string", default: String(MAX_APPEARANCES) },
    "level-uses": { type: "string" },
  },
});
const [mode, id] = positionals;
const levelUses = Number(values["level-uses"] ?? values.uses);
const [count, seed, steps, maxUses, only] = [values.words, values.seed, values.steps, values.uses, values.level ?? 0].map(Number);

const stop = (message) => {
  console.error(`✗ ${message}`);
  process.exit(1);
};
const line = (name, g, errors) => {
  const s = crossedStats(g);
  const facts = `${g.width}×${g.height}, ${s.words} mots, ${s.crossings} croisements (${s.average.toFixed(2)} par mot), ${s.standard} mots à 3-4, ${s.hubs} à 5-6, ${s.isolated} isolé(s), ${Math.round(s.fill * 100)} % rempli`;
  console.log(`${errors.length ? "✗" : "✓"} ${name} : ${facts}${errors.map((e) => `\n  - ${e}`).join("")}`);
};

if (![count, seed, steps, maxUses, levelUses].every((n) => Number.isInteger(n) && n > 0) || ![0, 1, 2, 3].includes(only)) stop("--words, --seed, --steps et --uses attendent un nombre entier positif, --level 1, 2 ou 3");
const all = readContentGrids(root);

if (mode === "plan") {
  const grids = all.filter((g) => g.theme === id);
  if (!grids.length) stop("usage : npm run grids:plan -- <branche> [--words 32] [--level 1] [--notions <fichier>]");
  const voisins = (answer) => {
    const path = join(root, "content", "fiches", id, `${answer.toLowerCase()}.md`);
    return existsSync(path) ? parseFiche(readFileSync(path, "utf8")).meta.voir_aussi ?? [] : [];
  };
  let result;
  try {
    const notions = values.notions ? JSON.parse(readFileSync(values.notions, "utf8")).notions : gridNotions(grids).map((n) => ({ ...n, voisins: voisins(n.mot) }));
    result = planBranch(grids, { count, notions, only: only || undefined, maxUses, levelUses, seed, steps });
  } catch (e) {
    stop(e.message);
  }
  const { plan, unused } = result;
  for (const g of plan) line(`${g.id} (${g.kept.length} mots gardés, ${g.fresh.length} nouveaux)`, { ...g, words: readLayout(g.layout) }, g.errors);
  mkdirSync(join(root, ".cache"), { recursive: true });
  const out = join(".cache", `plan-${id}.json`);
  writeFileSync(join(root, out), JSON.stringify({ branch: id, words: count, seed, steps, maxUses, unused, grids: plan }, null, 2) + "\n");
  const bad = plan.filter((g) => g.errors.length).length;
  console.log(`${bad ? "✗" : "✓"} ${plan.length - bad} grille(s) sur ${plan.length} dans la cible, ${unused.length} notion(s) sans grille. Proposition : ${out}`);
  process.exit(bad ? 1 : 0);
} else if (mode === "place") {
  const content = all.find((g) => g.id === id);
  if (!content) stop("usage : npm run grids:place -- <identifiant de grille>   (par exemple git-1-3)");
  const { src, level, grid, path } = content;
  // Repartir du placement enregistré quand il existe : remplacer un mot ne bouge pas toute la grille
  const best = composeGrid(src.words.map(({ answer }) => ({ answer })), { level, grid, mystery: src.mystery.answer, from: readLayout(src.layout) }, seed, { steps, tries: 4 });
  line(id, { ...best, words: best.placed }, best.errors);
  if (best.errors.length) stop("fichier de contenu inchangé : essaie une autre --seed ou remplace un mot");
  // Seul « layout » change dans le fichier, le reste garde sa mise en forme
  const text = readFileSync(path, "utf8").replace(/,\s*"layout": \[[^\]]*\]/, "").trimEnd();
  const lines = layoutLines(best.placed).map((l) => `    "${l}"`).join(",\n");
  writeFileSync(path, `${text.slice(0, -1).trimEnd()},\n  "layout": [\n${lines}\n  ]\n}\n`);
  console.log(`✓ placement écrit dans content/${content.rel} : lance « npm run grids »`);
} else stop("usage : npm run grids:plan -- <branche>   ou   npm run grids:place -- <identifiant de grille>");
