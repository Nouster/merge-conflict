// #624 Un morceau des tests de bout en bout, en distribuant les tests un par un (1, 2, … n, 1, 2, …) :
// « --shard » de Playwright les découpe en blocs voisins, et les fichiers lents finissent ensemble.
// Usage : node scripts/e2e-shard.mjs 3/8 [--list]
import { execFileSync, spawnSync } from "node:child_process";
import { mkdtempSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

const [shard, total] = (process.argv[2] ?? "").split("/").map(Number);
if (!(shard >= 1 && shard <= total)) {
  console.error("Usage : node scripts/e2e-shard.mjs <morceau>/<total>");
  process.exit(1);
}

const playwright = ["playwright", "test", "--project=ordinateur", "--project=mobile", "--project=develop"];
// --test-list désigne un test par le fichier où test() est écrit (parfois un fichier d'aide), mais charge les
// fichiers .spec.ts : le rapport JSON donne les deux.
const report = JSON.parse(execFileSync("npx", [...playwright, "--list", "--reporter=json"], { encoding: "utf8", maxBuffer: 1 << 28 }));
const tests = [];
const walk = (suite, specFile, titles) => {
  for (const spec of suite.specs ?? [])
    for (const test of spec.tests)
      tests.push({ specFile, file: spec.file, project: `[${test.projectName}]`, line: [`[${test.projectName}]`, spec.file, ...titles, spec.title].join(" › ") });
  for (const child of suite.suites ?? []) walk(child, specFile, [...titles, child.title]);
};
for (const suite of report.suites) walk(suite, suite.file, []);
const mine = tests.filter((_, i) => i % total === shard - 1);
if (mine.length === 0) {
  console.error("Aucun test trouvé.");
  process.exit(1);
}
// Pour un test écrit dans un fichier d'aide, une ligne sans test correspondant fait charger son .spec.ts.
const load = mine.filter((t) => t.file !== t.specFile).map((t) => [t.project, t.specFile, "(fichier à charger)"].join(" › "));
const lines = [...new Set([...mine.map((t) => t.line), ...load])];

const list = join(mkdtempSync(join(tmpdir(), "e2e-")), "tests.txt");
writeFileSync(list, lines.join("\n") + "\n");
console.log(`Morceau ${shard}/${total} : ${mine.length} tests sur ${tests.length}`);
// Garde-fou : Playwright doit retrouver exactement les tests choisis (un « › » dans un titre casse la liste).
const found = JSON.parse(execFileSync("npx", [...playwright, "--test-list", list, "--list", "--reporter=json"], { encoding: "utf8", maxBuffer: 1 << 28 }));
const listed = (suite) => (suite.specs ?? []).reduce((n, spec) => n + spec.tests.length, 0) + (suite.suites ?? []).reduce((n, child) => n + listed(child), 0);
const selected = found.suites.reduce((n, suite) => n + listed(suite), 0);
if (selected !== mine.length) {
  console.error(`Morceau incomplet : ${selected} tests retrouvés sur ${mine.length}. Un titre de test contient-il « › » ?`);
  process.exit(1);
}

const run = spawnSync("npx", [...playwright, "--test-list", list, ...process.argv.slice(3)], { stdio: "inherit" });
process.exit(run.status ?? 1);
