import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { entryOf, footerText, signatureOf } from "../../src/newscore.ts";
import { DEMOS, newsErrors, releaseErrors } from "./nouveautes.mjs";

const release = (feat, fix, version = "Upcoming") => ({ version, items: [...Array(feat).fill({ kind: "feat" }), ...Array(fix).fill({ kind: "fix" })] });
const news = (n) => ({ version: "Upcoming", news: Array.from({ length: n }, (_, i) => ({ title: `N${i}`, text: "t" })) });
const fixes = { version: "Upcoming", fixes: ["a", "b", "c"] };

test("footer: mixed, one novelty, fixes only, unlisted novelties", () => {
  assert.equal(footerText(news(3), release(3, 27)), "et 27 corrections");
  assert.equal(footerText(news(1), release(1, 1)), "et 1 correction");
  assert.equal(footerText(news(1), release(1, 0)), "Toutes les notes");
  assert.equal(footerText(news(3), release(5, 27)), "et 2 nouveautés, 27 corrections");
  assert.equal(footerText(news(3), release(4, 0)), "et 1 nouveauté");
  assert.equal(footerText(fixes, release(0, 4)), "et 1 autre");
  assert.equal(footerText(fixes, release(0, 9)), "et 6 autres");
  assert.equal(footerText(fixes, release(0, 3)), "Toutes les notes");
  assert.equal(footerText(fixes, release(2, 4)), "et 2 nouveautés, 1 correction");
});

test("no French entry for the latest version: no card", () => {
  assert.equal(entryOf([news(1)], [release(1, 0, "v9.9.9")]), undefined);
  assert.equal(entryOf([news(1)], []), undefined);
  assert.ok(entryOf([news(1)], [release(1, 0)]));
});

test("the signature follows the French entry", () => {
  assert.equal(signatureOf(news(2)), "Upcoming|N0|N1");
  assert.equal(signatureOf(fixes), "Upcoming|a|b|c");
});

const log = "## Upcoming · X\n\n## v1.0.0 · Y\n- fix: z\n";

test("validation errors", () => {
  assert.deepEqual(newsErrors([news(3)], log), []);
  const bad = (entry, pattern) => assert.match(newsErrors([entry], log).join(" ; "), pattern);
  bad({ version: "v2.0.0", fixes: ["a"] }, /absente/);
  bad(news(4), /3 lignes au plus/);
  bad({ version: "Upcoming" }, /non vide/);
  bad({ version: "Upcoming", fixes: ["a"], news: news(1).news }, /l'un des deux/);
  bad({ version: "Upcoming", news: [{ title: "a", text: "b", demo: "nope", to: "head" }] }, /inconnue/);
  bad({ version: "Upcoming", news: [{ title: "a", text: "b", demo: "trou" }] }, /vont ensemble/);
  bad({ version: "Upcoming", news: [{ title: "a", text: "" }] }, /obligatoires/);
});

test("a release needs its French entry", () => {
  assert.match(releaseErrors([news(1)], log)[0], /v1\.0\.0/);
  assert.deepEqual(releaseErrors([{ version: "v1.0.0", fixes: ["a"] }], log), []);
});

test("the real file is valid and every demo has its scene", () => {
  const read = (p) => readFileSync(new URL(`../../${p}`, import.meta.url), "utf8");
  assert.deepEqual(newsErrors(JSON.parse(read("content/nouveautes.json")), read("CHANGELOG.md")), []);
  const scenes = [...read("src/newsdemo.ts").matchAll(/^ {2}(\w+): \(\) => \{$/gm)].map((m) => m[1]);
  assert.deepEqual(scenes.sort(), [...DEMOS].sort());
});
