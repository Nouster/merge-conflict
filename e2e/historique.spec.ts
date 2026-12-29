import { expect, test, type Page } from "@playwright/test";
import { joker, loadGrid, open, ordered, selectWord, solveWord, typeWord, unaided } from "./helpers";
import type { Word } from "../src/types";

// #176 Historique par mot, enregistré sans rien afficher
const KEY = "merge-conflict:word-history:v1";
const history = (page: Page) => page.evaluate((k) => JSON.parse(localStorage.getItem(k) ?? "null"), KEY);
const cellsOf = (w: Word) => [...w.answer].map((_, i) => (w.dir === "across" ? `${w.row},${w.col + i}` : `${w.row + i},${w.col}`));

test("chaque mot validé est noté : seul, avec un jeton, révélé, et ses erreurs", async ({ page }) => {
  await page.addInitScript(() => sessionStorage.setItem("merge-conflict:intro-seen", "1"));
  // #277 Le niveau 2 démarre avec 2 jetons : un ◆ des fiches testées complète les 3 dont le test a besoin (1 lettre + 1 mot)
  await page.addInitScript(() => localStorage.setItem("merge-conflict:defis:v1", JSON.stringify({ cards: {}, tested: 0, bonus: 1, hinted: false, failNoted: false })));
  const g = loadGrid("poo", 2);
  const words = ordered(g);
  const tok = unaided(g); // aucune lettre donnée au départ
  const first = cellsOf(tok)[0];
  // Les autres mots ne passent pas par la case révélée
  const [solo, err, rev] = words.filter((w) => w !== tok && !cellsOf(w).includes(first));
  await open(page, g);

  // Lettre révélée sur la 1re case, puis le reste tapé
  await selectWord(page, g, tok);
  await joker(page, "Lettre");
  await page.keyboard.type(tok.answer.slice(1));
  await page.keyboard.press("Enter");

  await solveWord(page, g, solo);

  await typeWord(page, g, err, (err.answer[0] === "Z" ? "Y" : "Z") + err.answer.slice(1));
  await page.keyboard.press("Enter");
  await solveWord(page, g, err);

  await selectWord(page, g, rev);
  await joker(page, "Mot");
  await expect(page.locator(".clue-list li.done")).toHaveCount(4); // #671 les ◆ volent jusqu'au mot, puis il se remplit

  const h = await history(page);
  expect(h[`poo:${tok.answer}`]).toMatchObject({ how: "token", seen: 1, errors: 0 });
  expect(h[`poo:${solo.answer}`]).toMatchObject({ how: "solo", seen: 1, errors: 0 });
  expect(h[`poo:${err.answer}`]).toMatchObject({ how: "solo", seen: 1, errors: 1 });
  expect(h[`poo:${rev.answer}`]).toMatchObject({ how: "revealed", seen: 1, errors: 0 });
  expect(Date.parse(h[`poo:${solo.answer}`].last)).toBeGreaterThan(0);
  // Rien n'est affiché
  await expect(page.getByText(/historique/i)).toHaveCount(0);
});

test("reprise : les mots déjà débloqués entrent dans l'historique au résultat inconnu", async ({ page }) => {
  await page.addInitScript(() => {
    sessionStorage.setItem("merge-conflict:intro-seen", "1");
    if (sessionStorage.getItem("seeded")) return;
    sessionStorage.setItem("seeded", "1");
    localStorage.setItem("merge-conflict:notions:v1", JSON.stringify({ poo: ["CLASS", "INHERITANCE"] }));
  });
  await page.goto("./#/");
  await expect(page.locator(".gitgraph")).toBeVisible();
  const h = await history(page);
  expect(h["poo:CLASS"]).toEqual({ last: null, how: null, seen: 0, errors: 0 });
  expect(h["poo:INHERITANCE"]).toEqual({ last: null, how: null, seen: 0, errors: 0 });
});
