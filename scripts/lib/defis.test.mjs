import { test } from "node:test";
import assert from "node:assert/strict";
import { answer, cardKey, emptyDefis, isNew, parseDefis, release, statusOf, takeBonus } from "../../src/defiscore.ts";

// #214 #562 #684 Test des fiches : testée du premier coup, ◆ toutes les 5 bonnes réponses, révisions comprises

const K = cardKey("git", "COMMIT");
const copy = (x) => JSON.parse(JSON.stringify(x));
/** Répond `n` fois juste, sur des fiches `p0`, `p1`… */
const good = (s, n, p = "x") => Array.from({ length: n }).reduce((acc, _, i) => answer(acc, `git/${p}${i}`, true).state, s);
const old = (n) => Object.fromEntries(Array.from({ length: n }, (_, i) => [`git/O${String(i).padStart(2, "0")}`, { seen: [0], tested: true }]));

test("bonne réponse : la fiche est testée, et compte", () => {
  const { state: s } = answer(emptyDefis(), K, true);
  assert.equal(statusOf(s, K), "tested");
  assert.deepEqual([s.tested, s.good, s.bonus], [1, 1, 0]);
  assert.equal(isNew(emptyDefis(), K), true);
  assert.equal(isNew(s, K), false);
});

test("erreur : pas de pénalité, ↻ jusqu'à la prochaine fin de grille ; le rang et la formulation restent", () => {
  const { state: s } = answer(good(emptyDefis(), 3), K, false, false, 50);
  assert.deepEqual([s.good, s.tested, s.failNoted], [3, 3, true]); // une erreur ne vide jamais la jauge
  assert.equal(statusOf(s, K), "waiting");
  const back = release(s);
  assert.equal(statusOf(back, K), "todo");
  assert.equal(isNew(back, K), false);
  assert.deepEqual(back.cards[K], { seen: [0], at: s.cards[K].at, asks: 1 });
});

test("#684 révision : juste elle compte pour la ◆, ratée la fiche reste testée", () => {
  let s = good(emptyDefis(), 4);
  const r = answer(s, "git/x0", true);
  assert.equal(r.token, true);
  assert.deepEqual([r.state.tested, r.state.good, r.state.bonus], [4, 5, 1]);
  s = answer(answer(r.state, "git/x1", true, true).state, "git/x1", false).state;
  assert.equal(statusOf(s, "git/x1"), "tested");
  assert.equal(s.cards["git/x1"].flash, true); // la puce garde son ⚡
  assert.deepEqual([s.cards["git/x1"].asks, s.good, s.bonus], [3, 6, 1]);
});

test("#684 jauge : 3 sur 5 puis 2 sur 5 font une ◆", () => {
  let s = emptyDefis();
  const tokens = [];
  for (const [i, ok] of [true, false, true, true, false, false, true, false, true, false].entries()) {
    const r = answer(s, `git/x${i}`, ok);
    s = r.state;
    if (r.token) tokens.push(i);
  }
  assert.deepEqual(tokens, [8]);
  assert.deepEqual([s.good, s.bonus], [5, 1]);
});

test("#684 file : une fiche posée passe derrière toutes les autres, même si l'heure recule", () => {
  let s = answer(emptyDefis(), "a", true, false, 1000).state;
  s = answer(s, "b", false, false, 400).state;
  assert.ok(s.cards.b.at > s.cards.a.at);
});

test("⚡ : gardé sur une fiche réussie pendant le bonus, jamais sur une erreur", () => {
  assert.equal(answer(emptyDefis(), K, true, true).state.cards[K].flash, true);
  assert.equal(answer(emptyDefis(), K, false, true).state.cards[K].flash, undefined);
  const s = answer(emptyDefis(), K, true, true).state;
  assert.deepEqual(parseDefis(copy(s)), s);
});

test("toutes les 5 fiches testées : +1 ◆, prise par la grille suivante", () => {
  let s = emptyDefis();
  const tokens = [];
  for (let i = 1; i <= 10; i++) {
    const r = answer(s, cardKey("sql", `M${i}`), true);
    s = r.state;
    tokens.push(r.token);
  }
  assert.deepEqual(tokens, [false, false, false, false, true, false, false, false, false, true]);
  assert.equal(s.bonus, 2);
  const t = takeBonus(s);
  assert.equal(t.bonus, 2);
  assert.equal(t.state.bonus, 0);
});

test("une fiche jamais vue n'a pas d'état", () => {
  assert.equal(statusOf(emptyDefis(), K), "todo");
});

test("état enregistré : relu tel quel, valeurs invalides ignorées", () => {
  const s = answer(answer(emptyDefis(), "a/X", true).state, "a/Y", false).state;
  assert.deepEqual(parseDefis(copy(s)), s);
  assert.deepEqual(parseDefis(null), emptyDefis());
  assert.deepEqual(parseDefis({ cards: { "a/X": { seen: [7], tested: true, at: "x", asks: -1 }, "a/Z": 3 }, bonus: -3, hinted: "oui" }), {
    ...emptyDefis(),
    cards: { "a/X": { seen: [], tested: true, old: true, at: 0, asks: 1 } },
    tested: 1,
    good: 1,
  });
  assert.deepEqual(parseDefis({ cards: {}, counts: { by: { a: { good: -1 }, b: { good: 2, spent: "x" }, c: null }, extra: 1.5 } }).counts, { by: { b: { good: 2, spent: 0 } }, extra: 0 });
});

test("#684 reprise d'une sauvegarde d'avant les compteurs : même réserve, même jauge, quelle que soit la dépense", () => {
  for (let n = 0; n <= 23; n++)
    for (let bonus = 0; bonus <= Math.floor(n / 5); bonus++) {
      const s = parseDefis({ cards: old(n), tested: n, bonus });
      assert.deepEqual([s.tested, s.good, s.bonus], [n, n, bonus]);
      assert.deepEqual(parseDefis(copy(s)), s); // enregistrée puis relue : reprise une seule fois
      const next = good({ ...s, me: "tel" }, 5);
      assert.deepEqual([next.good, next.bonus], [n + 5, bonus + 1]);
    }
  // fiches déjà marquées par #404
  const cards = old(12);
  for (const k of Object.keys(cards).slice(0, 5)) cards[k].used = true;
  assert.equal(parseDefis({ cards, bonus: 1 }).bonus, 1);
  // une réserve plus grande que ce que disent les fiches n'est pas perdue
  assert.equal(parseDefis({ cards: old(2), bonus: 8 }).bonus, 8);
});

test("#684 une fiche testée depuis la reprise compte une seule fois", () => {
  const s = answer({ ...parseDefis({ cards: old(4), bonus: 0 }), me: "tel" }, K, true).state;
  assert.equal(s.cards[K].old, undefined);
  assert.deepEqual([s.good, s.bonus], [5, 1]);
  assert.deepEqual(s.counts.by, { tel: { good: 1, spent: 0 } });
});

test("#684 réserve sans limite ; dépenser laisse la jauge en place", () => {
  let s = good({ ...emptyDefis(), me: "tel" }, 42);
  assert.equal(s.bonus, 8);
  const t = takeBonus(s, 2);
  assert.deepEqual([t.bonus, t.state.bonus, t.state.good], [2, 6, 42]);
  assert.deepEqual(parseDefis(copy(t.state)), t.state);
});
