// #748 La grille du jour : jours, rattrapage, choix des 3 technos, sauvegarde.
import assert from "node:assert/strict";
import { existsSync, readdirSync } from "node:fs";
import test from "node:test";
import { catchUpText, commitsOf, dotTab, greenOf, knownFromThemes, labelStats, mergeDaily, nextGrid, nextPlayDay, parseDaily, playedTechnos, startedWords, target, TECHNOS, trio, weekNumber } from "../../src/dailycore.ts";
import { restarted } from "../../src/savecore.ts";
import { emptySave, mergeSaves, parseSaveDoc } from "../../src/synccore.ts";

const counts = Object.fromEntries(Object.keys(TECHNOS).map((t) => [t, 4]));
const day = (t, { g = 1, errors = 0, pts = 1000, on, at = 1 } = {}) => ({ t, g, errors, pts, on, at });
/** Semaine du lundi 28 décembre 2026 au dimanche 3 janvier 2027. */
const [LUN, MAR, MER, JEU, VEN, SAM, DIM] = ["2026-12-28", "2026-12-29", "2026-12-30", "2026-12-31", "2027-01-01", "2027-01-02", "2027-01-03"];
const played = (...keys) => Object.fromEntries(keys.map((k, i) => [k, day("html", { g: i + 1, on: k, at: i + 1 })]));

test("chaque techno a son logo et une couleur qui n'est pas un vert", () => {
  assert.deepEqual(readdirSync(new URL("../../src/logos/daily", import.meta.url)).map((f) => f.replace(".svg", "")).sort(), Object.keys(TECHNOS).sort());
  for (const [id, { color }] of Object.entries(TECHNOS)) {
    assert.ok(existsSync(new URL(`../../content/daily/${id}.json`, import.meta.url)), id);
    const [r, g, b] = [1, 3, 5].map((i) => parseInt(color.slice(i, i + 2), 16));
    assert.ok(!(g > r * 1.3 && g > b * 1.3), `${id} : ${color} est un vert`);
  }
  assert.deepEqual([0, 1, 2, 3, 7].map(greenOf), [0, 1, 2, 3, 3]);
});

test("en semaine, la grille du jour ; le week-end, les jours manqués un par un, le plus ancien d'abord", () => {
  assert.equal(target({}, MER), MER);
  assert.equal(target(played(MER), MER), null);
  assert.equal(target({}, SAM), LUN);
  assert.equal(target(played(LUN, MER), SAM), MAR);
  assert.equal(target(played(LUN, MAR, MER, JEU, VEN), SAM), null);
  // rattrapage fait samedi : rien de plus ce jour-là, le suivant dimanche
  const after = { ...played(LUN, MER, JEU), [MAR]: day("css", { on: SAM }) };
  assert.equal(target(after, SAM), null);
  assert.equal(target(after, DIM), VEN);
  assert.equal(nextPlayDay(after, SAM), DIM);
  assert.equal(nextPlayDay(played(LUN, MAR, MER, JEU, VEN), VEN), "2027-01-04");
});

test("le texte de rattrapage ne promet que ce qui peut encore l'être", () => {
  // 0 à 5 jours manqués, le samedi
  assert.deepEqual([LUN, MAR].map((k) => catchUpText({}, SAM, k)), ["À rattraper aujourd'hui", "Rattrapable demain"]);
  assert.equal(catchUpText({}, SAM, MER), "");
  assert.equal(catchUpText(played(LUN, MAR, MER, JEU), SAM, VEN), "À rattraper aujourd'hui");
  assert.equal(catchUpText(played(LUN, MAR, MER, JEU, VEN), SAM, LUN), "");
  // le dimanche, un seul
  assert.deepEqual([LUN, MAR].map((k) => catchUpText({}, DIM, k)), ["À rattraper aujourd'hui", ""]);
  // après avoir joué
  const sat = { [LUN]: day("html", { on: SAM }) };
  assert.deepEqual([MAR, MER].map((k) => catchUpText(sat, SAM, k)), ["Rattrapable demain", ""]);
  assert.equal(catchUpText({ [LUN]: day("html", { on: DIM }) }, DIM, MAR), "");
  // en semaine
  assert.deepEqual([LUN, MAR, MER].map((k) => catchUpText({}, JEU, k)), ["Rattrapable ce week-end", "Rattrapable ce week-end", ""]);
});

test("trio : une connue, une de la même famille, une d'une autre famille, sans la techno de la veille", () => {
  for (let i = 1; i <= 28; i++) {
    const date = `2027-02-${String(i).padStart(2, "0")}`;
    const fresh = trio({}, date, [], counts);
    assert.equal(new Set(fresh).size, 3, date);
    assert.ok(["html", "css", "bash"].includes(fresh[0]), `${date} : ${fresh}`);
    const [a, b, c] = trio({}, date, ["java"], counts);
    assert.equal(a, "java");
    assert.equal(TECHNOS[b].family, "server");
    assert.notEqual(TECHNOS[c].family, "server");
  }
  assert.deepEqual(trio({}, MER, ["python"], counts), trio({}, MER, ["python"], counts));
  // jouée la veille : absente, sauf seule connue
  const yesterday = { [MAR]: day("go", { on: MAR }) };
  assert.ok(trio(yesterday, MER, ["java"], counts).every((t) => t !== "go"));
  assert.equal(trio(yesterday, MER, [], counts)[0], "go");
  // ce qui est joué le jour même ne change pas le trio
  assert.deepEqual(trio({ ...yesterday, [MER]: day("java", { on: MER }) }, MER, ["java"], counts), trio(yesterday, MER, ["java"], counts));
});

test("trio : une techno sans grille neuve sort du choix ; à moins de 3, les plus anciennes reviennent", () => {
  const done = (ids, from = 1) => Object.fromEntries(ids.flatMap((t, i) => [1, 2, 3, 4].map((g) => [`2026-01-${String(i * 4 + g).padStart(2, "0")}`, day(t, { g, on: "2026-01-01", at: from + i * 4 + g })])));
  const all = Object.keys(TECHNOS);
  for (let i = 1; i <= 20; i++) assert.ok(!trio(done(["html"]), `2027-03-${String(i).padStart(2, "0")}`, ["html"], counts).includes("html"));
  const left = trio(done(all), MER, [], counts);
  assert.deepEqual([...left].sort(), [...all.slice(0, 3)].sort());
  assert.equal(nextGrid({}, "go", 4), 1);
  assert.equal(nextGrid({ [LUN]: day("go", { g: 1, on: LUN }) }, "go", 4), 2);
  assert.equal(nextGrid(done(["go"]), "go", 4), 1);
});

test("branches finies : les technos qu'elles font connaître", () => {
  assert.deepEqual(knownFromThemes(["web"]), ["html", "css", "js"]);
  assert.deepEqual(knownFromThemes(["poo", "spring", "patterns", "tests"]), ["java"]);
  assert.deepEqual(knownFromThemes(["data", "git", "devops", "iac", "sql"]), ["python", "bash"]);
});

test("labels : totaux et ordre", () => {
  const days = { [LUN]: day("go", { pts: 900, errors: 2, on: LUN, at: 1 }), [MAR]: day("css", { on: MAR, at: 2 }), [MER]: day("go", { g: 2, pts: 1500, errors: 1, on: MER, at: 3 }) };
  assert.deepEqual(labelStats(days, "go"), { grids: 2, best: 1500, errors: 3 });
  assert.deepEqual(playedTechnos(days), ["go", "css"]);
  assert.equal(weekNumber(VEN), 53);
  assert.equal(weekNumber("2027-01-04"), 1);
});

test("un seul point doré : Daily avant Setup", () => {
  assert.equal(dotTab("#/", true, true), "#/daily");
  assert.equal(dotTab("#/", false, true), "#/setup");
  assert.equal(dotTab("#/daily", true, true), "#/setup");
  assert.equal(dotTab("#/setup", false, true), null);
});

test("sauvegarde : deux appareils, le premier résultat fini est gardé ; points, grades et notions intacts", () => {
  const a = { ...emptySave(), daily: { [MER]: day("go", { pts: 500, on: MER, at: 100 }) } };
  const b = { ...emptySave(), daily: { [MER]: day("css", { pts: 9000, on: MER, at: 200 }), [MAR]: day("js", { on: MAR, at: 50 }) } };
  const merged = mergeSaves(a, b);
  assert.deepEqual(merged, mergeSaves(b, a));
  assert.equal(merged.daily[MER].t, "go");
  assert.equal(merged.daily[MAR].t, "js");
  assert.deepEqual([merged.grids, merged.history, merged.unlocked, merged.words, merged.grade], [{}, [], {}, {}, -1]);
  assert.deepEqual(parseSaveDoc(merged).save.daily, merged.daily);
  assert.deepEqual(parseDaily({ nope: 1, [MER]: { t: "go" } }), {});
  assert.deepEqual(mergeDaily({}, a.daily), a.daily);
});

test("commits : un par quart de grille commencé, au moins un", () => {
  const of = (found) => commitsOf({ found, total: 16 });
  assert.deepEqual([0, 1, 4, 5, 8, 9, 12, 13, 16].map(of), [1, 1, 1, 2, 2, 3, 3, 4, 4]);
  assert.equal(commitsOf(null), 0);
});

test("grille abandonnée : les erreurs restent, plus rien de commencé", () => {
  const save = { v: 1, score: 900, errors: 2, tokens: 1, current: { word: 0, cell: "0,0" }, cells: { "0,0": ["A", "correct", 0] }, words: [{ solved: true }] };
  assert.deepEqual(startedWords(save), { found: 1, total: 1 });
  const again = JSON.parse(JSON.stringify(restarted(save, 3)));
  assert.equal(again.errors, 2);
  assert.equal(again.score, 0);
  assert.equal(again.tokens, 3);
  assert.equal(startedWords(again), null);
});
