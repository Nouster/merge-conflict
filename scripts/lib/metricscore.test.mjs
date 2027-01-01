import { test } from "node:test";
import assert from "node:assert/strict";
import { addError, addFinished, addSolved, errorName, newEntry, onLaunch, scriptPosition, take, WINDOW_MS } from "../../src/metricscore.ts";

/** Trouve les mots dans l'ordre sur une grille de `total` mots. */
const solve = (e, i, total, found, how = "solo") => addSolved(e, i, how, total, [...Array(total).keys()].filter((k) => !found.includes(k)));

test("quarts : un envoi à chaque quart, les mots vides relevés à 75 %", () => {
  const e = newEntry(4);
  assert.deepEqual(take(e).batch, { s: [0], w: [] });
  let g = take(e).rest;
  const sent = [];
  const found = [];
  for (let i = 0; i < 8; i++) {
    found.push(i);
    if (solve(g, i, 8, found)) {
      const t = take(g);
      sent.push(t.batch);
      g = t.rest;
    }
  }
  assert.deepEqual(sent.map((b) => b.s), [[25], [50], [75]]);
  assert.deepEqual(sent[2].w.filter((w) => w.o).map((w) => w.i), [6, 7]);
  addFinished(g);
  const end = take(g);
  assert.deepEqual(end.batch.s, [100]);
  assert.deepEqual(end.batch.w.map((w) => [w.i, w.r]), [[6, "solo"], [7, "solo"]]);
  assert.equal(end.rest, 0, "grille finie : plus rien à compter");
});

test("reprise : ni étape ni mot compté deux fois, les erreurs s'ajoutent jusqu'à ce que le mot soit trouvé", () => {
  let e = take(newEntry(4)).rest;
  addError(e, 1);
  addError(e, 1);
  solve(e, 0, 4, [0]);
  const first = take(e);
  assert.deepEqual(first.batch, { s: [25], w: [{ i: 1, e: 2 }, { i: 0, r: "solo" }] });
  // repris après rechargement : l'état gardé, relu
  e = JSON.parse(JSON.stringify(first.rest));
  solve(e, 0, 4, [0], "revealed");
  addError(e, 0);
  assert.equal(take(e).batch, null);
});

test("élan : une autre grille dans les 10 minutes, comptée une fois", () => {
  const last = { grid: "git-1", level: 1, at: 1000 };
  assert.deepEqual(onLaunch(last, "git-2", 1000 + WINDOW_MS), { count: 1, keep: false });
  assert.deepEqual(onLaunch(last, "git-2", 1001 + WINDOW_MS), { count: null, keep: false });
  assert.deepEqual(onLaunch(last, "git-1", 2000), { count: null, keep: true });
  assert.deepEqual(onLaunch(null, "git-2", 2000), { count: null, keep: false });
});

test("erreurs : nom et position dans nos scripts, jamais le message", () => {
  const origin = "https://merge-conflict.dev";
  const stack = `TypeError: secret\n    at f (${origin}/assets/index-Ab_1.js:2:345)\n    at g (${origin}/assets/x.js:1:1)`;
  assert.equal(scriptPosition(stack, origin), "index-Ab_1.js:2:345");
  assert.equal(scriptPosition("at chrome-extension://abc/content.js:1:2", origin), "");
  assert.equal(scriptPosition(`${origin}/#/git/1:0:0`, origin), "");
  assert.equal(errorName(new TypeError("secret")), "TypeError");
  assert.equal(errorName("secret"), "NonError");
  assert.equal(errorName(Object.assign(new Error(), { name: "a@b.c" })), "UnknownError");
});
