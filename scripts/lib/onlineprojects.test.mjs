import { test } from "node:test";
import assert from "node:assert/strict";
import { PROJECTS } from "../../src/onlineprojects.ts";

// #401 Une base Supabase par environnement
test("develop et la production n'ont pas la même base", () => {
  assert.notEqual(PROJECTS.develop.url, PROJECTS.prod.url);
  assert.notEqual(PROJECTS.develop.key, PROJECTS.prod.key);
});

test("seules des clés publiques sont dans le code", () => {
  for (const { url, key } of Object.values(PROJECTS)) {
    assert.match(url, /^https:\/\/[a-z]{20}\.supabase\.co$/);
    assert.match(key, /^sb_publishable_/);
  }
});
