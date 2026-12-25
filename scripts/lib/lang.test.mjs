import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync, readdirSync } from "node:fs";
import { BASE_LANG, LANGS, gridIdIn, gridLang, gridSlot, openLangs, pickLang } from "../../src/langcore.ts";
import { allNotionIds, foundIn, notionIdOf } from "../../src/notioncore.ts";
import { translator } from "../../src/i18ncore.ts";

const root = new URL("../../", import.meta.url);
const json = (path) => JSON.parse(readFileSync(new URL(path, root), "utf8"));

// #526 Langues : identifiants, langue courante, notions communes, textes

test("identifiants : le français garde les siens, une autre langue ajoute son code", () => {
  assert.equal(gridIdIn("fr", "git-1-2"), "git-1-2");
  assert.equal(gridIdIn("en", "git-1-2"), "en-git-1-2");
  for (const [id, lang, slot] of [["git-1", "fr", "git-1"], ["en-git-1", "en", "git-1"], ["en-git-1-2", "en", "git-1-2"], ["ui-1-2", "fr", "ui-1-2"], ["it-sql-3", "it", "sql-3"]])
    assert.deepEqual([gridLang(id), gridSlot(id)], [lang, slot], id);
});

test("les identifiants français connus du serveur existent toujours, et aucun ne se lit comme une autre langue", () => {
  const dir = new URL("supabase/migrations/", root);
  const known = readdirSync(dir).filter((f) => f.endsWith("_grids.sql")).flatMap((f) => [...readFileSync(new URL(f, dir), "utf8").matchAll(/^ {2}\('([^']+)'/gm)].map((m) => m[1]));
  const french = known.filter((id) => gridLang(id) === BASE_LANG);
  assert.ok(french.length >= 150);
  for (const id of french) assert.ok(existsSync(new URL(`src/grids/${id}.json`, root)), id);
  for (const { id } of json("src/branches.json")) assert.equal(gridLang(`${id}-1`), BASE_LANG, id);
});

test("langue courante : seulement une langue ouverte, sinon le français", () => {
  const langs = [{ id: "fr", name: "", available: true }, { id: "en", name: "", available: false, preview: true }];
  assert.deepEqual(openLangs(false, langs), ["fr"]);
  assert.deepEqual(openLangs(true, langs), ["fr", "en"]);
  assert.equal(pickLang("en", ["fr", "en"]), "en");
  for (const saved of ["en", "xx", null, undefined, 3]) assert.equal(pickLang(saved, ["fr"]), "fr");
  assert.deepEqual(openLangs(false), ["fr"], "le français est la seule langue des joueurs");
  assert.equal(LANGS[0].id, BASE_LANG);
});

const CARDS = {
  fr: { git: { COMMIT: {}, BRANCHE: {}, BASE: {}, DEPOT: {} } },
  en: { git: { COMMIT: { notion: "COMMIT" }, BRANCH: { notion: "BRANCHE" }, BASE: { notion: "DEPOT" }, WORKTREE: {} } },
};

test("notions : l'identifiant est le mot français, dans toutes les langues", () => {
  assert.equal(notionIdOf(CARDS, "fr", "git", "BRANCHE"), "BRANCHE");
  assert.equal(notionIdOf(CARDS, "en", "git", "BRANCH"), "BRANCHE");
  assert.equal(notionIdOf(CARDS, "en", "git", "BASE"), "DEPOT", "même mot, autre notion : la fiche tranche");
  assert.equal(notionIdOf(CARDS, "fr", "git", "BASE"), "BASE");
  assert.equal(notionIdOf(CARDS, "fr", "git", "BRANCH"), "BRANCHE", "mot d'un incident tiré dans l'autre langue");
  assert.equal(notionIdOf(CARDS, "fr", "git", "SANSFICHE"), "SANSFICHE");
  assert.equal(notionIdOf(CARDS, "fr", "sql", "JOIN"), "JOIN");
});

test("grades : une notion vue en deux langues compte une fois", () => {
  assert.deepEqual(allNotionIds(CARDS, "git"), ["COMMIT", "BRANCHE", "BASE", "DEPOT", "WORKTREE"]);
  assert.deepEqual(allNotionIds({ fr: CARDS.fr }, "git"), Object.keys(CARDS.fr.git), "français seul : exactement ses fiches");
});

test("compteur d'une branche : les notions propres à une autre langue n'y entrent pas, un ancien mot y reste", () => {
  const found = ["BRANCHE", "WORKTREE", "ANCIEN"];
  assert.deepEqual(foundIn(CARDS, "fr", "git", found), ["BRANCHE", "ANCIEN"]);
  assert.deepEqual(foundIn(CARDS, "en", "git", found), ["BRANCHE", "WORKTREE", "ANCIEN"]);
  assert.deepEqual(foundIn({ fr: CARDS.fr }, "fr", "git", found), found);
});

test("textes : variables, pluriel, et repli sur le français", () => {
  const fr = { hi: "Salut {name}", "grid.one": "{n} grille", "grid.other": "{n} grilles", only: "seul" };
  const f = translator("fr", fr);
  assert.equal(f.t("hi", { name: "Ada" }), "Salut Ada");
  assert.equal(f.t("hi"), "Salut {name}");
  assert.deepEqual([0, 1, 2, 1_000_000].map((n) => f.tn("grid", n)), ["0 grille", "1 grille", "2 grilles", "1000000 grilles"]);
  const e = translator("en", fr, { "grid.one": "{n} grid", "grid.other": "{n} grids" });
  assert.deepEqual([0, 1, 2].map((n) => e.tn("grid", n)), ["0 grids", "1 grid", "2 grids"]);
  assert.equal(e.t("only"), "seul");
});

test("textes : chaque langue a les mêmes clés et les mêmes variables que le français", () => {
  const vars = (s) => [...s.matchAll(/\{(\w+)\}/g)].map((m) => m[1]).sort();
  const fr = json("src/strings/fr.json");
  for (const { id } of LANGS) {
    const own = json(`src/strings/${id}.json`);
    assert.deepEqual(Object.keys(own).sort(), Object.keys(fr).sort(), id);
    for (const [k, v] of Object.entries(own)) assert.deepEqual(vars(v), vars(fr[k]), `${id} ${k}`);
  }
});
