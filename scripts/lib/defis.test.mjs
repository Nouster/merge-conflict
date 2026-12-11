import { test } from "node:test";
import assert from "node:assert/strict";
import { answer, canAnswer, cardKey, ctaText, emptyDefis, gauge, gridSummary, nextCard, parseDefis, release, statementIndex, statusOf, takeBonus } from "../../src/defiscore.ts";

// #214 Vrai ou faux des fiches : testée du premier coup, ◆ toutes les 5, retour à la prochaine fin de grille

const D = [
  { affirmation: "A", reponse: "vrai", explication: "a", phrase: "pa" },
  { affirmation: "B", reponse: "faux", explication: "b", phrase: "pb" },
];
const K = cardKey("git", "COMMIT");

test("bonne réponse : la fiche est testée, on ne peut plus répondre", () => {
  const r = answer(emptyDefis(), K, 0, "vrai", D);
  assert.equal(r.ok, true);
  assert.equal(statusOf(r.state, K), "tested");
  assert.equal(canAnswer(r.state, K), false);
  assert.equal(r.state.tested, 1);
  // une seconde réponse ne change rien
  assert.equal(answer(r.state, K, 1, "faux", D).state, r.state);
});

test("erreur : pas de pénalité, la fiche attend la prochaine fin de grille, puis revient avec l'autre affirmation", () => {
  const r = answer(emptyDefis(), K, 0, "faux", D);
  assert.equal(r.ok, false);
  assert.equal(r.firstFail, true);
  assert.equal(r.state.tested, 0);
  assert.equal(statusOf(r.state, K), "waiting");
  assert.equal(canAnswer(r.state, K), false);
  assert.equal(statementIndex(r.state, K), 0); // réaffiche le résultat de la réponse donnée
  const back = release(r.state);
  assert.equal(statusOf(back, K), "todo");
  assert.equal(statementIndex(back, K), 1); // l'autre affirmation
  const again = answer(back, K, 1, "faux", D);
  assert.equal(again.ok, true);
  assert.equal(again.firstFail, false);
  assert.equal(statusOf(again.state, K), "tested");
  // la note « Pas de pénalité » ne revient pas
  assert.equal(answer(release(answer(r.state, cardKey("git", "LOG"), 0, "faux", D).state), cardKey("git", "TAG"), 0, "faux", D).firstFail, false);
});

test("toutes les 5 fiches testées : +1 ◆, prise par la grille suivante", () => {
  let s = emptyDefis();
  const tokens = [];
  for (let i = 1; i <= 10; i++) {
    const r = answer(s, cardKey("sql", `M${i}`), 0, "vrai", D);
    s = r.state;
    tokens.push(r.token);
    assert.equal(gauge(s.tested), i % 5 || 5);
  }
  assert.deepEqual(tokens, [false, false, false, false, true, false, false, false, false, true]);
  assert.equal(s.bonus, 2);
  const t = takeBonus(s);
  assert.equal(t.bonus, 2);
  assert.equal(t.state.bonus, 0);
  assert.equal(gauge(0), 0);
});

test("première affirmation au choix de l'appelant ; une fiche jamais vue n'a pas d'état", () => {
  const s = emptyDefis();
  assert.equal(statementIndex(s, K, 1), 1);
  assert.equal(statusOf(s, K), "todo");
});

test("fin de grille : appel à l'action et fiche suivante limités aux fiches de la grille", () => {
  const keys = ["git/A", "git/B", "git/C"];
  let s = emptyDefis();
  assert.equal(ctaText(gridSummary(s, keys)), "◆ 3 fiches à tester");
  s = answer(s, "git/A", 0, "vrai", D).state;
  assert.equal(nextCard(s, keys, "git/A"), "git/B");
  s = answer(s, "git/B", 0, "faux", D).state;
  assert.equal(nextCard(s, keys, "git/B"), "git/C");
  assert.equal(ctaText(gridSummary(s, keys)), "◆ 1 fiche à tester");
  s = answer(s, "git/C", 0, "vrai", D).state;
  assert.equal(nextCard(s, keys, "git/C"), null);
  const sum = gridSummary(s, keys);
  assert.deepEqual([sum.tested.length, sum.waiting.length], [2, 1]);
  assert.equal(ctaText(sum), "1 fiche à retenter à ta prochaine fin de grille");
  assert.equal(ctaText(gridSummary(answer(release(s), "git/B", 1, "faux", D).state, keys)), "toutes les fiches de la grille sont testées ✓");
  assert.equal(ctaText(gridSummary(s, [])), null);
});

test("état enregistré : relu tel quel, valeurs invalides ignorées", () => {
  const s = answer(answer(emptyDefis(), "a/X", 0, "vrai", D).state, "a/Y", 1, "vrai", D).state;
  assert.deepEqual(parseDefis(JSON.parse(JSON.stringify(s))), s);
  assert.deepEqual(parseDefis(null), emptyDefis());
  assert.deepEqual(parseDefis({ cards: { "a/X": { seen: [7], tested: true } }, bonus: -3, hinted: "oui" }), { cards: { "a/X": { seen: [], tested: true } }, tested: 1, bonus: 0, hinted: false, failNoted: false });
});
