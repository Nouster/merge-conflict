import { test } from "node:test";
import assert from "node:assert/strict";
import { rollAt, rollFrom, unseenStickers } from "../../src/seencore.ts";

// #300 Stats et jauge de grade : on défile depuis les valeurs vues à la dernière visite
test("première visite : rien ne défile", () => {
  assert.deepEqual(rollFrom(null, { grids: 9 }), { grids: { from: 9, to: 9 } });
});

test("valeurs montées : départ des dernières vues", () => {
  assert.deepEqual(rollFrom({ grids: 7, stars: 16 }, { grids: 9, stars: 16, notions: 3 }), {
    grids: { from: 7, to: 9 },
    stars: { from: 16, to: 16 },
    notions: { from: 3, to: 3 },
  });
});

test("valeur redescendue (git reset --hard) : pas de défilement à l'envers", () => {
  assert.deepEqual(rollFrom({ grids: 9 }, { grids: 0 }), { grids: { from: 0, to: 0 } });
});

test("rollAt : bornes et monotonie", () => {
  assert.equal(rollAt(7, 9, 0), 7);
  assert.equal(rollAt(7, 9, 1), 9);
  assert.equal(rollAt(7, 9, 2), 9);
  let prev = 0;
  for (let t = 0; t <= 1; t += 0.05) {
    const v = rollAt(0, 100, t);
    assert.ok(v >= prev);
    prev = v;
  }
});

// #300 « +1 » sur Stickers dans le menu de l'avatar
test("stickers non vus : ceux gagnés depuis la dernière visite", () => {
  assert.deepEqual(unseenStickers(["poo:contrib"], ["poo:contrib", "git:reviewer"]), ["git:reviewer"]);
  assert.deepEqual(unseenStickers(["poo:contrib"], ["poo:contrib"]), []);
});

test("stickers : jamais rien vu, rien n'est compté comme nouveau", () => {
  assert.deepEqual(unseenStickers(null, ["poo:contrib"]), []);
});
