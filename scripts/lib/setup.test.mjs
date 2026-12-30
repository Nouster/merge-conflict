// #493 Setup : solde, déblocage, branchement, univers complet, fusion de deux appareils, remise à zéro.
import { test } from "node:test";
import assert from "node:assert/strict";
import {
  CHIP_COUNT, ITEMS, SLOTS, SYMBOLS, WON, activeLook, affordable, balance, complete, emptySetup, itemOf, itemsOf, mergeSetup, newlyAffordable, owns, parseSetup, plug, pluggedAll, pluggedOf, plugWorld, ownedIn, spent, trayOf, unlock, unlockLines, wonAt, wonSlugs,
} from "../../src/setupcore.ts";
import { emptySave, mergeSaves, parseSaveDoc, SAVE_SCHEMA } from "../../src/synccore.ts";

const relais = itemOf("frappe", "prod");
const baie = itemOf("decor", "prod");

test("40 puces, Git offert et branché par défaut", () => {
  assert.equal(CHIP_COUNT, 40);
  const s = emptySetup();
  assert.deepEqual(pluggedAll(s), { decor: "git", theme: "git", frappe: "git", combo: "git", curseur: "git", push: "git", merge: "git", cascade: "git" });
});

test("prix : dans chaque emplacement, Git < Prod < Bureau 98 < Zero-day < Kernel", () => {
  for (const { id } of SLOTS) {
    const p = itemsOf(id).map((i) => i.price);
    assert.equal(p.length, 5);
    assert.equal(p[0], 0);
    for (let i = 1; i < p.length; i++) assert.ok(p[i] > p[i - 1], `${id} : ${p}`);
  }
  const world = (u) => ITEMS.filter((i) => i.id === u).reduce((n, i) => n + i.price, 0);
  assert.deepEqual(["git", "prod", "os98", "zero", "kernel"].map(world), [0, 229376, 344064, 458752, 573440]);
  assert.equal(Math.min(...ITEMS.filter((i) => i.price).map((i) => i.price)), 16384, "#633 prix divisés par 2");
});

test("solde : total gagné moins les puces débloquées", () => {
  const s = unlock(emptySetup(), relais, 80000, 1);
  assert.ok(s);
  assert.equal(spent(s), 32768);
  assert.equal(balance(80000, s), 80000 - 32768);
});

test("déblocage refusé sans assez de points, ou déjà débloquée", () => {
  assert.equal(unlock(emptySetup(), relais, 32767, 1), null);
  const s = unlock(emptySetup(), relais, 32768, 1);
  assert.equal(balance(32768, s), 0);
  assert.equal(unlock(s, relais, 1e9, 2), null);
  assert.equal(unlock(s, itemOf("frappe", "git"), 1e9, 2), null);
});

test("une puce verrouillée ne se branche pas ; une débloquée oui", () => {
  assert.equal(plug(emptySetup(), relais, 5), null);
  const s = plug(unlock(emptySetup(), relais, 1e6, 1), relais, 5);
  assert.equal(pluggedOf(s, "frappe"), "prod");
});

test("on mélange les univers ; l'univers complet n'arrive qu'avec la huitième puce", () => {
  let s = emptySetup();
  // les cinq emplacements d'avant #530 ne suffisent plus
  for (const slot of ["decor", "theme", "frappe", "curseur", "push"]) s = plug(unlock(s, itemOf(slot, "prod"), 1e6, 1), itemOf(slot, "prod"), 2);
  assert.equal(complete(pluggedAll(s)), null);
  for (const slot of ["combo", "merge", "cascade"]) s = plug(unlock(s, itemOf(slot, "prod"), 1e6, 1), itemOf(slot, "prod"), 2);
  s = plug(unlock(s, itemOf("push", "os98"), 1e6, 1), itemOf("push", "os98"), 3);
  assert.equal(complete(pluggedAll(s)), null);
  s = plug(s, itemOf("push", "prod"), 4);
  assert.equal(complete(pluggedAll(s)), "prod");
  assert.equal(complete(pluggedAll(emptySetup())), "git");
});

test("sauvegarde d'avant Combo, Merge et Cascade : ses puces restent, les nouveaux emplacements sont sur Git", () => {
  const old = parseSetup({ owned: { "decor-prod": 1, "frappe-prod": 2 }, plugged: { decor: { v: "prod", at: 1 }, frappe: { v: "prod", at: 2 } } });
  assert.deepEqual(pluggedAll(old), { decor: "prod", theme: "git", frappe: "prod", combo: "git", curseur: "git", push: "git", merge: "git", cascade: "git" });
  const eclats = itemOf("cascade", "kernel");
  const recent = plug(unlock(emptySetup(), eclats, 1e6, 5), eclats, 6);
  for (const m of [mergeSetup(old, recent), mergeSetup(recent, old)]) {
    assert.deepEqual(Object.keys(m.owned).sort(), ["cascade-kernel", "decor-prod", "frappe-prod"]);
    assert.equal(pluggedOf(m, "cascade"), "kernel");
    assert.equal(pluggedOf(m, "decor"), "prod");
    assert.equal(pluggedOf(m, "merge"), "git");
  }
});

test("Kernel : des signes seulement, jamais une lettre ni un chiffre", () => {
  assert.match(SYMBOLS, /^[!-/:-@[-`{-~]+$/);
});

test("puce à portée : une verrouillée coûte moins que le solde", () => {
  assert.deepEqual(affordable(16383, emptySetup()), []);
  assert.ok(affordable(16384, emptySetup()).length > 0);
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

test("puce inconnue dans un nouvel emplacement : gardée par la sauvegarde et la fusion", () => {
  const s = parseSetup({ owned: { "cascade-neo": 3 }, plugged: { cascade: { v: "neo", at: 4 } } });
  const m = mergeSetup(s, emptySetup());
  assert.deepEqual(m.owned, { "cascade-neo": 3 });
  assert.equal(m.plugged.cascade.v, "neo");
  assert.equal(pluggedOf(m, "cascade"), "git");
});

test("historique : les puces débloquées, de la plus récente à la plus ancienne", () => {
  const s = unlock(unlock(emptySetup(), relais, 1e6, 1), baie, 1e6, 7);
  assert.deepEqual(unlockLines(s).map((l) => l.it.slug), ["decor-prod", "frappe-prod"]);
});

test("sauvegarde : format 3, le setup voyage et se fusionne ; un reset --hard l'emporte", () => {
  assert.ok(SAVE_SCHEMA >= 3);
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

// #551 Univers gagnés aux examens
const withWon = (grade) => ({ owned: Object.fromEntries(wonSlugs(grade).map((x) => [x, 1])), plugged: {} });

test("univers gagnés : les examens 3, 6, 9 et 12, et aucun autre", () => {
  assert.deepEqual(WON.map((u) => [u.grade, u.name]), [[3, "Silicium"], [6, "Réseau"], [9, "IA"], [12, "Quantique"]]);
  for (let g = 0; g <= 12; g++) assert.equal(wonAt(g)?.grade, g && g % 3 === 0 ? g : undefined);
});

test("univers gagnés : le grade déjà atteint donne tous les univers d'avant, 8 puces chacun", () => {
  for (const [grade, worlds] of [[-1, 0], [0, 0], [2, 0], [3, 1], [5, 1], [6, 2], [9, 3], [11, 3], [12, 4]]) assert.equal(wonSlugs(grade).length, worlds * 8, `grade ${grade}`);
  assert.deepEqual(wonSlugs(3), SLOTS.map((s) => `${s.id}-silicium`));
});

test("univers gagnés : jamais en vente, même avec tous les points du monde", () => {
  for (const it of ITEMS.filter((i) => i.won)) {
    assert.equal(owns(emptySetup(), it), false);
    assert.equal(unlock(emptySetup(), it, Number.MAX_SAFE_INTEGER, 1), null);
    assert.equal(plug(emptySetup(), it, 1), null);
  }
});

test("univers gagnés : hors des compteurs, verrouillés en fin de tiroir avant d'être gagnés, puis en tête", () => {
  assert.equal(spent(withWon(12)), 0);
  for (const s of SLOTS) {
    assert.equal(itemsOf(s.id).length, 5);
    assert.deepEqual(trayOf(emptySetup(), s.id).map((i) => i.id), ["git", "prod", "os98", "zero", "kernel", "silicium", "reseau", "ia", "quantique"]);
    assert.deepEqual(trayOf(withWon(6), s.id).map((i) => i.id), ["reseau", "silicium", "git", "prod", "os98", "zero", "kernel", "ia", "quantique"]);
  }
  // toute la boutique achetée : plus rien à portée, même si des univers restent à gagner
  const all = { owned: Object.fromEntries(ITEMS.filter((i) => !i.won).map((i) => [i.slug, 1])), plugged: {} };
  assert.deepEqual(affordable(Number.MAX_SAFE_INTEGER, all), []);
});

test("« Brancher l'univers » : les 8 puces d'un coup, ou rien s'il n'est pas gagné", () => {
  const s = plugWorld(withWon(3), "silicium", 5);
  assert.equal(complete(pluggedAll(s)), "silicium");
  assert.ok(SLOTS.every((x) => s.plugged[x.id].at === 5));
  assert.equal(plugWorld(withWon(3), "reseau", 5), null);
});

test("#702 un univers à moitié débloqué : on compte et on branche seulement ses puces", () => {
  const s = { owned: { "theme-prod": 1, "push-prod": 1 }, plugged: { merge: { v: "os98", at: 1 }, push: { v: "os98", at: 1 } } };
  assert.equal(ownedIn(s, "prod").length, 2);
  assert.equal(ownedIn(s, "git").length, 8);
  const after = plugWorld(s, "prod", 5);
  assert.deepEqual(after.plugged, { merge: { v: "os98", at: 1 }, push: { v: "prod", at: 5 }, theme: { v: "prod", at: 5 } });
  assert.equal(plugWorld(s, "kernel", 5), null);
});

test("#552 look : automatique tant que rien n'est choisi, puis le choix du joueur", () => {
  const owned = ["silicium", "reseau"];
  assert.equal(activeLook(undefined, undefined, "git", owned), undefined);
  assert.equal(activeLook(undefined, undefined, "silicium", owned).id, "silicium", "branché avant les looks");
  assert.equal(activeLook(undefined, "reseau", "git", owned).id, "reseau", "reste après avoir débranché");
  assert.equal(activeLook("silicium", "reseau", "reseau", owned).id, "silicium");
  assert.equal(activeLook("none", "reseau", "reseau", owned), undefined);
  assert.equal(activeLook("ia", undefined, "git", owned), undefined, "pas encore gagné");
});

test("#552 look : synchronisé entre deux appareils, le choix le plus récent gagne", () => {
  const save = (choices) => parseSaveDoc({ schema: SAVE_SCHEMA, choices }).save;
  const m = mergeSaves(save({ look: { v: "none", at: 9 }, autoLook: { v: "ia", at: 1 } }), save({ look: { v: "ia", at: 5 }, autoLook: { v: "reseau", at: 2 } }));
  assert.equal(m.choices.look.v, "none");
  assert.equal(m.choices.autoLook.v, "reseau");
});

test("#693 puces nouvelles : après un gain, jamais après un achat ni au premier lancement", () => {
  const seen = affordable(16384, emptySetup());
  assert.deepEqual(newlyAffordable(seen, null), []); // premier lancement : tout est connu
  assert.deepEqual(newlyAffordable(seen, seen), []); // rien de gagné depuis la visite
  const more = affordable(60000, emptySetup());
  const fresh = newlyAffordable(more, seen);
  assert.equal(fresh.length, more.length - seen.length);
  assert.ok(fresh.length > 0 && !fresh.some((slug) => seen.includes(slug)));
  // achat dans le Setup : en partant, ce qui reste à portée est noté
  const bought = unlock(emptySetup(), ITEMS.find((i) => i.slug === seen[0]), 60000, 1);
  const left = affordable(60000, bought);
  assert.deepEqual(newlyAffordable(left, left), []);
  // une puce redevenue chère, puis de nouveau à portée : elle est nouvelle
  assert.deepEqual(newlyAffordable(seen, []), seen);
});
