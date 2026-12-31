#!/usr/bin/env node
// #788 Pull request vers main : la nouvelle version a son entrée dans content/nouveautes.json.
import { readFileSync } from "node:fs";
import { newsErrors, releaseErrors } from "./lib/nouveautes.mjs";

const read = (p) => readFileSync(new URL(`../${p}`, import.meta.url), "utf8");
const entries = JSON.parse(read("content/nouveautes.json"));
const changelog = read("CHANGELOG.md");
const errors = [...newsErrors(entries, changelog), ...releaseErrors(entries, changelog)];
for (const e of errors) console.error(`✗ Nouveautés : ${e}`);
if (errors.length) process.exit(1);
console.log("✓ The new version has its French lines.");
