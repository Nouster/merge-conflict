import { expect, test, type Page } from "@playwright/test";
import { defisOf, plain } from "./defis-helpers";

// #475 Page Notions : le pipeline de vrai ou faux et le git push, joués à l'identique sur ordinateur et téléphone

const POO = ["ABSTRACTION", "ATTRIBUT", "BOUCLE", "CLASSE", "CONSTANTE", "CONSTRUCTEUR", "HERITAGE"];
type Log = { events: string[]; muted: boolean };
const events = (page: Page) => page.evaluate(() => (window as unknown as { __mcSound: Log }).__mcSound.events);
const stored = (page: Page) => page.evaluate(() => JSON.parse(localStorage.getItem("merge-conflict:defis:v1") ?? "null"));
const testedCards = (n: number) => Object.fromEntries(Array.from({ length: n }, (_, i) => [`git/X${i}`, { seen: [0], tested: true }]));

interface Setup { mots?: string[]; read?: string[]; cards?: object; effets?: boolean }
async function start(page: Page, { mots = POO.slice(0, 5), read = mots, cards = {}, effets = true }: Setup = {}) {
  await page.addInitScript(
    ([m, r, c, e]) => {
      if (sessionStorage.getItem("seeded")) return;
      sessionStorage.setItem("seeded", "1");
      const set = (k: string, v: unknown) => localStorage.setItem(`merge-conflict:${k}`, typeof v === "string" ? v : JSON.stringify(v));
      set("notions:v1", { poo: m });
      set("notions-read:v1", { poo: r });
      set("notions-branch", "poo");
      set("defis:v1", { cards: c, hinted: true });
      set("sound:v1", { ambiance: false, effets: e, asked: true, hinted: true });
    },
    [mots, read, cards, effets] as const,
  );
  await page.goto("./#/notions");
}
const launch = async (page: Page) => {
  await page.getByRole("button", { name: /^Lancer le pipeline/ }).click();
  await expect(page.locator(".np-vf")).toBeVisible();
};
/** Répond juste ou faux à la question affichée ; renvoie son titre. */
async function reply(page: Page, right: boolean, mots = POO) {
  const shown = (await page.locator(".np-q p").innerText()).replace(/\s+/g, " ");
  const d = mots.flatMap((m) => defisOf("poo", m)).find((x) => shown.includes(plain(x.affirmation).replace(/\s+/g, " ")));
  if (!d) throw new Error(`affirmation introuvable : ${shown}`);
  const title = await page.locator(".np-q h2").innerText();
  await page.getByRole("button", { name: (d.reponse === "vrai") === right ? "Vrai" : "Faux", exact: true }).click();
  return title;
}
const commit = (page: Page) => page.getByRole("button", { name: /^git commit/ }).click();
const pushBtn = (page: Page) => page.getByRole("button", { name: "git push : brancher les puces testées" });
const chip = (page: Page, title: string) => page.locator(`button.notion[data-title="${title}"]`);

export function pipelineTests() {
  test("pipeline complet : juste, faux, git show, Passer, puis git push allume les puces", async ({ page }) => {
    await start(page, { read: POO.slice(1, 5) });
    await expect(page.locator(".np-card h2")).toHaveText("5 notions à tester");
    await expect(page.locator(".np-pipe .np-stage")).toHaveCount(5);
    await expect(page.locator(".np-pipe .np-stage").first()).toHaveText(/Abstraction\s*nouvelle/);
    await expect(page.locator(".np-gauge")).toHaveAttribute("aria-label", "0 sur 5 notions testées avant +1 ◆");
    await launch(page);
    await expect(page.locator(".np-gauge")).toHaveCount(0); // les pastilles suffisent pendant les questions
    await expect(page.locator(".np-cmd")).toHaveText("$ npm test poo1/5");
    for (const b of await page.locator(".np-vf button").all()) expect((await b.boundingBox())!.height).toBeGreaterThanOrEqual(44);

    // juste : l'explication, puis la ligne de terminal prend le focus
    const a = await reply(page, true);
    await expect(page.locator(".np-why")).toContainText("✓ Exact.");
    await expect(page.locator(".np-card [aria-live]")).toContainText("Exact.");
    await expect(page.getByRole("button", { name: /^git commit/ })).toBeFocused();
    expect((await stored(page)).tested).toBe(1); // enregistrée tout de suite
    await expect(chip(page, a)).not.toHaveClass(/ok/); // la puce attend le push
    await page.keyboard.press("Enter");

    // faux : aucun texte, git show ouvre la fiche en haut, sans rien surligner
    const b = await reply(page, false);
    await expect(page.locator(".np-why")).toHaveCount(0);
    await expect(page.locator(".np-card [aria-live]")).toHaveText("Mauvaise réponse");
    await page.getByRole("button", { name: /^git show/ }).click();
    await expect(page.locator(".fiche-panel h2")).toHaveText(b);
    expect(await page.locator(".fiche-overlay").evaluate((e) => e.scrollTop)).toBe(0);
    await expect(page.locator(".defi-hl, .defi-top, .defi-a, .fiche-close")).toHaveCount(0);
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

    await expect(page.locator(".np-sum")).toHaveText("2/5 testées 3 à retenter après ta prochaine grille");
    await expect(page.locator(".np-stages .np-round.ok")).toHaveCount(2);
    await expect(page.locator(".np-gauge")).toHaveAttribute("aria-label", /^0 sur 5/); // valeur d'avant le push
    await page.getByRole("button", { name: `${b}, à retenter, lire la fiche` }).click();
    await expect(page.locator(".fiche-panel h2")).toHaveText(b);
    await page.getByRole("button", { name: "Fermer la fiche" }).click();

    const before = (await events(page)).length;
    await pushBtn(page).click();
    await expect(page.locator(".np-card h2")).toHaveText("Plus rien à tester");
    await expect(page.locator(".np-sub")).toHaveText("3 à retenter après ta prochaine grille.");
    await expect(page.locator(".np-gauge")).toHaveAttribute("aria-label", /^2 sur 5/);
    for (const t of [a, e]) await expect(chip(page, t)).toHaveAttribute("aria-label", `${t}, testée`);
    await expect(chip(page, b)).toHaveAttribute("aria-label", `${b}, à retenter`);
    await expect(page.locator(".np-fx")).toHaveCount(0);
    expect((await events(page)).slice(before)).toEqual(["type", "pipe", "pipe", "ok", "ok", "rise", "pt", "pt"]);
    expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(0);
  });

  test("◆ gagnée avec 3/5 : fin dorée, la jauge repart avec le reste", async ({ page }) => {
    await start(page, { cards: testedCards(3) });
    await expect(page.locator(".np-gauge")).toHaveAttribute("aria-label", /^3 sur 5/);
    await launch(page);
    for (const right of [true, false, true, false, true]) {
      await reply(page, right);
      await page.locator(".np-foot .np-sh, .np-act.sub").last().click();
    }
    await expect(page.locator(".np-gauge")).toHaveAttribute("aria-label", /^3 sur 5/);
    await pushBtn(page).click();
    await expect(page.locator(".np-big")).toHaveText("+1 ◆");
    await expect(page.locator(".np-sub")).toHaveText("+1 ◆ pour ta prochaine grille. 2 à retenter après ta prochaine grille.");
    await expect(page.locator(".np-gauge")).toHaveAttribute("aria-label", /^1 sur 5/);
    expect((await events(page)).slice(-6)).toEqual(["ok", "rise", "pt", "pt", "token", "pt"]);
    expect((await stored(page)).bonus).toBe(1);
  });

  test("tout juste : All checks have passed, puis le pipeline suivant", async ({ page }) => {
    await start(page, { mots: POO });
    await launch(page);
    for (let i = 0; i < 5; i++) {
      await reply(page, true);
      await commit(page);
    }
    await expect(page.locator(".np-sum")).toContainText("All checks have passed");
    await pushBtn(page).click();
    await expect(page.locator(".np-card h2")).toHaveText("2 notions à tester");
    await launch(page);
    await expect(page.locator(".np-cmd b")).toHaveText("1/2"); // moins de 5 notions : pipeline plus court
    for (let i = 0; i < 2; i++) {
      await reply(page, true);
      await commit(page);
    }
    await pushBtn(page).click();
    await expect(page.locator(".np-card h2")).toHaveText("Tout est à jour ✓");
    await expect(page.locator(".np-sub")).toHaveText("nothing to commit, working tree clean");
  });

  test("partir en cours de route ne perd rien : le pipeline reprend avec ce qui reste", async ({ page }) => {
    await start(page);
    await launch(page);
    const a = await reply(page, true);
    await commit(page);
    await reply(page, false);
    await page.reload();
    await expect(page.locator(".np-card h2")).toHaveText("3 notions à tester");
    await expect(chip(page, a)).toHaveClass(/ok/);
    await expect(page.locator(".np-gauge")).toHaveAttribute("aria-label", /^1 sur 5/);
    // changer de branche au milieu : pareil
    await launch(page);
    await reply(page, true);
    await page.locator('.np-branch[data-theme="git"]').click();
    await expect(page.locator(".np-card h2")).toHaveText("Branche à découvrir");
    await page.locator('.np-branch[data-theme="poo"]').click();
    await expect(page.locator(".np-card h2")).toHaveText("2 notions à tester");
  });

  test("aucune bonne réponse : git push va droit à la suite, sans animation", async ({ page }) => {
    await start(page, { mots: POO.slice(0, 1) });
    await launch(page);
    await reply(page, false);
    await page.getByRole("button", { name: "Passer" }).click();
    await expect(page.locator(".np-sum h2")).toHaveText("0/1 testées");
    await pushBtn(page).click();
    await expect(page.locator(".np-card h2")).toHaveText("Plus rien à tester", { timeout: 500 });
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

  test("effets coupés : le pipeline et le push se jouent sans un son", async ({ page }) => {
    await start(page, { mots: POO.slice(0, 1), effets: false });
    await launch(page);
    await reply(page, true);
    await commit(page);
    await pushBtn(page).click();
    await expect(page.locator("button.notion.ok")).toHaveCount(1);
    await expect(page.locator(".np-card h2")).toHaveText("Tout est à jour ✓");
    expect(await events(page)).toEqual([]);
  });
}
