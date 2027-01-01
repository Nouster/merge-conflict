import { expect, test, type Page } from "@playwright/test";
import { gems, guessMystery, joker, loadGrid, open, ordered, playable, score, selectWord, solveWord, typeWord, unaided, unaidedAll, langSeen } from "./helpers";

// #277 #671 Debugs ◆ : départ 3 / 2 / 1, un ◆ au 5e mot d'affilée par grille, 5 au plus (#497 le surplus des Notions reste en réserve, la série en trop : +100)
const count = (page: Page) => gems(page).count();
const bubble = (page: Page) => page.locator(".dbg-bub");
const bank = (page: Page, n: number) =>
  page.addInitScript((b) => localStorage.setItem("merge-conflict:defis:v1", JSON.stringify({ cards: {}, tested: 0, bonus: b, hinted: false, failNoted: false })), n);

for (const [level, start] of [[1, 3], [2, 2], [3, 1]] as const)
  test(`niveau ${level} : ${start} ◆ au départ`, async ({ page }) => {
    await open(page, loadGrid("poo", level));
    expect(await count(page)).toBe(start);
  });

test("#497 ◆ des fiches testées : plafond de 5, l'excédent reste en réserve pour la grille suivante", async ({ page }) => {
  await bank(page, 4); // 3 + 4 = 7, deux de trop
  await open(page, loadGrid("poo", 1));
  expect(await count(page)).toBe(5);
  await expect(page.locator(".tok-note")).toHaveText("+2 ◆ des notions · 2 en réserve");
  expect(await score(page)).toBe(0);
  const reserve = () => page.evaluate(() => JSON.parse(localStorage.getItem("merge-conflict:defis:v2") ?? localStorage.getItem("merge-conflict:defis:v1")!).bonus);
  expect(await reserve()).toBe(4); // #755 rien n'est débité tant que rien n'est joué
  await selectWord(page, loadGrid("poo", 1), unaided(loadGrid("poo", 1)));
  await page.keyboard.type("A");
  expect(await reserve()).toBe(2);
});

test("◆ des fiches testées sous le plafond : tous gardés, pas de points", async ({ page }) => {
  await bank(page, 2);
  await open(page, loadGrid("poo", 1));
  expect(await count(page)).toBe(5);
  expect(await score(page)).toBe(0);
});

test("#671 5 mots d'affilée : le losange se remplit, bulle au 3e mot, +1 debug au 5e, puis +100 au 12e", async ({ page }) => {
  test.setTimeout(90_000);
  const g = loadGrid("poo", 1), words = ordered(g);
  await langSeen(page);
  await open(page, g);
  const next = page.locator(".hc-tok .gems i").nth(3);
  for (const [i, level] of [0.26, 0.42].entries()) {
    await solveWord(page, g, words[i]);
    await expect.poll(async () => Number(await next.evaluate((el) => (el as HTMLElement).style.getPropertyValue("--p")))).toBeCloseTo(level, 1);
    await expect(bubble(page)).toHaveCount(0);
  }
  await solveWord(page, g, words[2]);
  await expect(bubble(page)).toHaveText("Encore 2 mots pour un debug"); // « debug » est lu, le losange est vu
  await expect(bubble(page)).toHaveAttribute("role", "status");
  await expect(page.locator(".hc-tok")).toHaveAttribute("aria-label", "3 debugs sur 5, 3 mots d'affilée sur 5 pour le prochain");
  await expect(bubble(page)).toHaveCount(0, { timeout: 4000 });
  await solveWord(page, g, words[3]);
  await expect(gems(page)).toHaveCount(3);
  await solveWord(page, g, words[4]);
  await expect(page.locator(".gem-fly").first()).toBeAttached();
  await expect(bubble(page)).toHaveText("+1 debug");
  await expect(gems(page)).toHaveCount(4);
  await expect(page.locator(".hc-tok .gems i.next")).toHaveCount(0); // plus rien à gagner sur cette grille
  // tous les messages de la jauge, jusqu'au 12e mot
  await page.evaluate(() => {
    const w = window as unknown as { __msgs: string[] };
    w.__msgs = [];
    const el = document.querySelector(".cg-msg")!;
    new MutationObserver(() => el.textContent && w.__msgs.push(el.textContent)).observe(el, { childList: true, characterData: true, subtree: true });
  });
  const msgs = () => page.evaluate(() => (window as unknown as { __msgs: string[] }).__msgs.filter((m) => m.includes("+100")));
  for (const w of words.slice(5, 11)) await solveWord(page, g, w);
  await page.waitForTimeout(1500);
  expect(await msgs()).toEqual([]); // le ◆ a remplacé la récompense du 8e mot
  await solveWord(page, g, words[11]);
  await expect.poll(msgs).toEqual(["série tenue · +100"]);
  expect(await count(page)).toBe(4);
});

test("#671 série perdue : le losange se vide sans bulle ; le ◆ ne tombe qu'une fois par grille", async ({ page }) => {
  const g = loadGrid("poo", 1), words = ordered(g);
  await page.emulateMedia({ reducedMotion: "reduce" });
  await open(page, g);
  const miss = async (i: number) => {
    await typeWord(page, g, words[i], "X".repeat(words[i].answer.length));
    await page.keyboard.press("Enter");
  };
  for (const w of words.slice(0, 4)) await solveWord(page, g, w);
  await expect(page.locator(".hc-tok .gems i.next")).toHaveCount(1);
  await expect(bubble(page)).toHaveCount(0, { timeout: 4000 });
  await miss(4);
  await expect(page.locator(".hc-tok .gems i.next")).toHaveCount(0);
  await page.waitForTimeout(500);
  await expect(bubble(page)).toHaveCount(0);
  for (const w of words.slice(4, 9)) await solveWord(page, g, w);
  await expect(gems(page)).toHaveCount(4);
  await miss(9);
  for (const w of words.slice(9, 15)) await solveWord(page, g, w);
  await page.waitForTimeout(500);
  expect(await count(page)).toBe(4);
});

test("#671 au plafond, le ◆ de la série devient 100 points", async ({ page }) => {
  await bank(page, 2); // 3 + 2 = 5, plein dès le départ
  const g = loadGrid("poo", 1);
  await open(page, g);
  for (const w of ordered(g).slice(0, 5)) await solveWord(page, g, w);
  await expect(page.locator(".cg-msg.show")).toHaveText("5 debugs ◆ en main · +100");
  await expect(bubble(page)).toHaveCount(0);
  expect(await count(page)).toBe(5);
});

test("#671 toucher la bulle la referme, sans sélectionner une case", async ({ page }) => {
  const g = loadGrid("poo", 1);
  await langSeen(page);
  await open(page, g);
  for (const w of ordered(g).slice(0, 3)) await solveWord(page, g, w);
  await expect(bubble(page)).toContainText("Encore 2 mots");
  const bar = (await page.locator(".cluebar").boundingBox())!, box = (await bubble(page).boundingBox())!;
  expect(box.y + box.height).toBeLessThanOrEqual(bar.y); // jamais sur la définition
  const at = () => page.locator(".cell.selected").evaluate((e) => (e as HTMLElement).dataset.r + "," + (e as HTMLElement).dataset.c);
  const before = await at();
  await bubble(page).click();
  await expect(bubble(page)).toHaveCount(0, { timeout: 600 });
  expect(await at()).toBe(before);
});

test("#671 ◆ gagnés dans Notions pendant une grille : ajoutés au retour, emplacements gardés", async ({ page }) => {
  const g = loadGrid("poo", 1);
  await open(page, g);
  const [first, ...others] = unaidedAll(g);
  await solveWord(page, g, first);
  await expect(page.locator(".cell.gift")).not.toHaveCount(0); // lettre offerte par le mot trouvé : le ◆ ne s'y dépense pas
  const locked = await page.locator(".cell.locked").evaluateAll((els) => els.map((e) => `${(e as HTMLElement).dataset.r},${(e as HTMLElement).dataset.c}`));
  await selectWord(page, g, others.find((w) => !locked.includes(`${w.row},${w.col}`))!);
  await joker(page, "Lettre");
  await expect(page.locator(".cell.revealed")).toHaveCount(1); // l'aide a agi : le ◆ est bien dépensé
  await expect(gems(page)).toHaveCount(2);
  await page.goto("./#/notions");
  await expect(page.locator(".grid")).toHaveCount(0);
  await page.evaluate(() => localStorage.setItem("merge-conflict:defis:v2", JSON.stringify({ cards: {}, tested: 0, bonus: 1, hinted: false, failNoted: false })));
  await page.goto("./#/poo/1");
  await expect(page.locator(".tok-note")).toHaveText("+1 ◆ des notions");
  await expect(gems(page)).toHaveCount(3);
  await expect(page.locator(".hc-tok .gems i")).toHaveCount(5);
});

test("#671 quitter pendant le vol d'une aide : le ◆ n'est pas perdu", async ({ page }) => {
  const g = loadGrid("poo", 1);
  await open(page, g);
  await solveWord(page, g, ordered(g)[0]);
  await selectWord(page, g, ordered(g)[3]);
  await joker(page, "Mot");
  await expect(gems(page)).toHaveCount(1);
  await page.evaluate(() => (location.hash = "#/")); // avant l'arrivée des ◆
  await expect(page.locator(".gitgraph")).toBeVisible();
  await page.goto("./#/poo/1");
  await expect(gems(page)).toHaveCount(3);
});

test("#671 taper pendant le vol : la lettre révélée arrive tout de suite, rien n'est perdu", async ({ page }) => {
  const g = loadGrid("poo", 1), w = unaided(g);
  await open(page, g);
  await selectWord(page, g, w);
  await joker(page, "Lettre");
  await page.keyboard.type(w.answer.slice(1));
  await page.keyboard.press("Enter");
  await expect(page.locator(".clue-list li.done")).toHaveCount(1);
  await expect(gems(page)).toHaveCount(2);
});

test("#671 #818 niveau 3 : le rappel du pipeline quand la réserve tombe à 0, une fois par branche", async ({ page }) => {
  const g = loadGrid("poo", 3);
  await open(page, g);
  await page.waitForTimeout(1000);
  await expect(bubble(page)).toHaveCount(0);
  const drain = async () => {
    while (await gems(page).count()) {
      await page.keyboard.type("Z");
      await joker(page, "Linter");
      await page.waitForTimeout(700);
    }
  };
  await drain();
  await expect(bubble(page)).toHaveText("À court de debugs ? Lance le pipeline dans Notions", { timeout: 8000 });
  await expect(bubble(page).locator("button, a")).toHaveCount(0);
});

test("#671 fin de grille : les ◆ gardés comptent 100 points chacun, un par un", async ({ page }) => {
  test.setTimeout(120_000);
  const g = loadGrid("securite", 1);
  await open(page, g);
  await guessMystery(page, g.mystery.answer);
  for (const w of playable(g)) await solveWord(page, g, w);
  const line = page.locator(".dp-gems");
  await expect(line.locator("strong")).toHaveText("+400", { timeout: 20_000 }); // 3 au départ, 1 gagné
  await expect(gems(page)).toHaveCount(0);
  await expect(page.locator("dialog.end")).toBeVisible();
});

test("#505 réserve annoncée sous les ◆, puis main déjà pleine à la reprise", async ({ page }) => {
  await page.addInitScript(() => {
    if (!localStorage.getItem("merge-conflict:defis:v1")) localStorage.setItem("merge-conflict:defis:v1", JSON.stringify({ cards: {}, tested: 0, bonus: 4, hinted: false, failNoted: false }));
  });
  const g = loadGrid("poo", 1);
  await open(page, g);
  const note = page.locator(".tok-note");
  await expect(note).toHaveText("+2 ◆ des notions · 2 en réserve");
  const pill = (await page.locator(".hc-tok").boundingBox())!;
  const box = (await note.boundingBox())!;
  const clue = (await page.locator(".cluebar").boundingBox())!;
  expect(box.y + box.height).toBeLessThanOrEqual(clue.y); // jamais sur la définition
  expect(box.x).toBeGreaterThanOrEqual(pill.x + pill.width);
  await expect(note).toHaveCount(0, { timeout: 6000 });
  await solveWord(page, g, ordered(g)[0]); // une grille entamée est gardée : la reprise repart avec 5 ◆ en main
  await page.reload();
  await expect(note).toHaveText("main pleine · 2 ◆ en réserve");
});

// #736 Une variable CSS enregistrée est globale : elle ne doit pas écraser le remplissage des losanges.
test("#736 la jauge montre le vrai stock : un losange vide est masqué", async ({ page }) => {
  await open(page, loadGrid("poo", 1));
  await expect(gems(page)).toHaveCount(3);
  const fill = (i: number) => page.locator(".hc-tok .gems i").nth(i).locator(".f");
  await expect(fill(0)).toHaveCSS("clip-path", /^inset\(0% /);
  await expect(fill(4)).toHaveCSS("clip-path", /^inset\(100% /);
});
