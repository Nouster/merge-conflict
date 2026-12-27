import { test } from "node:test";
import assert from "node:assert/strict";
import { answer, bonusOf, emptyDefis, parseDefis, takeBonus } from "../../src/defiscore.ts";
import { SAVE_SCHEMA, canonical, emptySave, mergeSaves, parseSaveDoc, sameSave, saveBonus, saveBytes } from "../../src/synccore.ts";

// #404 Fusion de deux sauvegardes : une règle par donnée, puis les propriétés générales
const save = (patch = {}) => {
  const r = parseSaveDoc(JSON.parse(JSON.stringify({ ...emptySave(), ...patch })));
  assert.equal(r.status, "ok");
  return r.save;
};
/** Fusionne dans les deux sens : le résultat doit être le même. */
const merge = (a, b) => {
  const x = mergeSaves(save(a), save(b)), y = mergeSaves(save(b), save(a));
  assert.equal(canonical(x), canonical(y), "l'ordre de la synchro change le résultat");
  return x;
};

test("grilles : meilleur score et meilleurs checks pris séparément, plus grand nombre de parties", () => {
  const m = merge(
    { grids: { "git-1": { best: 900, stars: 1, plays: 4 }, "sql-1": { best: 10, stars: 0, plays: 1 } } },
    { grids: { "git-1": { best: 700, stars: 3, plays: 2 }, "poo-1": { best: 20, stars: 2, plays: 1 } } },
  );
  assert.deepEqual(m.grids, {
    "git-1": { best: 900, stars: 3, plays: 4 },
    "poo-1": { best: 20, stars: 2, plays: 1 },
    "sql-1": { best: 10, stars: 0, plays: 1 },
  });
});

test("notions débloquées et lues : réunies", () => {
  const m = merge({ unlocked: { git: ["LOG", "ADD"] }, read: { git: ["ADD"] } }, { unlocked: { git: ["LOG"], sql: ["JOIN"] }, read: { sql: ["JOIN"] } });
  assert.deepEqual(m.unlocked, { git: ["ADD", "LOG"], sql: ["JOIN"] });
  assert.deepEqual(m.read, { git: ["ADD"], sql: ["JOIN"] });
});

test("mots : meilleur résultat, date la plus récente, plus grands compteurs", () => {
  const w = (how, last, seen, errors) => ({ how, last, seen, errors });
  const m = merge(
    { words: { "git:LOG": w("revealed", "2026-12-20T10:00:00.000Z", 5, 0), "git:ADD": w("solo", "2026-12-01T00:00:00.000Z", 1, 0), "git:TAG": w(null, null, 0, 0) } },
    { words: { "git:LOG": w("token", "2026-12-19T10:00:00.000Z", 2, 3), "git:ADD": w("token", null, 1, 0), "git:TAG": w("token", "2026-12-02T00:00:00.000Z", 1, 1) } },
  );
  assert.deepEqual(m.words["git:LOG"], w("token", "2026-12-20T10:00:00.000Z", 5, 3));
  assert.deepEqual(m.words["git:ADD"], w("solo", "2026-12-01T00:00:00.000Z", 1, 0));
  assert.deepEqual(m.words["git:TAG"], w("token", "2026-12-02T00:00:00.000Z", 1, 1));
});

test("grade : le plus haut reste acquis", () => {
  assert.equal(merge({ grade: 4 }, { grade: 2 }).grade, 4);
  assert.equal(merge({}, { grade: 0 }).grade, 0);
});

const tested = (keys, used = []) => Object.fromEntries(keys.map((k) => [k, { seen: [0], tested: true, last: { idx: 0, choice: "vrai", ok: true }, ...(used.includes(k) ? { used: true } : {}) }]));
const keys = (p, n) => Array.from({ length: n }, (_, i) => `git/${p}${i}`);

test("vrai ou faux : fiches réunies, une ◆ toutes les 5 fiches testées", () => {
  const m = merge({ cards: tested(keys("A", 3)) }, { cards: tested(keys("B", 3)) });
  assert.equal(Object.keys(m.cards).length, 6);
  assert.equal(saveBonus(m), 1);
});

test("◆ dépensée sur un appareil : elle reste dépensée", () => {
  const same = keys("A", 5);
  assert.equal(saveBonus(merge({ cards: tested(same) }, { cards: tested(same, same) })), 0);
  // la même ◆ dépensée des deux côtés n'en coûte pas une deuxième
  assert.equal(saveBonus(merge({ cards: tested([...same, ...keys("B", 5)], same) }, { cards: tested(same, same) })), 1);
  // deux ◆ différentes dépensées chacune de son côté ne reviennent pas
  assert.equal(saveBonus(merge({ cards: tested(same, same) }, { cards: tested(keys("B", 5), keys("B", 5)) })), 0);
});

test("fiche ratée : testée ailleurs elle est testée, déjà libérée ailleurs elle se retente", () => {
  const waiting = { seen: [0], waiting: true, last: { idx: 0, choice: "faux", ok: false } };
  const done = { seen: [1], tested: true, last: { idx: 1, choice: "vrai", ok: true } };
  assert.deepEqual(merge({ cards: { k: waiting } }, { cards: { k: done } }).cards.k, { ...done, seen: [0, 1] });
  assert.deepEqual(merge({ cards: { k: waiting } }, { cards: { k: { seen: [0] } } }).cards.k, { seen: [0] });
  assert.deepEqual(merge({ cards: { k: waiting } }, { cards: { k: waiting } }).cards.k, waiting);
});

const inc = (day, slot, status, more = {}) => ({ n: 1, day, slot, at: 1, level: 1, theme: "git", width: 5, height: 5, words: [], status, ...more });
const hot = (device, incidents, more = {}) => ({ device, count: incidents.length, patch: 0, incidents, slots: incidents.map((i) => `${i.day}#${i.slot}`), hintSeen: false, ...more });

test("hotfix : incidents réunis, une victoire l'emporte, mêmes heures d'incident", () => {
  const m = merge(
    { hotfix: hot("bbb", [inc("2026-12-20", 0, "lost", { shown: true }), inc("2026-12-20", 1, "pending")], { patch: 3, count: 9 }) },
    { hotfix: hot("aaa", [inc("2026-12-20", 0, "won", { seconds: 50, tag: "v1.0.1" }), inc("2026-12-21", 0, "missed")], { patch: 1, hintSeen: true }) },
  ).hotfix;
  assert.equal(m.device, "aaa");
  assert.deepEqual([m.count, m.patch, m.hintSeen], [9, 3, true]);
  assert.deepEqual(m.incidents.map((i) => [i.n, i.day, i.slot, i.status]), [[7, "2026-12-20", 0, "won"], [8, "2026-12-20", 1, "pending"], [9, "2026-12-21", 0, "missed"]]);
  assert.equal(m.incidents[0].shown, true, "fin déjà vue : pas rejouée");
  assert.deepEqual(m.slots, ["2026-12-20#0", "2026-12-20#1", "2026-12-21#0"]);
});

test("hotfix : deux victoires, la plus rapide ; 6 incidents gardés au plus ; jamais ouvert d'un côté", () => {
  const won = (seconds) => ({ hotfix: hot("a", [inc("2026-12-20", 0, "won", { seconds })]) });
  assert.equal(merge(won(80), won(45)).hotfix.incidents[0].seconds, 45);
  const days = (from) => [0, 1, 2, 3, 4].map((i) => inc(`2026-12-${from + i}`, 0, "missed"));
  const m = merge({ hotfix: hot("a", days(10)) }, { hotfix: hot("b", days(13)) }).hotfix;
  assert.deepEqual(m.incidents.map((i) => i.day.slice(-2)), ["12", "13", "14", "15", "16", "17"]);
  assert.deepEqual(m.incidents.map((i) => i.n), [1, 2, 3, 4, 5, 6]);
  assert.equal(merge({}, { hotfix: hot("a", []) }).hotfix.device, "a");
});

test("pistes, aides et animations déjà vues : réunies ; git init terminé l'emporte sur passé", () => {
  const seen = { ...emptySave().seen };
  const m = merge({ seen: { ...seen, tracks: ["git"], tips: ["combo"], titles: ["git/LOG"] }, init: "skipped" }, { seen: { ...seen, tracks: ["sql"], tips: ["combo", "merge"], stickers: ["poo:contrib"] }, init: "done" });
  assert.deepEqual(m.seen, { ...seen, tracks: ["git", "sql"], tips: ["combo", "merge"], titles: ["git/LOG"], stickers: ["poo:contrib"] });
  assert.equal(m.init, "done");
});

test("pseudo, avatar, réglages et HEAD : le changement le plus récent", () => {
  const m = merge(
    { choices: { name: { v: "Zoé", at: 10 }, avatar: { v: "data:image/webp;base64,AA", at: 5 }, vibrations: { v: false, at: 1 }, head: { v: "git-1", at: 9 } }, headBy: { git: { v: "git-1", at: 9 } } },
    { choices: { name: { v: "Léo", at: 20 }, avatar: { v: null, at: 6 }, reducedMotion: { v: true, at: 0 }, head: { v: "sql-1", at: 3 } }, headBy: { git: { v: "git-2", at: 1 }, sql: { v: "sql-1", at: 3 } } },
  );
  assert.deepEqual(m.choices, { name: { v: "Léo", at: 20 }, avatar: { v: null, at: 6 }, vibrations: { v: false, at: 1 }, reducedMotion: { v: true, at: 0 }, head: { v: "git-1", at: 9 } });
  assert.deepEqual(m.headBy, { git: { v: "git-1", at: 9 }, sql: { v: "sql-1", at: 3 } });
  // à égalité de date, un départage fixe (vérifié dans les deux sens par merge)
  assert.ok(["a", "b"].includes(merge({ choices: { name: { v: "a", at: 1 } } }, { choices: { name: { v: "b", at: 1 } } }).choices.name.v));
});

test("git reset --hard : le compteur le plus haut gagne sans fusion", () => {
  const old = { grids: { "git-1": { best: 900, stars: 3, plays: 4 } }, grade: 5 };
  const reset = { resets: 1, grids: { "sql-1": { best: 5, stars: 0, plays: 1 } } };
  const m = merge(old, reset);
  assert.ok(sameSave(m, save(reset)));
  assert.equal(merge({ ...old, resets: 2 }, reset).grade, 5);
});

// ── Propriétés générales, sur des sauvegardes tirées au sort (graine fixe)
function rng(seed) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = Math.imul(a ^ (a >>> 15), a | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
function randomSave(r) {
  const int = (n) => Math.floor(r() * n);
  const one = (list) => list[int(list.length)];
  const some = (list) => list.filter(() => r() < 0.5);
  const dict = (ks, make) => Object.fromEntries(some(ks).map((k) => [k, make(k)]));
  const last = () => ({ idx: int(2), choice: one(["vrai", "faux"]), ok: r() < 0.5 });
  const stamp = (v) => ({ v, at: int(3) });
  const day = () => `2026-12-2${int(3)}`;
  return save({
    resets: r() < 0.15 ? 1 : 0,
    grids: dict(["a", "b", "c"], () => ({ best: int(3), stars: int(4), plays: int(3) })),
    unlocked: dict(["git", "sql"], () => some(["X", "Y", "Z"])),
    read: dict(["git", "sql"], () => some(["X", "Y"])),
    words: dict(["git:X", "git:Y"], () => ({ last: one([null, "2026-01-01", "2026-02-01"]), how: one([null, "solo", "token", "revealed"]), seen: int(3), errors: int(3) })),
    grade: int(4) - 1,
    cards: dict([..."abcdefghijkl"], () => one([{ seen: [int(2)], tested: true, last: last(), ...(r() < 0.5 ? { used: true } : {}) }, { seen: [int(2)], waiting: true, last: last() }, { seen: [int(2)] }])),
    cardHints: { hinted: r() < 0.5, failNoted: r() < 0.5 },
    hotfix: r() < 0.3 ? null : hot(one(["x", "y", "z"]), Array.from({ length: int(5) }, () => inc(day(), int(2), one(["pending", "won", "lost", "missed"]), { seconds: int(3), ...(r() < 0.5 ? { shown: true } : {}), ...(r() < 0.5 ? { startedAt: int(3) } : {}) })), { count: int(12), patch: int(4) }),
    seen: { tracks: some(["git", "sql"]), tips: some(["a", "b"]), met: some(["a", "b"]), helpRead: [], titles: some(["t"]), merges: [], full: some(["git-1"]), stickers: [] },
    ...(r() < 0.6 ? { init: one(["done", "skipped"]) } : {}),
    choices: dict(["name", "head"], () => stamp(one(["p", "q"]))),
    headBy: dict(["git", "sql"], () => stamp(one(["p", "q"]))),
    pending: dict(["a", "b"], () => ({ at: int(3), save: one([null, { v: 1, elapsedMs: 1 }, { v: 1, elapsedMs: int(3), score: int(3) }]) })),
    history: some(["old:a", "old:b", "x1", "x2", "x3"]).map((id) => ({ id, at: id.startsWith("old:") ? 0 : 1 + int(3), grid: one(["a", "b"]), pts: 1 + int(3), ...(r() < 0.5 ? { from: int(3) } : {}), ...(r() < 0.3 ? { duel: one(["Lina#1", "Kira#2"]) } : {}) })),
  });
}

test("fusion commutative, associative et idempotente", () => {
  const r = rng(404);
  for (let i = 0; i < 2000; i++) {
    const [a, b, c] = [randomSave(r), randomSave(r), randomSave(r)];
    const ab = mergeSaves(a, b);
    assert.equal(canonical(mergeSaves(b, a)), canonical(ab));
    assert.equal(canonical(mergeSaves(a, a)), canonical(a));
    assert.equal(canonical(mergeSaves(ab, b)), canonical(ab));
    assert.equal(canonical(mergeSaves(ab, c)), canonical(mergeSaves(a, mergeSaves(b, c))));
    // le document fusionné se relit à l'identique
    assert.equal(canonical(parseSaveDoc(JSON.parse(JSON.stringify(ab))).save), canonical(ab));
  }
});

test("la fusion ne perd ni grille, ni notion, ni grade", () => {
  const r = rng(7);
  for (let i = 0; i < 500; i++) {
    const [a, b] = [randomSave(r), randomSave(r)];
    if (a.resets !== b.resets) continue;
    const m = mergeSaves(a, b);
    for (const s of [a, b]) {
      assert.ok(m.grade >= s.grade);
      for (const [k, g] of Object.entries(s.grids)) assert.ok(m.grids[k].best >= g.best && m.grids[k].stars >= g.stars && m.grids[k].plays >= g.plays);
      for (const [t, list] of Object.entries(s.unlocked)) assert.ok(list.every((n) => m.unlocked[t].includes(n)));
    }
  }
});

// ── Relecture
test("relecture : format plus récent refusé, document abîmé ignoré morceau par morceau", () => {
  assert.deepEqual(parseSaveDoc({ ...emptySave(), schema: SAVE_SCHEMA + 1 }), { status: "newer" });
  for (const bad of [null, "x", [], {}, { schema: "1" }, { schema: 0 }]) assert.deepEqual(parseSaveDoc(bad), { status: "broken" });
  const s = save({ grids: { a: { best: -5, stars: 9, plays: "x" }, b: null }, words: { w: 3 }, cards: { k: null }, unlocked: { git: "X", sql: ["A", 2] }, hotfix: { device: 3 }, choices: { avatar: { v: "https://x", at: 1 }, name: { v: 3 } } });
  assert.deepEqual(s.grids, { a: { best: 0, stars: 3, plays: 0 }, b: { best: 0, stars: 0, plays: 0 } });
  assert.deepEqual(s.unlocked, { git: [], sql: ["A"] });
  assert.equal(s.hotfix, null);
  assert.deepEqual(s.choices, {});
});

test("taille : comptée comme Postgres (jsonb::text)", () => {
  assert.equal(saveBytes({ a: 1, b: [1, 2], c: "é" }), Buffer.byteLength('{"a": 1, "b": [1, 2], "c": "é"}'));
  assert.equal(saveBytes({}), 2);
});

// ── ◆ dépensées sur l'appareil (defiscore)
test("◆ : dépenser marque les fiches, et les anciennes données reprennent leurs ◆ déjà dépensées", () => {
  let s = emptyDefis();
  for (const k of keys("A", 5)) s = answer(s, k, true).state;
  assert.equal(s.bonus, 1);
  assert.equal(bonusOf(s.cards), 1);
  const spent = takeBonus(s).state;
  assert.equal(bonusOf(spent.cards), 0);
  assert.equal(Object.values(spent.cards).filter((c) => c.used).length, 5);
  const old = parseDefis({ cards: tested(keys("A", 12)), bonus: 1 });
  assert.equal(old.bonus, 1);
  assert.equal(bonusOf(old.cards), 1);
  assert.equal(Object.values(old.cards).filter((c) => c.used).length, 5);
});

test("⚡ du QCM : gardé quand un seul appareil l'a", () => {
  const card = { seen: [0], tested: true };
  assert.equal(merge({ cards: { "git/A": card } }, { cards: { "git/A": { ...card, flash: true } } }).cards["git/A"].flash, true);
});

test("grilles en pause : la plus récente en entier, une grille finie ne revient pas", () => {
  const old = { at: 10, save: { v: 1, score: 100, elapsedMs: 9000 } };
  const recent = { at: 20, save: { v: 1, score: 50, elapsedMs: 100 } };
  assert.deepEqual(merge({ pending: { "git-1": old } }, { pending: { "git-1": recent } }).pending, { "git-1": recent });
  const done = { at: 30, save: null };
  assert.deepEqual(merge({ pending: { "git-1": recent } }, { pending: { "git-1": done } }).pending, { "git-1": done });
  // rejouée après avoir été finie : elle revient
  assert.deepEqual(merge({ pending: { "git-1": done } }, { pending: { "git-1": { ...old, at: 40 } } }).pending["git-1"].at, 40);
});

test("⚡ du QCM : gardé quand un seul appareil l'a", () => {
  const card = { seen: [0], tested: true };
  assert.equal(merge({ cards: { "git/A": card } }, { cards: { "git/A": { ...card, flash: true } } }).cards["git/A"].flash, true);
});

test("grilles en pause : les 30 plus récentes, les finies gardées à part", () => {
  const pending = Object.fromEntries(Array.from({ length: 35 }, (_, i) => [`g-${i}`, { at: i + 1, save: { v: 1 } }]));
  const m = merge({ pending }, { pending: { fini: { at: 1, save: null } } });
  assert.equal(Object.keys(m.pending).length, 31);
  assert.ok(!m.pending["g-4"] && m.pending["g-5"] && m.pending.fini);
});

test("une sauvegarde au format 3 se relit sans grille en pause", () => {
  const { pending: _, ...old } = emptySave();
  assert.deepEqual(parseSaveDoc({ ...old, schema: 3 }).save.pending, {});
});

// #633 Barème v5 : une sauvegarde au format 5 porte des points v4, qu'aucun appareil ne doit faire revenir
test("#633 sauvegarde au barème v4 : records, historique, achats et grilles en pause à zéro ; notions et grades gardés", () => {
  const v4 = {
    ...emptySave(),
    schema: 5,
    grids: { "git-1": { best: 23000, stars: 3, plays: 4 } },
    unlocked: { git: ["COMMIT", "MERGE"] },
    words: { "git:COMMIT": { last: "2026-12-01", how: "solo", seen: 2, errors: 0 } },
    grade: 4,
    history: [{ id: "a0", at: 5, grid: "git-1", pts: 23000 }],
    setup: { owned: { "frappe-prod": 3 }, plugged: { frappe: { v: "prod", at: 4 } } },
    pending: { "git-2": { at: 9, save: { score: 900 } }, "exam:5": { at: 9, save: { attempt: 1 } } },
  };
  const s = parseSaveDoc(JSON.parse(JSON.stringify(v4))).save;
  assert.deepEqual(s.grids, { "git-1": { best: 0, stars: 3, plays: 4 } });
  assert.deepEqual(s.history, []);
  assert.deepEqual(s.setup.owned, {});
  assert.deepEqual(Object.keys(s.pending), ["exam:5"]);
  assert.deepEqual(s.unlocked, { git: ["COMMIT", "MERGE"] });
  assert.equal(s.grade, 4);
  assert.equal(s.words["git:COMMIT"].how, "solo");

  // fusion avec un appareil déjà au barème v5 : ses records v5 seuls restent, dans les deux sens
  const v5 = save({ grids: { "git-1": { best: 9000, stars: 2, plays: 1 } }, history: [{ id: "b0", at: 7, grid: "git-1", pts: 9000 }] });
  for (const m of [mergeSaves(s, v5), mergeSaves(v5, s)]) {
    assert.deepEqual(m.grids["git-1"], { best: 9000, stars: 3, plays: 4 });
    assert.deepEqual(m.history.map((l) => l.id), ["b0"]);
    assert.deepEqual(m.setup.owned, {});
    assert.equal(m.grade, 4);
  }
  // relue au format 6, la sauvegarde garde ses points
  assert.equal(save({ grids: { "git-1": { best: 9000, stars: 2, plays: 1 } } }).grids["git-1"].best, 9000);
});
