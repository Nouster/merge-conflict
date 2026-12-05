#!/usr/bin/env node
// Compile chaque exemple Java des fiches (javac --release 17), fiche par fiche.
// Usage : npm run check:java   (nécessite un JDK 17 ou plus)
import { mkdtempSync, mkdirSync, readdirSync, readFileSync, writeFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { execFileSync } from "node:child_process";
import { parseFiche } from "./lib/fiches.mjs";

const root = new URL("..", import.meta.url).pathname;
const base = join(root, "content", "fiches");
const work = mkdtempSync(join(tmpdir(), "fiches-java-"));
let failed = 0, count = 0;
for (const theme of readdirSync(base)) {
  for (const file of readdirSync(join(base, theme)).filter((f) => f.endsWith(".md"))) {
    const { sections } = parseFiche(readFileSync(join(base, theme, file), "utf8"));
    const blocks = [...(sections.get("En Java") ?? "").matchAll(/```java\n([\s\S]+?)\n```/g)].map((m) => m[1]);
    blocks.forEach((code, i) => {
      const dir = join(work, theme, file.replace(".md", ""), String(i));
      mkdirSync(dir, { recursive: true });
      writeFileSync(join(dir, "Exemple.java"), code);
      try {
        execFileSync("javac", ["--release", "17", "-Xlint:none", "-d", join(dir, "out"), join(dir, "Exemple.java")], { stdio: "pipe" });
        count++;
      } catch (e) {
        failed++;
        console.error(`✗ content/fiches/${theme}/${file} (exemple ${i + 1})\n${String(e.stderr).replaceAll(join(dir, "Exemple.java"), "Exemple.java")}`);
      }
    });
  }
}
rmSync(work, { recursive: true, force: true });
if (failed) process.exit(1);
console.log(`✓ ${count} exemple${count > 1 ? "s" : ""} Java compilé${count > 1 ? "s" : ""}`);
