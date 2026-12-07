import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { parseChangelog } from "./changelog.mjs";

test("le CHANGELOG.md du projet est valide", () => {
  const { releases, errors } = parseChangelog(readFileSync(new URL("../../CHANGELOG.md", import.meta.url), "utf8"));
  assert.deepEqual(errors, []);
  assert.ok(releases.every((r, i) => r.version !== "Upcoming" || i === 0)); // "Upcoming", when it has lines, comes first
  assert.ok(releases.some((r) => r.version === "v1.0.0"));
});

test("versions, préfixes et ordre", () => {
  const { releases, errors } = parseChangelog("## v1.2.0 · Titre\n\n- feat: Nouveau\n- fix: Corrigé\n");
  assert.deepEqual(errors, []);
  assert.deepEqual(releases, [{ version: "v1.2.0", titre: "Titre", items: [{ kind: "feat", text: "Nouveau" }, { kind: "fix", text: "Corrigé" }] }]);
});

test("erreurs détectées", () => {
  const { errors } = parseChangelog("## 1.2 · Titre\n- ajout de trucs\n## v1.0.0 · Vide\n## Upcoming · Later\n- feat: x\nPublié le 2026-12-06\n");
  assert.ok(errors.some((e) => e.includes("version « 1.2 »")));
  assert.ok(errors.some((e) => e.includes("feat:")));
  assert.ok(errors.some((e) => e.includes("v1.0.0 : aucune ligne")));
  assert.ok(errors.some((e) => e.includes("première section")));
  assert.ok(errors.some((e) => e.includes("dates")));
});

test("an empty Upcoming section is ignored", () => {
  const { releases, errors } = parseChangelog("## Upcoming · Soon\n\n## v1.0.0 · Initial commit\n- feat: Le jeu\n");
  assert.deepEqual(errors, []);
  assert.equal(releases.length, 1);
});

test("#179 addedUpcoming : seules les nouvelles lignes sous Upcoming comptent", async () => {
  const { addedUpcoming } = await import("./changelog.mjs");
  const base = "# Patch notes\n\n## Upcoming · Next release\n\n- feat: Old line\n\n## v1.0.0 · First\n\n- feat: Launch\n";
  assert.deepEqual(addedUpcoming(base, base), []);
  const head = base.replace("- feat: Old line\n", "- fix: New fix for players\n- feat: Old line\n");
  assert.deepEqual(addedUpcoming(base, head), [{ kind: "fix", text: "New fix for players" }]);
  // Une ligne ajoutée dans une version déjà publiée ne compte pas
  assert.deepEqual(addedUpcoming(base, base.replace("- feat: Launch\n", "- feat: Launch\n- fix: Sneaky\n")), []);
  // Section Upcoming créée par la PR
  const noUp = "# Patch notes\n\n## v1.0.0 · First\n\n- feat: Launch\n";
  assert.deepEqual(addedUpcoming(noUp, base), [{ kind: "feat", text: "Old line" }]);
});
