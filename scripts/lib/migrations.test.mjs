// #452 Les migrations partent seules à la fusion : une instruction qui efface des données doit être voulue.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";

const dir = new URL("../../supabase/migrations/", import.meta.url);

/** Instructions destructrices hors corps de fonction, sauf ligne marquée « -- destructive: ok ». */
function destructive(sql) {
  return sql
    .replace(/(\$\w*\$)[\s\S]*?\1/g, "")
    .split("\n")
    .filter((line) => !/--\s*destructive: ok/i.test(line))
    .map((line) => line.replace(/--.*/, ""))
    .filter((line) => /\b(drop\s+(table|column|schema)|truncate\s+(table\s+)?[\w."]+|delete\s+from)\b/i.test(line));
}

test("repère les effacements, ignore les fonctions, les commentaires et les lignes marquées", () => {
  assert.equal(destructive("drop table public.runs;\nDELETE FROM public.duels;\ntruncate public.runs;").length, 3);
  assert.equal(destructive("as $$ delete from x; $$;\n-- drop table x\ndrop table tmp; -- destructive: ok").length, 0);
});

test("aucune migration n'efface de données sans le dire", () => {
  for (const file of readdirSync(dir)) assert.deepEqual(destructive(readFileSync(new URL(file, dir), "utf8")), [], file);
});
