import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import test from "node:test";
import { SIDES, splitBlanks } from "../../src/blankcore.ts";

const show = (s) => splitBlanks(s).map((p) => p.text + (p.blank ? "▭" : "")).join("");

test("trou : les vrais « _ » du code restent écrits, du bon côté", () => {
  assert.equal(show("Une ___ de code"), "Une ▭ de code");
  assert.equal(show("max____=3"), "max_▭=3");
  assert.equal(show("`____count`"), "`▭_count`");
  assert.equal(show("aws____admin_instances"), "aws_▭admin_instances");
  assert.equal(show("PAGE____EX"), "PAGE▭_EX");
  assert.equal(show("pthread____t"), "pthread_▭_t");
});

test("chaque trou ambigu des grilles a son côté", () => {
  for (const dir of ["src/grids", "src/daily"])
    for (const f of readdirSync(dir).filter((x) => x.endsWith(".json"))) {
      const g = JSON.parse(readFileSync(`${dir}/${f}`, "utf8"));
      for (const w of [...g.words, g.mystery])
        for (const c of [w.clue, ...(w.alt ?? [])])
          for (const [token] of (c ?? "").matchAll(/\w*[A-Za-z0-9]_{4}[A-Za-z0-9]\w*/g)) assert.ok(SIDES[token], `${f} ${token}`);
    }
});
