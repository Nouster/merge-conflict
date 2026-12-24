import { test } from "node:test";
import assert from "node:assert/strict";
import { answer, canAnswer, cardKey, emptyDefis, parseDefis, release, statementIndex, statusOf, takeBonus } from "../../src/defiscore.ts";

// #214 Vrai ou faux des fiches : testée du premier coup, ◆ toutes les 5, retour à la prochaine fin de grille

const D = [
  { affirmation: "A", reponse: "vrai", explication: "a" },
  { affirmation: "B", reponse: "faux", explication: "b" },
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
  assert.equal(r.state.tested, 0);
  assert.equal(statusOf(r.state, K), "waiting");
  assert.equal(canAnswer(r.state, K), false);
  assert.equal(statementIndex(r.state, K), 0); // réaffiche le résultat de la réponse donnée
  const back = release(r.state);
  assert.equal(statusOf(back, K), "todo");
  assert.equal(statementIndex(back, K), 1); // l'autre affirmation
  const again = answer(back, K, 1, "faux", D);
  assert.equal(again.ok, true);
  assert.equal(statusOf(again.state, K), "tested");
});

test("toutes les 5 fiches testées : +1 ◆, prise par la grille suivante", () => {
  let s = emptyDefis();
  const tokens = [];
  for (let i = 1; i <= 10; i++) {
    const r = answer(s, cardKey("sql", `M${i}`), 0, "vrai", D);
    s = r.state;
    tokens.push(r.token);
  }
  assert.deepEqual(tokens, [false, false, false, false, true, false, false, false, false, true]);
  assert.equal(s.bonus, 2);
  const t = takeBonus(s);
  assert.equal(t.bonus, 2);
  assert.equal(t.state.bonus, 0);
});

test("première affirmation au choix de l'appelant ; une fiche jamais vue n'a pas d'état", () => {
  const s = emptyDefis();
  assert.equal(statementIndex(s, K, 1), 1);
  assert.equal(statusOf(s, K), "todo");
});

test("état enregistré : relu tel quel, valeurs invalides ignorées", () => {
  const s = answer(answer(emptyDefis(), "a/X", 0, "vrai", D).state, "a/Y", 1, "vrai", D).state;
  assert.deepEqual(parseDefis(JSON.parse(JSON.stringify(s))), s);
  assert.deepEqual(parseDefis(null), emptyDefis());
  assert.deepEqual(parseDefis({ cards: { "a/X": { seen: [7], tested: true } }, bonus: -3, hinted: "oui" }), { cards: { "a/X": { seen: [], tested: true } }, tested: 1, bonus: 0, hinted: false, failNoted: false });
});
