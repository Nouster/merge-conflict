#!/usr/bin/env node
// #351 Synchro des grilles vers la table `grids` de Supabase : écrit supabase/grids.sql (upsert de chaque grille
// de src/grids : id, branche, version, max_score, min_duration_ms). Le serveur s'en sert pour borner les scores.
// Usage : npm run grids:sql   (écrit le fichier)   ·   node scripts/grids-sql.mjs --check   (échoue s'il est périmé)
import { readFileSync, readdirSync, writeFileSync, existsSync } from "node:fs";
import { join } from "node:path";
import { GRID_VERSION, maxScore, minDuration } from "../src/scorecore.ts";

const root = new URL("..", import.meta.url).pathname;
const dir = join(root, "src", "grids");
const out = join(root, "supabase", "grids.sql");

export function gridsSql() {
  const rows = readdirSync(dir)
    .filter((f) => f.endsWith(".json"))
    .sort()
    .map((f) => JSON.parse(readFileSync(join(dir, f), "utf8")))
    .map((g) => `  ('${g.id}', '${g.theme}', ${GRID_VERSION}, ${maxScore(g)}, ${minDuration(g)})`);
  return `-- Généré par « npm run grids:sql » à partir de src/grids : ne pas modifier à la main.
-- Remplit la table grids (bornes du score et de la durée vérifiées par submit_run). Rejouable sans risque.
-- Exécuté par la CI quand le secret SUPABASE_DB_URL existe, sinon à coller dans l'éditeur SQL de Supabase.
insert into public.grids (id, branch, version, max_score, min_duration_ms) values
${rows.join(",\n")}
on conflict (id) do update set
  branch = excluded.branch,
  version = excluded.version,
  max_score = excluded.max_score,
  min_duration_ms = excluded.min_duration_ms;
`;
}

if (process.argv[1] === new URL(import.meta.url).pathname) {
  const sql = gridsSql();
  if (process.argv.includes("--check")) {
    if (!existsSync(out) || readFileSync(out, "utf8") !== sql) {
      console.error("::error::supabase/grids.sql ne correspond plus à src/grids : lance « npm run grids:sql » et commite le résultat.");
      process.exit(1);
    }
    console.log("✓ supabase/grids.sql à jour");
  } else {
    writeFileSync(out, sql);
    console.log(`✓ supabase/grids.sql : ${sql.split("\n").filter((l) => l.startsWith("  ('")).length} grilles`);
  }
}
