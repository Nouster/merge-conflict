import { test } from "node:test";
import assert from "node:assert/strict";
import { answer, emptyDefis, parseDefis, takeBonus } from "../../src/defiscore.ts";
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

/** Sauvegarde d'avant les compteurs (#684) : ses ◆ se déduisent des fiches. */
const v6 = (cards) => ({ schema: 6, cards });

test("#684 sauvegardes d'avant les compteurs : fiches réunies, une ◆ toutes les 5 fiches testées", () => {
  const m = merge(v6(tested(keys("A", 3))), v6(tested(keys("B", 3))));
  assert.equal(Object.keys(m.cards).length, 6);
  assert.equal(saveBonus(m), 1);
});

test("#684 ◆ dépensée avant les compteurs : elle reste dépensée", () => {
  const same = keys("A", 5);
  assert.equal(saveBonus(merge(v6(tested(same)), v6(tested(same, same)))), 0);
  // la même ◆ dépensée des deux côtés n'en coûte pas une deuxième
  assert.equal(saveBonus(merge(v6(tested([...same, ...keys("B", 5)], same)), v6(tested(same, same)))), 1);
  // deux ◆ différentes dépensées chacune de son côté ne reviennent pas
  assert.equal(saveBonus(merge(v6(tested(same, same)), v6(tested(keys("B", 5), keys("B", 5))))), 0);
});

// ── #684 Compteurs de ◆ : l'état d'un appareil, joué puis synchronisé
const device = (me, from = emptyDefis()) => ({ ...from, me });
const play = (s, n, p, ok = true) => Array.from({ length: n }).reduce((acc, _, i) => answer(acc, `git/${p}${i}`, ok).state, s);
const doc = (s) => save({ cards: s.cards, counts: s.counts });
/** L'appareil après avoir reçu `m` : comme `apply` dans savedoc. */
const receive = (s, m) => parseDefis(JSON.parse(JSON.stringify({ cards: m.cards, counts: m.counts, me: s.me })));
const synced = (...all) => all.map((s) => receive(s, all.map(doc).reduce(mergeSaves)));

test("#684 réponses de deux appareils : toutes comptées, une seule fois, même en resynchronisant", () => {
  let [a, b] = synced(play(device("a"), 7, "A"), play(device("b"), 6, "B"));
  assert.deepEqual([a.good, a.bonus, b.good, b.bonus], [13, 2, 13, 2]);
  [a, b] = synced(...synced(a, b));
  assert.equal(a.good, 13);
  // la même fiche testée des deux côtés : deux bonnes réponses
  [a, b] = synced(answer(a, "git/Z", true).state, answer(b, "git/Z", true).state);
  assert.deepEqual([a.good, a.tested, b.bonus], [15, 14, 3]);
});

test("#684 ◆ dépensée sur un appareil : elle le reste après la synchro", () => {
  let [a, b] = synced(play(device("a"), 10, "A"), device("b"));
  assert.equal(b.bonus, 2);
  b = takeBonus(b, 1).state;
  [a, b] = synced(a, b);
  assert.deepEqual([a.bonus, b.bonus], [1, 1]);
});

test("#684 la même dernière ◆ dépensée hors ligne des deux côtés : réserve à 0, et les 5 réponses suivantes en donnent une", () => {
  let [a, b] = synced(play(device("a"), 5, "A"), device("b"));
  [a, b] = synced(takeBonus(a).state, takeBonus(b).state);
  assert.deepEqual([a.bonus, b.bonus], [0, 0]);
  // chacun répond hors ligne : l'écart n'est effacé qu'une fois
  [a, b] = synced(play(a, 5, "C"), play(b, 5, "D"));
  assert.deepEqual([a.good, a.bonus, b.bonus], [15, 2, 2]);
});

test("#684 deux appareils reprennent chacun les mêmes fiches : l'ancienne progression compte une fois", () => {
  const cards = tested(keys("O", 12)), before = { cards, bonus: 1 };
  const server = parseSaveDoc({ ...emptySave(), ...v6(tested(keys("O", 12), keys("O", 12).sort().slice(0, 5))) }).save;
  let a = device("a", parseDefis(before)), b = device("b", parseDefis(before));
  a = answer(a, "git/NEW", true).state; // première validation depuis la reprise
  [a, b] = synced(a, b);
  assert.deepEqual([a.good, a.bonus, b.good, b.bonus], [13, 1, 13, 1]);
  const m = mergeSaves(doc(a), server); // le serveur porte encore l'ancien format
  assert.deepEqual([receive(a, m).good, saveBonus(m)], [13, 1]);
});

test("#684 git reset --hard : les compteurs de tous les appareils repartent de zéro", () => {
  const a = doc(play(device("a"), 12, "A")), reset = save({ resets: 1 });
  const m = mergeSaves(a, reset);
  assert.deepEqual([m.counts, saveBonus(m)], [{ by: {}, extra: 0 }, 0]);
  const next = play(receive(device("a"), m), 5, "B");
  assert.equal(saveBonus(mergeSaves(save({ resets: 1, cards: next.cards, counts: next.counts }), a)), 1);
});

test("#684 synchros dans n'importe quel ordre : aucune réponse perdue ni comptée deux fois, réserve jamais négative", () => {
  const r = rng(684), int = (n) => Math.floor(r() * n);
  for (let i = 0; i < 200; i++) {
    let server = emptySave(), good = 0, spent = 0;
    const all = ["a", "b", "c"].map((id) => device(id));
    for (let step = 0; step < 40; step++) {
      const d = int(3);
      if (r() < 0.6) {
        const ok = r() < 0.7;
        all[d] = answer(all[d], `git/${int(8)}`, ok, false, step).state;
        good += ok ? 1 : 0;
      } else if (r() < 0.4) {
        const t = takeBonus(all[d], 1 + int(3));
        all[d] = t.state;
        spent += t.bonus;
      } else {
        server = mergeSaves(doc(all[d]), server);
        all[d] = receive(all[d], server);
      }
      assert.ok(all[d].bonus >= 0);
    }
    const end = all.map(doc).reduce(mergeSaves, server);
    const s = receive(all[0], end);
    assert.equal(s.good, good);
    assert.equal(s.bonus, Math.max(0, Math.floor(good / 5) + end.counts.extra - spent));
    assert.ok(end.counts.extra <= spent);
  }
});

test("fiche ratée : testée ailleurs elle est testée, déjà libérée ailleurs elle se retente", () => {
  const waiting = { seen: [0], waiting: true, last: { idx: 0, choice: "faux", ok: false } };
  const done = { seen: [1], tested: true, last: { idx: 1, choice: "vrai", ok: true } };
  const once = { at: 0, asks: 1 }; // déjà tentée avant #684
  assert.deepEqual(merge({ cards: { k: waiting } }, { cards: { k: done } }).cards.k, { ...done, seen: [0, 1], ...once });
  assert.deepEqual(merge({ cards: { k: waiting } }, { cards: { k: { seen: [0] } } }).cards.k, { seen: [0], ...once });
  assert.deepEqual(merge({ cards: { k: waiting } }, { cards: { k: waiting } }).cards.k, { ...waiting, ...once });
});

test("#684 file : le rang et la formulation suivent la dernière fois posée, sur l'appareil où elle l'a été", () => {
  const m = merge({ cards: { k: { seen: [0], tested: true, at: 20, asks: 2 } } }, { cards: { k: { seen: [0], waiting: true, at: 10, asks: 5 } } }).cards.k;
  assert.deepEqual(m, { seen: [0], tested: true, at: 20, asks: 2 });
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
  const m = merge({ seen: { ...seen, tracks: ["git"], tips: ["combo"], titles: ["git/LOG"] }, init: "skipped" }, { seen: { ...seen, tracks: ["sql"], tips: ["combo", "merge"] }, init: "done" });
  assert.deepEqual(m.seen, { ...seen, tracks: ["git", "sql"], tips: ["combo", "merge"], titles: ["git/LOG"] });
  assert.equal(m.init, "done");
});

test("#694 une ancienne sauvegarde avec la liste des stickers vus se lit et se fusionne, sans la garder", () => {
  const seen = { ...emptySave().seen, tracks: ["git"] };
  const m = merge({ seen: { ...seen, stickers: ["poo:contrib"] } }, { seen: { ...seen, tracks: ["sql"] } });
  assert.deepEqual(m.seen, { ...seen, tracks: ["git", "sql"] });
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
    grids: dict(["a", "b", "c"], () => ({ best: int(3), ...one([{ stars: 0 }, { stars: 1 }, { stars: 1, won: 1 }, { stars: 2 }, { stars: 2, won: 3 }, { stars: 2, won: 5 }, { stars: 3 }, { stars: 3, won: 7 }]), plays: int(3) })),
    unlocked: dict(["git", "sql"], () => some(["X", "Y", "Z"])),
    read: dict(["git", "sql"], () => some(["X", "Y"])),
    words: dict(["git:X", "git:Y"], () => ({ last: one([null, "2026-01-01", "2026-02-01"]), how: one([null, "solo", "token", "revealed"]), seen: int(3), errors: int(3) })),
    grade: int(4) - 1,
    cards: dict([..."abcdefghijkl"], () => one([{ seen: [int(2)], tested: true, last: last(), ...(r() < 0.5 ? { old: true, ...(r() < 0.5 ? { used: true } : {}) } : {}), at: int(3), asks: int(3) }, { seen: [int(2)], waiting: true, last: last(), at: int(3), asks: int(3) }, { seen: [int(2)] }])),
    counts: { by: dict(["d1", "d2", "d3"], () => ({ good: int(9), spent: int(3) })), extra: int(2) },
    cardHints: { hinted: r() < 0.5, failNoted: r() < 0.5 },
    hotfix: r() < 0.3 ? null : hot(one(["x", "y", "z"]), Array.from({ length: int(5) }, () => inc(day(), int(2), one(["pending", "won", "lost", "missed"]), { seconds: int(3), ...(r() < 0.5 ? { shown: true } : {}), ...(r() < 0.5 ? { startedAt: int(3) } : {}) })), { count: int(12), patch: int(4) }),
    seen: { tracks: some(["git", "sql"]), tips: some(["a", "b"]), met: some(["a", "b"]), helpRead: [], titles: some(["t"]), merges: [], full: some(["git-1"]) },
    ...(r() < 0.6 ? { init: one(["done", "skipped"]) } : {}),
    choices: dict(["name", "head"], () => stamp(one(["p", "q"]))),
    headBy: dict(["git", "sql"], () => stamp(one(["p", "q"]))),
    pending: dict(["a", "b"], () => ({ at: int(3), save: one([null, { v: 1, elapsedMs: 1 }, { v: 1, elapsedMs: int(3), score: int(3) }]) })),
    history: some(["old:a", "old:b", "x1", "x2", "x3"]).map((id) => ({ id, at: id.startsWith("old:") ? 0 : 1 + int(3), grid: one(["a", "b"]), pts: 1 + int(3), ...(r() < 0.5 ? { from: int(3) } : {}), ...(r() < 0.3 ? { duel: one(["Lina#1", "Kira#2"]) } : {}) })),
  });
}

test("#692 lesquels des checks : le côté qui en a le plus, jamais la réunion ; à égalité, le même choix des deux côtés", () => {
  const g = (stars, won) => save({ grids: { "git-1": { best: 1, stars, plays: 1, ...(won ? { won } : {}) } } });
  const both = (a, b) => {
    const m = mergeSaves(a, b);
    assert.ok(sameSave(m, mergeSaves(b, a)));
    return m.grids["git-1"];
  };
  assert.deepEqual(both(g(2, 3), g(2, 5)), { best: 1, stars: 2, won: 5, plays: 1 });
  assert.deepEqual(both(g(1, 1), g(2, 3)), { best: 1, stars: 2, won: 3, plays: 1 });
  assert.deepEqual(both(g(2), g(2, 3)), { best: 1, stars: 2, won: 3, plays: 1 });
  assert.deepEqual(both(g(3), g(2, 3)), { best: 1, stars: 3, plays: 1 });
  assert.deepEqual(g(2, 7).grids["git-1"], { best: 1, stars: 2, plays: 1 }); // masque incohérent
});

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
