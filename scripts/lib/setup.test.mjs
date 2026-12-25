// #493 Setup : solde, déblocage, branchement, univers complet, fusion de deux appareils, remise à zéro.
import { test } from "node:test";
import assert from "node:assert/strict";
import {
  CHIP_COUNT, ITEMS, SLOTS, affordable, balance, complete, countOwned, emptySetup, itemOf, itemsOf, mergeSetup, parseSetup, plug, pluggedAll, pluggedOf, spent, unlock, unlockLines,
} from "../../src/setupcore.ts";
import { emptySave, mergeSaves, parseSaveDoc, SAVE_SCHEMA } from "../../src/synccore.ts";

const relais = itemOf("frappe", "prod");
const baie = itemOf("decor", "prod");

test("20 puces, Git offert et branché par défaut", () => {
  assert.equal(CHIP_COUNT, 20);
  const s = emptySetup();
  assert.equal(countOwned(s), 5);
  assert.deepEqual(pluggedAll(s), { decor: "git", theme: "git", frappe: "git", curseur: "git", push: "git" });
});

test("prix : dans chaque emplacement, Git < Prod < Bureau 98 < Zero-day", () => {
  for (const { id } of SLOTS) {
    const p = itemsOf(id).map((i) => i.price);
    assert.equal(p[0], 0);
    for (let i = 1; i < p.length; i++) assert.ok(p[i] > p[i - 1], `${id} : ${p}`);
  }
  const world = (u) => ITEMS.filter((i) => i.id === u).reduce((n, i) => n + i.price, 0);
  assert.deepEqual(["git", "prod", "os98", "zero"].map(world), [0, 327680, 491520, 655360]);
  assert.equal(Math.min(...ITEMS.filter((i) => i.price).map((i) => i.price)), 32768);
});

test("solde : total gagné moins les puces débloquées", () => {
  const s = unlock(emptySetup(), relais, 80000, 1);
  assert.ok(s);
  assert.equal(spent(s), 65536);
  assert.equal(balance(80000, s), 80000 - 65536);
});

test("déblocage refusé sans assez de points, ou déjà débloquée", () => {
  assert.equal(unlock(emptySetup(), relais, 65535, 1), null);
  const s = unlock(emptySetup(), relais, 65536, 1);
  assert.equal(balance(65536, s), 0);
  assert.equal(unlock(s, relais, 1e9, 2), null);
  assert.equal(unlock(s, itemOf("frappe", "git"), 1e9, 2), null);
});

test("une puce verrouillée ne se branche pas ; une débloquée oui", () => {
  assert.equal(plug(emptySetup(), relais, 5), null);
  const s = plug(unlock(emptySetup(), relais, 1e6, 1), relais, 5);
  assert.equal(pluggedOf(s, "frappe"), "prod");
});

test("on mélange les univers ; l'univers complet n'arrive qu'avec la cinquième puce", () => {
  let s = emptySetup();
  for (const slot of ["decor", "theme", "frappe", "curseur"]) s = plug(unlock(s, itemOf(slot, "prod"), 1e6, 1), itemOf(slot, "prod"), 2);
  s = plug(unlock(s, itemOf("push", "os98"), 1e6, 1), itemOf("push", "os98"), 2);
  assert.equal(complete(pluggedAll(s)), null);
  s = plug(unlock(s, itemOf("push", "prod"), 1e6, 1), itemOf("push", "prod"), 3);
  assert.equal(complete(pluggedAll(s)), "prod");
  assert.equal(complete(pluggedAll(emptySetup())), "git");
});

test("puce à portée : une verrouillée coûte moins que le solde", () => {
  assert.equal(affordable(32767, emptySetup()), false);
  assert.equal(affordable(32768, emptySetup()), true);
});

test("deux appareils : toutes les puces, le dernier branchement gagne, solde jamais sous 0", () => {
  const a = plug(unlock(emptySetup(), relais, 80000, 10), relais, 20);
  const b = plug(unlock(emptySetup(), baie, 280000, 5), baie, 30);
  const bBeige = plug(unlock(b, itemOf("frappe", "os98"), 1e6, 6), itemOf("frappe", "os98"), 15);
  const m = mergeSetup(a, bBeige);
  assert.deepEqual(Object.keys(m.owned).sort(), ["decor-prod", "frappe-os98", "frappe-prod"]);
  assert.equal(pluggedOf(m, "frappe"), "prod"); // 20 > 15
  assert.equal(pluggedOf(m, "decor"), "prod");
  assert.deepEqual(mergeSetup(bBeige, a), m);
  assert.equal(balance(140000, m), 0);
  // même puce des deux côtés : la date la plus ancienne reste
  assert.equal(mergeSetup(unlock(emptySetup(), relais, 1e6, 9), unlock(emptySetup(), relais, 1e6, 4)).owned["frappe-prod"], 4);
});

test("puce inconnue (jeu plus récent) : gardée, mais Git est branché à sa place", () => {
  const s = parseSetup({ owned: { "frappe-neo": 3, "bad slug!": 1 }, plugged: { frappe: { v: "neo", at: 4 }, theme: { v: "prod", at: 2 } } });
  assert.deepEqual(s.owned, { "frappe-neo": 3 });
  assert.equal(s.plugged.frappe.v, "neo");
  assert.equal(pluggedOf(s, "frappe"), "git");
  assert.equal(pluggedOf(s, "theme"), "git"); // branchée mais pas débloquée
  assert.equal(spent(s), 0);
  assert.deepEqual(parseSetup(null), emptySetup());
});

test("historique : les puces débloquées, de la plus récente à la plus ancienne", () => {
  const s = unlock(unlock(emptySetup(), relais, 1e6, 1), baie, 1e6, 7);
  assert.deepEqual(unlockLines(s).map((l) => l.it.slug), ["decor-prod", "frappe-prod"]);
});

test("sauvegarde : format 3, le setup voyage et se fusionne ; un reset --hard l'emporte", () => {
  assert.equal(SAVE_SCHEMA, 3);
  const a = { ...emptySave(), setup: plug(unlock(emptySetup(), relais, 1e6, 1), relais, 2) };
  const parsed = parseSaveDoc(JSON.parse(JSON.stringify(a)));
  assert.equal(parsed.status, "ok");
  assert.deepEqual(parsed.save.setup, a.setup);
  assert.deepEqual(parseSaveDoc({ ...a, schema: 2, setup: undefined }).save.setup, emptySetup());
  const b = { ...emptySave(), setup: unlock(emptySetup(), baie, 1e6, 3) };
  assert.deepEqual(Object.keys(mergeSaves(a, b).setup.owned).sort(), ["decor-prod", "frappe-prod"]);
  const reset = { ...emptySave(), resets: 1 };
  assert.deepEqual(mergeSaves(a, reset).setup, emptySetup());
});
