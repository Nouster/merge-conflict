import { test } from "node:test";
import assert from "node:assert/strict";
import { gainOf, headTarget, nextToPlay, parseByTheme, posKey } from "../../src/headcore.ts";

// #319 #692 HEAD vise toujours une grille à jouer
const level = (theme, l, open) => ({ level: l, open, ids: [1, 2, 3].map((k) => `${theme}-${l}-${k}`) });
const ids = (theme, l) => level(theme, l, true).ids;
/** Deux branches de deux niveaux ; le niveau 2 s'ouvre quand le niveau 1 est fini. */
const head = (last, ...done) => {
  const has = (id) => done.includes(id);
  const branches = ["git", "poo"].map((t) => ({ theme: t, levels: [level(t, 1, true), level(t, 2, ids(t, 1).every(has))] }));
  return posKey(headTarget(last, branches, has));
};

test("rien de joué, HEAD inconnu ou verrouillé : la première grille à jouer", () => {
  assert.equal(head(null), "git:1:1");
  assert.equal(head("inconnue", "git-1-1"), "git:1:2");
  assert.equal(head("git-2-1"), "git:1:1");
  assert.equal(posKey(headTarget(null, [], () => false)), "");
});
test("grille ouverte mais pas finie : HEAD y reste, sur n'importe quelle branche", () => {
  assert.equal(head("poo-1-3"), "poo:1:3");
});
test("dernière grille finie : la suivante de la branche, puis celles qu'on a sautées", () => {
  assert.equal(head("poo-1-1", "poo-1-1"), "poo:1:2");
  assert.equal(head("poo-1-2", "poo-1-2"), "poo:1:3");
  assert.equal(head("poo-1-3", "poo-1-3", "poo-1-1"), "poo:1:2");
});
test("niveau fini : le niveau suivant ; branche finie : le premier niveau ouvert ailleurs", () => {
  assert.equal(head("poo-1-3", ...ids("poo", 1)), "poo:2:1");
  assert.equal(head("poo-2-3", ...ids("poo", 1), ...ids("poo", 2), "git-1-1"), "git:1:2");
});
test("tout est fini : la dernière grille jouée", () => {
  const all = ["git", "poo"].flatMap((t) => [...ids(t, 1), ...ids(t, 2)]);
  assert.equal(head("git-2-1", ...all), "git:2:1");
  assert.equal(head(null, ...all), "poo:2:3");
});
test("#718 la branche finie continue sur les suivantes, en boucle ; les niveaux verrouillés sont ignorés", () => {
  const branches = (done) => ["git", "poo", "sql"].map((t) => ({ theme: t, levels: [level(t, 1, true), level(t, 2, ids(t, 1).every((x) => done.includes(x)))] }));
  const next = (last, ...done) => posKey(nextToPlay(last, branches(done), (id) => done.includes(id)));
  const poo = [...ids("poo", 1), ...ids("poo", 2)];
  const sql = [...ids("sql", 1), ...ids("sql", 2)];
  assert.equal(next("poo-2-3", ...poo), "sql:1:1");
  assert.equal(next("sql-2-3", ...sql, "git-1-1"), "git:1:2");
  assert.equal(next("poo-1-3", "poo-1-2", "poo-1-3"), "poo:1:1"); // grille sautée : le niveau 2 reste fermé
  assert.equal(next("git-1-1", ...ids("git", 1), ...ids("git", 2), ...poo, ...sql), "");
  // HEAD et la commande visent la même grille
  assert.equal(posKey(headTarget("poo-2-3", branches(poo), (id) => poo.includes(id))), next("poo-2-3", ...poo));
});
test("notions qu'une grille apporterait : sans doublon, sans celles déjà trouvées", () => {
  assert.equal(gainOf(["A", "B", "B", "C"], (m) => m === "C"), 2);
  assert.equal(gainOf(["A"], () => true), 0);
});
test("la sauvegarde par branche abîmée est ignorée", () => {
  assert.deepEqual(parseByTheme(null), {});
  assert.deepEqual(parseByTheme([1]), {});
  assert.deepEqual(parseByTheme({ git: "git-1", poo: 3 }), { git: "git-1" });
});
