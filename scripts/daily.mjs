#!/usr/bin/env node
// #748 Génère les grilles du jour (src/daily/*.json) à partir de content/daily/*.json.
// Usage : npm run daily
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { bankGridErrors, buildGrid, readBanks } from "./lib/daily.mjs";

const root = new URL("..", import.meta.url).pathname;
const outDir = join(root, "src", "daily");
mkdirSync(outDir, { recursive: true });
let failed = false;
for (const bank of readBanks(root))
  bank.grids.forEach((entry, i) => {
    const errors = bankGridErrors(bank, entry);
    if (errors.length) {
      failed = true;
      console.error(`✗ ${bank.techno}-${i + 1}\n  - ${errors.join("\n  - ")}`);
    } else writeFileSync(join(outDir, `${bank.techno}-${i + 1}.json`), JSON.stringify(buildGrid(bank, entry, i + 1), null, 2) + "\n");
  });
if (failed) process.exit(1);
