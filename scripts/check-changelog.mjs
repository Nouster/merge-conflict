#!/usr/bin/env node
// #179 Toute PR vers develop ajoute sa ligne de patch notes sous « Upcoming » (sauf label no-changelog).
// Usage : node scripts/check-changelog.mjs <ref de base>   (ex. origin/develop)
import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { addedUpcoming, parseChangelog } from "./lib/changelog.mjs";

const base = process.argv[2] ?? "origin/develop";
const head = readFileSync(new URL("../CHANGELOG.md", import.meta.url), "utf8");
let before = "";
try {
  const mergeBase = execFileSync("git", ["merge-base", base, "HEAD"], { encoding: "utf8" }).trim();
  before = execFileSync("git", ["show", `${mergeBase}:CHANGELOG.md`], { encoding: "utf8" });
} catch (e) {
  console.error(`✗ Cannot read CHANGELOG.md from ${base}: ${e.message}`);
  process.exit(1);
}
const { errors } = parseChangelog(head);
if (errors.length) {
  for (const e of errors) console.error(`✗ CHANGELOG.md : ${e}`);
  process.exit(1);
}
const added = addedUpcoming(before, head);
if (!added.length) {
  console.error("✗ No patch notes line: add a `- feat:` or `- fix:` line under `## Upcoming · …` in CHANGELOG.md, written for players.");
  console.error("  If no player can notice this change (CI, docs, refactor, tests), add the `no-changelog` label to the pull request.");
  process.exit(1);
}
for (const i of added) console.log(`✓ ${i.kind}: ${i.text}`);
