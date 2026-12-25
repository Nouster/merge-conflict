#!/usr/bin/env node
// #351 Synchro des grilles vers la table `grids` de Supabase : écrit supabase/grids.sql (upsert de chaque grille
// de src/grids : id, branche, version, max_score, min_duration_ms). Le serveur s'en sert pour borner les scores.
// #452 Les lignes nouvelles ou modifiées vont aussi dans une migration « <date>_grids.sql », appliquée à la fusion.
// Usage : npm run grids:sql   (écrit les fichiers)   ·   node scripts/grids-sql.mjs --check   (échoue s'ils sont périmés)
import { readFileSync, readdirSync, writeFileSync, existsSync } from "node:fs";
import { join } from "node:path";
import { LANG_IDS, gridFiles, gridsPath } from "./lib/langs.mjs";
import { GRID_VERSION, maxScore, minDuration } from "../src/scorecore.ts";

const root = new URL("..", import.meta.url).pathname;
const out = join(root, "supabase", "grids.sql");
const migrations = join(root, "supabase", "migrations");

const upsert = (rows) => `insert into public.grids (id, branch, version, max_score, min_duration_ms) values
${rows.join(",\n")}
on conflict (id) do update set
  branch = excluded.branch,
  version = excluded.version,
  max_score = excluded.max_score,
  min_duration_ms = excluded.min_duration_ms;
`;

function gridRows() {
  // #526 Français d'abord, puis les autres langues ; la base déduit la langue de l'identifiant (en-git-1)
  return LANG_IDS.flatMap((lang) => gridFiles(root, lang).sort().map((f) => join(root, gridsPath(lang), f)))
    .map((path) => JSON.parse(readFileSync(path, "utf8")))
    .map((g) => `  ('${g.id}', '${g.theme}', ${GRID_VERSION}, ${maxScore(g)}, ${minDuration(g)})`);
}

export function gridsSql() {
  return `-- Généré par « npm run grids:sql » à partir de src/grids : ne pas modifier à la main.
-- Remplit la table grids (bornes du score et de la durée vérifiées par submit_run). Rejouable sans risque.
-- Sur les projets Supabase, ce sont les migrations « _grids » qui appliquent ces lignes.
${upsert(gridRows())}`;
}

const migrationFiles = () => readdirSync(migrations).filter((f) => f.endsWith(".sql")).sort();

/** Lignes absentes des migrations « _grids », ou différentes de la dernière valeur qu'elles donnent. */
export function pendingRows() {
  const applied = new Map();
  for (const f of migrationFiles().filter((f) => f.endsWith("_grids.sql"))) {
    for (const [, row, id] of readFileSync(join(migrations, f), "utf8").matchAll(/^(  \('([^']+)'.*\)),?$/gm)) applied.set(id, row);
  }
  return gridRows().filter((row) => applied.get(row.split("'")[1]) !== row);
}

/** Nom daté de la prochaine migration : après toutes les existantes, même celles datées du futur. */
function nextName(now = new Date()) {
  const last = migrationFiles().at(-1)?.slice(0, 14) ?? "0";
  const stamp = now.toISOString().replace(/\D/g, "").slice(0, 14);
  return `${stamp > last ? stamp : String(BigInt(last) + 1n)}_grids.sql`;
}

if (process.argv[1] === new URL(import.meta.url).pathname) {
  const sql = gridsSql();
  const rows = pendingRows();
  if (process.argv.includes("--check")) {
    if (!existsSync(out) || readFileSync(out, "utf8") !== sql || rows.length) {
      console.error("::error::supabase/grids.sql ou les migrations « _grids » ne correspondent plus à src/grids : lance « npm run grids:sql » et commite le résultat.");
      process.exit(1);
    }
    console.log("✓ supabase/grids.sql et migrations à jour");
  } else {
    writeFileSync(out, sql);
    console.log(`✓ supabase/grids.sql : ${gridRows().length} grilles`);
    if (rows.length) {
      const name = nextName();
      writeFileSync(join(migrations, name), `-- Généré par « npm run grids:sql » : grilles nouvelles ou modifiées. Ne pas modifier à la main.\n${upsert(rows)}`);
      console.log(`✓ supabase/migrations/${name} : ${rows.length} grilles`);
    }
  }
}
