import { expect, test, type Page } from "@playwright/test";
import { answerQuestion, askedMot, definitionsOf, flat, stored, titleOf, wordingsOf } from "./defis-helpers";

// #475 #562 Page Notions : le pipeline du QCM et le git push, joués à l'identique sur ordinateur et téléphone

const POO = ["ABSTRACTION", "ATTRIBUTE", "LOOP", "CLASS", "CONSTANT", "CONSTRUCTOR", "INHERITANCE"];
type Log = { events: string[]; muted: boolean };
const events = (page: Page) => page.evaluate(() => (window as unknown as { __mcSound: Log }).__mcSound.events);
const testedCards = (n: number) => Object.fromEntries(Array.from({ length: n }, (_, i) => [`git/X${i}`, { seen: [0], tested: true }]));

interface Setup { mots?: string[]; read?: string[]; cards?: object; bonus?: number; effets?: boolean }
async function start(page: Page, { mots = POO.slice(0, 5), read = mots, cards = {}, bonus = 0, effets = true }: Setup = {}) {
  await page.addInitScript(
    ([m, r, c, b, e]) => {
      if (sessionStorage.getItem("seeded")) return;
      sessionStorage.setItem("seeded", "1");
      const set = (k: string, v: unknown) => localStorage.setItem(`merge-conflict:${k}`, typeof v === "string" ? v : JSON.stringify(v));
      set("notions:v1", { poo: m });
      set("notions-read:v1", { poo: r });
      set("notions-branch", "poo");
      set("defis:v1", { cards: c, bonus: b, hinted: true });
      set("sound:v1", { ambiance: false, effets: e, asked: true, hinted: true });
    },
    [mots, read, cards, bonus, effets] as const,
  );
  await page.goto("./#/notions");
}
const launch = async (page: Page) => {
  await page.getByRole("button", { name: /^Lancer le pipeline/ }).click();
  await expect(page.locator(".np-choices")).toBeVisible();
};
const reply = (page: Page, right: boolean) => answerQuestion(page, "poo", POO, right);
const commit = (page: Page) => page.getByRole("button", { name: /^git commit/ }).click();
const pushBtn = (page: Page) => page.getByRole("button", { name: "git push : valider les notions testées" });
const gauge = (page: Page, dots: number, bank = 0) =>
  expect(page.locator(".np-gauge")).toHaveAttribute("aria-label", `${dots} sur 5 bonnes réponses avant le prochain debug, ${bank} en réserve`);
/** Le pipeline suivant est prêt, avec ce titre. */
const idle = async (page: Page, title: string) => {
  await expect(page.locator(".np-card")).toHaveAttribute("data-phase", "idle");
  await expect(page.locator(".np-card h2")).toHaveText(title);
};
/** Aucune notion trouvée dans la branche : le panneau ne garde que la jauge. */
const folded = async (page: Page) => {
  await expect(page.locator(".np-card")).toHaveAttribute("data-phase", "folded");
  await expect(page.locator(".np-card .np-cmd, .np-card h2, .np-card button, .np-card a")).toHaveCount(0);
  await expect(page.locator(".np-gauge")).toBeVisible();
};
const gridBtn = (page: Page) => page.getByRole("button", { name: /^Jouer la grille / });
const status = (page: Page) => page.locator(".np-card [aria-live]");
/** Va jusqu'au git push avec ces réponses. */
async function run(page: Page, answers: boolean[]) {
  await launch(page);
  for (const right of answers) {
    await reply(page, right);
    if (right) await commit(page);
    else await page.getByRole("button", { name: "Passer" }).click();
  }
  await expect(pushBtn(page)).toBeFocused();
}
const chip = (page: Page, title: string) => page.locator(`button.notion[data-title="${title}"]`);

export function pipelineTests() {
  test("pipeline complet : juste, faux, git show, Passer, puis git push allume les puces", async ({ page }) => {
    await start(page, { read: POO.slice(1, 5) });
    await expect(page.locator(".np-card h2")).toHaveText("5 notions à tester");
    await expect(page.locator(".np-pipe .np-stage")).toHaveCount(5);
    await expect(page.locator(".np-pipe .np-stage").first()).toHaveText(/Notion mystère 1\s*nouvelle/);
    await expect(page.locator(".np-pipe")).not.toContainText("Abstraction"); // #562 les noms sont cachés avant le lancement
    await expect(page.locator(".np-grade")).toHaveCount(0);
    await gauge(page, 0);
    await expect(page.locator(".np-gcap span")).toHaveText(["prochain debug", "réserve"]);
    await expect(page.locator(".np-bank")).toHaveText("+0 ◆");
    await expect(page.locator('.np-branch[data-theme="poo"]')).toHaveAttribute("aria-label", /, à tester$/);
    await expect(page.locator(".np-branch .ab-dot:visible")).toHaveCount(1);
    await launch(page);
    await expect(page.locator(".np-gauge")).toHaveCount(0); // les pastilles suffisent pendant les questions
    await expect(page.locator(".np-cmd")).toHaveText("$ npm test poo1/5");
    await expect(page.locator(".np-ask")).toHaveText("Quelle notion ?");
    await expect(page.locator(".np-flash")).toContainText("⚡ bonus");
    for (const b of await page.locator(".np-qcm").all()) expect((await b.boundingBox())!.height).toBeGreaterThanOrEqual(42);

    // juste : l'explication, puis la ligne de terminal prend le focus
    const a = await reply(page, true);
    await expect(page.locator(".np-why")).toContainText("✓ 1 passed");
    await expect(page.locator(".np-card [aria-live]")).toContainText("1 passed");
    await expect(page.locator(".np-qcm.good .np-key")).toHaveText("✓");
    await expect(page.getByRole("button", { name: /^git commit/ })).toBeFocused();
    expect((await stored(page)).tested).toBe(1); // enregistrée tout de suite
    await expect(chip(page, a)).not.toHaveClass(/ok/); // la puce attend le push
    await page.keyboard.press("Enter");

    // faux : la définition de la réponse choisie, git show ouvre la fiche en haut
    const b = await reply(page, false);
    await expect(page.locator(".np-qcm.good .np-key")).toHaveText("✓");
    await expect(page.locator(".np-qcm.bad .np-key")).toHaveText("✗");
    await expect(page.locator(".np-qcm.off")).toHaveCount(2);
    const picked = (await page.locator(".np-qcm.bad").getAttribute("data-mot"))!;
    await expect(page.locator(".np-diff b")).toHaveText(`${titleOf("poo", picked)}, c'est :`);
    await expect(page.locator(".np-diff")).toContainText(definitionsOf("poo").get(picked)!.replace(/`/g, ""));
    await expect(status(page)).toHaveText(`Mauvaise réponse. C'était ${b}`);
    await expect(page.getByRole("button", { name: /^git show/ })).toBeFocused();
    await page.getByRole("button", { name: /^git show/ }).click();
    await expect(page.locator(".fiche-panel h2")).toHaveText(b);
    expect(await page.locator(".fiche-overlay").evaluate((e) => e.scrollTop)).toBe(0);
    await expect(page.locator(".defi-hl, .defi-q, .fiche-close")).toHaveCount(0);
    const back = page.getByRole("button", { name: "git checkout - : revenir au test" });
    await expect(back).toBeFocused();
    await back.click();
    await expect(page.locator(".np-cmd b")).toHaveText("3/5");
    await expect(page.locator(".np-q")).toBeFocused();

    // Échap ferme aussi la fiche ; « Passer » saute la fiche
    await reply(page, false);
    await page.getByRole("button", { name: /^git show/ }).click();
    await page.keyboard.press("Escape");
    await expect(page.locator(".np-cmd b")).toHaveText("4/5");
    await reply(page, false);
    await page.getByRole("button", { name: "Passer" }).click();
    const e = await reply(page, true);
    await commit(page);

    await expect(status(page)).toHaveText("2 bonnes réponses sur 5");
    await expect(page.locator(".np-card")).not.toContainText("2/5");
    await expect(page.locator(".np-stages .np-round.ok")).toHaveCount(2);
    await gauge(page, 0); // valeur d'avant le push
    await expect(page.locator(".np-gcap")).toBeVisible();
    await expect(page.locator(".np-win")).toHaveCount(0);
    // #683 les lignes du résultat ne s'ouvrent pas : git push reste le seul geste
    await expect(page.locator(".np-stages .np-stage")).toHaveCount(5);
    await expect(page.locator(".np-stages .np-stage").filter({ hasText: b })).toHaveText(`✗${b}, à revoir`);
    await expect(page.locator(".np-stages button")).toHaveCount(0);

    const before = (await events(page)).length;
    await pushBtn(page).click();
    await expect(pushBtn(page)).toHaveCount(0);
    await idle(page, "5 notions à revoir");
    await gauge(page, 2);
    await expect(status(page)).toHaveText("5 notions à revoir");
    await expect(page.getByRole("button", { name: /^Lancer le pipeline/ })).toBeFocused();
    await expect(page.locator(".np-pipe .np-tag")).toHaveCount(0);
    await expect(gridBtn(page)).toHaveCount(0); // pas de ◆ gagné
    await expect(page.locator(".np-branch .ab-dot:visible")).toHaveCount(0); // toutes déjà posées
    for (const t of [a, e]) await expect(chip(page, t)).toHaveAttribute("aria-label", `${t}, testée, bonus`);
    await expect(chip(page, b)).toHaveAttribute("aria-label", `${b}, à revoir`);
    await expect(page.locator(".np-fx")).toHaveCount(0);
    expect((await events(page)).slice(before)).toEqual(["type", "pipe", "pipe", "ok", "ok", "rise", ...Array(16).fill("pt")]);
    expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(0);
  });

  test("#562 QCM : touches 1 à 4, série, ⚡ du bonus gardé sur la puce", async ({ page }) => {
    await start(page);
    await launch(page);
    for (let i = 0; i < 5; i++) {
      const mot = await askedMot(page, "poo", POO);
      await expect(page.locator(".np-qcm")).toHaveCount(4);
      const all = await page.locator(".np-qcm").evaluateAll((list) => list.map((b) => (b as HTMLElement).dataset.mot!));
      expect(new Set(all).size).toBe(4);
      await page.keyboard.press(String(all.indexOf(mot) + 1));
      await expect(page.locator(".np-why")).toHaveText("✓ 1 passed · ⚡ bonus");
      if (i) await expect(page.locator(".np-streak")).toHaveText(`série ×${i + 1}`);
      else await expect(page.locator(".np-streak")).toHaveCount(0);
      await expect(page.locator(".np-round.gold")).toHaveCount(i + 1);
      await commit(page);
    }
    await pushBtn(page).click();
    await idle(page, "5 notions à revoir");
    await expect(page.locator("button.notion.gold")).toHaveCount(5);
    await page.reload();
    await expect(page.locator("button.notion.gold")).toHaveCount(5);
  });

  test("#562 barre bonus vide : message, la réponse juste compte, sans ⚡", async ({ page }) => {
    await page.clock.install();
    await start(page, { mots: POO.slice(0, 1) });
    await page.getByRole("button", { name: /^Lancer le pipeline/ }).click();
    await page.clock.runFor(1000);
    await expect(page.locator(".np-flash em")).toBeHidden();
    await page.clock.runFor(10_000);
    await expect(page.locator(".np-flash em")).toHaveText("Bonus passé : réponds à ton rythme");
    await expect(page.locator(".np-flash em")).toBeVisible();
    await expect(status(page)).toHaveText("Bonus passé : réponds à ton rythme");
    await reply(page, true);
    await expect(page.locator(".np-why")).toHaveText("✓ 1 passed");
    await expect(page.locator(".np-round.gold")).toHaveCount(0);
    expect((await stored(page)).tested).toBe(1);
  });

  test("◆ gagnée avec 3/5 : fin dorée, le compteur saute, la jauge repart avec le reste", async ({ page }) => {
    await start(page, { cards: testedCards(3) });
    await gauge(page, 3);
    await run(page, [true, false, true, false, true]);
    await expect(status(page)).toHaveText("3 bonnes réponses sur 5, plus un debug");
    await gauge(page, 3); // la ◆ déjà enregistrée ne se montre qu'au push
    await pushBtn(page).click();
    await expect(page.locator(".np-big")).toHaveText("+1 ◆");
    await idle(page, "5 notions à revoir");
    await gauge(page, 1, 1);
    await expect(page.locator(".np-bank")).toHaveText("+1 ◆");
    const log = await events(page);
    expect(log.filter((e) => e === "gem")).toHaveLength(1);
    expect(log.slice(log.indexOf("rise") + 1, log.indexOf("gem"))).toEqual(Array(12).fill("pt")); // 2 notions × 6 éclats
    expect((await stored(page)).bonus).toBe(1);
  });

  test("il reste des notions : le pipeline suivant arrive aussitôt", async ({ page }) => {
    await start(page, { mots: POO });
    await run(page, Array(5).fill(true));
    await pushBtn(page).click();
    await expect(page.locator(".np-card h2")).toHaveText("2 notions à tester");
    await gauge(page, 0, 1);
    // les 2 jamais posées d'abord, puis les 3 plus anciennes
    await run(page, Array(5).fill(true));
    await pushBtn(page).click();
    await idle(page, "5 notions à revoir");
    await gauge(page, 0, 2);
  });

  test("moins de 5 notions trouvées : pipeline plus court, sans build parfait", async ({ page }) => {
    await start(page, { mots: POO.slice(0, 2) });
    await launch(page);
    await expect(page.locator(".np-cmd b")).toHaveText("1/2");
    for (let i = 0; i < 2; i++) {
      await reply(page, true);
      await commit(page);
    }
    await expect(page.locator(".np-win")).toHaveCount(0);
    await pushBtn(page).click();
    await idle(page, "2 notions à revoir");
    await gauge(page, 2);
  });

  test("#684 file et formulations : les autres d'abord, l'autre définition au retour ; une révision ratée reste testée", async ({ page }) => {
    await start(page, { mots: POO });
    const wordings = wordingsOf("poo");
    const seen: string[] = [];
    const ask = async (right: boolean) => {
      const mot = await askedMot(page, "poo", POO);
      const n = seen.filter((m) => m === mot).length, w = wordings.get(mot)!;
      expect(flat(await page.locator(".np-clue").innerText())).toBe(flat(w[n % w.length]));
      seen.push(mot);
      await reply(page, right);
      if (right) await commit(page);
      else await page.getByRole("button", { name: "Passer" }).click();
    };
    for (let round = 0; round < 3; round++) {
      await launch(page);
      for (let i = 0; i < 5; i++) await ask(round < 2);
      await pushBtn(page).click();
      if (round < 2) await page.locator("h1").first().click(); // passe l'animation
      await expect(page.locator(".np-card")).toHaveAttribute("data-phase", "idle");
    }
    expect(new Set(seen.slice(0, 7)).size).toBe(7);
    expect(seen.slice(7, 14)).toEqual(seen.slice(0, 7));
    // 3e pipeline raté : 10 bonnes réponses, les 7 puces restent allumées
    await gauge(page, 0, 2);
    await expect(page.locator("button.notion.ok")).toHaveCount(7);
    await expect(page.locator("button.notion.ko")).toHaveCount(0);
  });

  test("#684 build parfait : les 5 ✓ fusionnent en un ◆, git push attend, puis ce ◆ tombe dans la réserve", async ({ page }) => {
    await start(page, { cards: testedCards(2) });
    await launch(page);
    for (let i = 0; i < 5; i++) {
      await reply(page, true);
      if (i < 4) await commit(page);
    }
    const before = (await events(page)).length;
    await commit(page);
    await expect(page.locator(".np-win")).toHaveClass(/busy/);
    await expect(pushBtn(page)).toHaveAttribute("aria-disabled", "true");
    await pushBtn(page).dispatchEvent("click"); // trop tôt : rien ne part
    await expect(page.locator(".np-fx")).toHaveCount(0);
    await expect(page.locator(".np-win")).toHaveClass(/done/);
    await expect(page.locator(".np-winball")).toHaveCount(0);
    await expect(page.locator(".np-win p")).toHaveText("Build parfait");
    await expect(page.getByRole("img", { name: "plus un debug" })).toBeVisible();
    await expect(status(page)).toHaveText("5 bonnes réponses sur 5, build parfait, plus un debug");
    expect((await events(page)).slice(before)).toEqual(["type", ...Array(5).fill("ok"), "gem"]);
    await gauge(page, 2);
    await pushBtn(page).click();
    await expect(page.locator(".np-prizefly")).toHaveCount(1);
    await expect(page.locator(".np-win .np-prize")).toBeHidden(); // c'est le même ◆ qui part
    await expect(page.locator(".np-gauge")).toHaveAttribute("aria-label", /, 0 en réserve$/);
    await idle(page, "5 notions à revoir");
    await gauge(page, 2, 1);
    await expect(page.locator(".np-fx")).toHaveCount(0);
    expect((await events(page)).filter((e) => e === "gem")).toHaveLength(2);
  });

  test("#684 ◆ gagné : git switch ouvre la prochaine grille ; il part au pipeline suivant et au changement de branche", async ({ page }) => {
    await start(page, { cards: testedCards(4) });
    const win = async () => {
      await run(page, [true, false, false, false, false]);
      await pushBtn(page).click();
      await expect(page.locator(".np-card")).toHaveAttribute("data-phase", "idle");
    };
    await win();
    await gauge(page, 0, 1);
    await expect(gridBtn(page)).toContainText("git switch");
    const box = (await gridBtn(page).boundingBox())!;
    expect(box.y).toBeGreaterThan((await page.locator(".np-gauge").boundingBox())!.y);
    expect(box.height).toBeGreaterThanOrEqual(48);
    expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(0);
    await page.locator('.np-branch[data-theme="git"]').click();
    await page.locator('.np-branch[data-theme="poo"]').click();
    await expect(page.locator(".np-card")).toHaveAttribute("data-phase", "idle");
    await expect(gridBtn(page)).toHaveCount(0);
    for (let i = 0; i < 4; i++) await win();
    await gauge(page, 4, 1);
    await expect(gridBtn(page)).toHaveCount(0);
    await win();
    await gridBtn(page).click();
    await expect(page).toHaveURL(/#\/poo\/1$/);
    await expect(page.locator(".grid")).toBeVisible();
  });

  test("#684 réserve sans limite : 8 ◆ reprises d'une ancienne sauvegarde, une de plus", async ({ page }) => {
    await start(page, { cards: testedCards(44), bonus: 8 });
    await gauge(page, 4, 8);
    await run(page, [true, false, false, false, false]);
    await pushBtn(page).click();
    await idle(page, "5 notions à revoir");
    await gauge(page, 0, 9);
    await page.reload();
    await gauge(page, 0, 9);
  });

  // 150 ms : départ des pastilles ; 1100 : impacts ; 2100 : cascade dorée
  // #684 2900 : le ◆ du build parfait est en vol
  for (const at of [150, 1100, 2100, 2900])
    test(`toucher l'écran passe l'animation (${at} ms) : même état final, rien d'autre ne s'ouvre`, async ({ page }) => {
      await start(page, { cards: testedCards(4) });
      await run(page, Array(5).fill(true));
      await pushBtn(page).click();
      await page.waitForTimeout(at);
      await expect(page.locator(".np-fx")).toHaveCount(1);
      await page.locator("button.notion").first().dispatchEvent("click");
      await expect(page.locator(".np-fx")).toHaveCount(0);
      await expect(page.locator("button.notion.ok")).toHaveCount(5);
      await gauge(page, 4, 1);
      await idle(page, "5 notions à revoir");
      await expect(page.locator(".fiche-panel")).toHaveCount(0);
      const log = await events(page);
      expect(log.at(-1)).toBe("gem");
      await page.waitForTimeout(500);
      expect(await events(page)).toEqual(log); // plus rien ne sonne ensuite
    });

  test("↵ passe aussi l'animation, sans rejouer le push", async ({ page }) => {
    await start(page, { mots: POO.slice(0, 2) });
    await run(page, [true, true]);
    await page.keyboard.press("Enter");
    await page.waitForTimeout(200);
    await page.keyboard.press("Enter");
    await expect(page.locator(".np-fx")).toHaveCount(0);
    await idle(page, "2 notions à revoir");
    expect((await events(page)).filter((e) => e === "type")).toHaveLength(3); // 2 git commit, 1 git push
  });

  test("git commit et git show cliquent, « Passer » non ; vibrations juste et faux", async ({ page }) => {
    await page.addInitScript(() => {
      const calls: unknown[] = ((window as unknown as { __vib: unknown[] }).__vib = []);
      Object.defineProperty(navigator, "vibrate", { configurable: true, value: (p: unknown) => (calls.push(p), true) });
    });
    await start(page, { mots: POO.slice(0, 3) });
    const last = async () => (await events(page)).at(-1);
    await launch(page);
    await reply(page, true);
    expect(await last()).toBe("hit");
    await commit(page);
    expect(await last()).toBe("type");
    await reply(page, false);
    expect(await last()).toBe("miss");
    await page.getByRole("button", { name: /^git show/ }).click();
    expect((await events(page)).slice(-3)).toContain("type"); // la première fiche lue peut aussi donner un titre
    await page.keyboard.press("Escape");
    await reply(page, false);
    await page.getByRole("button", { name: "Passer" }).click();
    expect(await last()).toBe("miss");
    expect(await page.evaluate(() => (window as unknown as { __vib: unknown[] }).__vib)).toEqual([25, [40, 30, 40], [40, 30, 40]]);
  });

  test("point doré de l'accueil : là quand une notion n'a jamais été posée, parti ensuite, même ratée", async ({ page }) => {
    await page.addInitScript(() => sessionStorage.setItem("merge-conflict:intro-seen", "1"));
    await start(page, { mots: POO.slice(0, 1) });
    await page.goto("./#/");
    const link = page.getByRole("link", { name: /^Notions/ });
    await expect(link.locator(".ab-dot")).toBeVisible();
    await expect(link).toContainText(", à tester");
    await link.click();
    await run(page, [false]);
    await pushBtn(page).click();
    await idle(page, "1 notion à revoir");
    await page.goto("./#/");
    await expect(link).toBeVisible();
    await expect(link.locator(".ab-dot")).toHaveCount(0);
  });

  test("partir en cours de route ne perd rien : le pipeline reprend avec la suite de la file", async ({ page }) => {
    await start(page);
    await launch(page);
    const a = await reply(page, true);
    await commit(page);
    await reply(page, false);
    await page.reload();
    await expect(page.locator(".np-card h2")).toHaveText("3 notions à tester");
    await expect(chip(page, a)).toHaveClass(/ok/);
    await gauge(page, 1);
    // changer de branche au milieu : pareil
    await launch(page);
    await reply(page, true);
    await page.locator('.np-branch[data-theme="git"]').click();
    await folded(page);
    await expect(status(page)).toHaveText("Rien à tester");
    await page.locator('.np-branch[data-theme="poo"]').click();
    await expect(page.locator(".np-card h2")).toHaveText("2 notions à tester");
  });

  test("aucune bonne réponse : git push va droit à la suite, sans animation", async ({ page }) => {
    await start(page, { mots: POO.slice(0, 1) });
    await launch(page);
    await reply(page, false);
    await page.getByRole("button", { name: "Passer" }).click();
    await expect(status(page)).toHaveText("0 bonne réponse sur 1");
    await pushBtn(page).click();
    await expect(page.locator(".np-card")).toHaveAttribute("data-phase", "idle", { timeout: 500 });
    await expect(status(page)).toHaveText("1 notion à revoir");
    expect((await events(page)).at(-1)).toBe("type");
  });

  test("mouvement réduit : tout s'allume d'un coup, un seul son", async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await start(page, { mots: POO.slice(0, 2) });
    await launch(page);
    for (let i = 0; i < 2; i++) {
      await reply(page, true);
      await commit(page);
    }
    const before = (await events(page)).length;
    await pushBtn(page).click();
    await expect(page.locator("button.notion.ok")).toHaveCount(2, { timeout: 500 });
    await expect(page.locator(".np-fx")).toHaveCount(0);
    expect((await events(page)).slice(before)).toEqual(["type", "ok"]);
  });

  test("#684 mouvement réduit : le ◆ et « Build parfait » sont là tout de suite, sans fusion ni vol", async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await start(page);
    await launch(page);
    for (let i = 0; i < 5; i++) {
      await reply(page, true);
      await commit(page);
    }
    expect(await page.locator(".np-win").evaluate((e) => [e.className, getComputedStyle(e.querySelector("p")!).opacity, getComputedStyle(e.querySelector("b")!).opacity])).toEqual(["np-win", "1", "1"]);
    await expect(page.locator(".np-winball")).toHaveCount(0);
    await pushBtn(page).click();
    await expect(page.locator(".np-card")).toHaveAttribute("data-phase", "idle", { timeout: 500 });
    await gauge(page, 0, 1);
    expect((await events(page)).slice(-2)).toEqual(["type", "gem"]);
  });

  test("effets coupés : le pipeline et le push se jouent sans un son", async ({ page }) => {
    await start(page, { mots: POO.slice(0, 1), effets: false });
    await launch(page);
    await reply(page, true);
    await commit(page);
    await pushBtn(page).click();
    await expect(page.locator("button.notion.ok")).toHaveCount(1);
    await idle(page, "1 notion à revoir");
    expect(await events(page)).toEqual([]);
  });
}
