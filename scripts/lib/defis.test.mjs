import { test } from "node:test";
import assert from "node:assert/strict";
import { answer, canAnswer, cardKey, emptyDefis, parseDefis, release, statusOf, takeBonus } from "../../src/defiscore.ts";

// #214 #562 Test des fiches : testée du premier coup, ◆ toutes les 5, retour à la prochaine fin de grille

const K = cardKey("git", "COMMIT");

test("bonne réponse : la fiche est testée, on ne peut plus répondre", () => {
  const r = answer(emptyDefis(), K, true);
  assert.equal(r.ok, true);
  assert.equal(statusOf(r.state, K), "tested");
  assert.equal(canAnswer(r.state, K), false);
  assert.equal(r.state.tested, 1);
  // une seconde réponse ne change rien
  assert.equal(answer(r.state, K, true).state, r.state);
});

test("erreur : pas de pénalité, la fiche attend la prochaine fin de grille, puis revient", () => {
  const r = answer(emptyDefis(), K, false);
  assert.equal(r.ok, false);
  assert.equal(r.state.tested, 0);
  assert.equal(statusOf(r.state, K), "waiting");
  assert.equal(canAnswer(r.state, K), false);
  const back = release(r.state);
  assert.equal(statusOf(back, K), "todo");
  assert.deepEqual(back.cards[K], { seen: [0] }); // déjà tentée : elle fait partie des notions à retenter
  const again = answer(back, K, true);
  assert.equal(again.ok, true);
  assert.equal(statusOf(again.state, K), "tested");
});

test("⚡ : gardé sur une fiche réussie pendant le bonus, jamais sur une erreur", () => {
  assert.equal(answer(emptyDefis(), K, true, true).state.cards[K].flash, true);
  assert.equal(answer(emptyDefis(), K, false, true).state.cards[K].flash, undefined);
  const s = answer(emptyDefis(), K, true, true).state;
  assert.deepEqual(parseDefis(JSON.parse(JSON.stringify(s))), s);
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
  assert.deepEqual(parseDefis(JSON.parse(JSON.stringify(s))), s);
  assert.deepEqual(parseDefis(null), emptyDefis());
  assert.deepEqual(parseDefis({ cards: { "a/X": { seen: [7], tested: true } }, bonus: -3, hinted: "oui" }), { cards: { "a/X": { seen: [], tested: true } }, tested: 1, bonus: 0, hinted: false, failNoted: false });
});
